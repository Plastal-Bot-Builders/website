import React, { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, invalidate, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import StudioEnvironment from '../ui/StudioEnvironment';
import { asset } from '../../utils/asset';

/**
 * The RoboCore AI wheel-leg robot in 3D for the Research page, posed by the page's scroll position.
 *
 * As its panel travels up the window the robot plays through a set of keyframes (KEYS below): parked on its tail
 * skid, it rocks up onto its wheels with its legs still folded (low), rises to its standing pose, then stretches
 * tall, turning on the spot while the camera climbs to look down on the controller. That is the simulation's own
 * parking move played backwards. Scroll back and it plays in reverse. Same technique as the home page's
 * RoboCore/RobotScrollModel.tsx.
 *
 * The poses are the robot's own, not guesses: the model (scripts/models/make_wheel_leg_glb.py builds it from the CAD
 * export the simulation uses) carries the simulation's figures on its `body` node: the lean that keeps the weight
 * over the axle at each leg angle, and the lean it settles at when parked. Each leg is a parallelogram: the two links
 * turn by the leg angle, and the leg plate with its motor and wheel swings round the hip without turning.
 * Draco-compressed, about 133k triangles and 0.6 MB; the decoder is self-hosted in public/draco/.
 * Nothing is drawn while the page is still.
 */
const DRACO_PATH = asset('draco/');
const MODEL = asset('resources/Research/web/rcai-robot-parts.glb');

/** The robot's largest size in scene units once fitted. */
const SIZE = 1.4;
const rad = THREE.MathUtils.degToRad;
const ACROSS = new THREE.Vector3(1, 0, 0);

export type RobotPose = 'parked' | 'standing' | 'low' | 'tall';

/**
 * The keyframes: [story time, value]. Story time runs from 0 to 1 while the WHOLE stage is in view: 0 = its bottom
 * edge has just come into the window, 1 = it starts to leave under the header (on wide screens the stage is pinned
 * below the header while its card scrolls past, which makes that stretch longer). Below 0 the stage is still coming
 * in from the bottom, above 1 it is on its way out, so the story itself happens between 0 and 1 on every screen size.
 */
type Key = [number, number];
const KEYS: Record<'leg' | 'up' | 'view' | 'elev' | 'dist' | 'aim', Key[]> = {
  // The legs, in degrees (+ = body up): folded while parked (-40) and low (-38), the standing pose (+20), tall (+38).
  // Each pose is held for a stretch of scroll before the next move starts.
  leg: [[-1, -40], [-0.1, -40], [0.14, -38], [0.26, -38], [0.46, 20], [0.62, 20], [0.82, 38], [2, 38]],
  // 0 = resting on the tail skid with the motors off, 1 = balancing on its wheels.
  up: [[-1, 0], [-0.1, 0], [0.14, 1], [2, 1]],
  // Which way the robot faces, in degrees from straight at the camera. Parked, it is seen from behind its shoulder,
  // where the tail skid on the floor shows; it comes up onto its wheels in profile, then turns through the front as
  // it rises. It does not turn while parked: its motors are off.
  view: [[-1.2, -122], [-0.1, -122], [0.14, -86], [0.26, -64], [0.46, -32], [0.62, -18], [0.82, 16], [1.9, 62]],
  // How high the camera looks from, in degrees above the floor.
  elev: [[-1.2, 6], [0, 8], [0.46, 12], [0.82, 19], [1.9, 34]],
  // Camera distance, as a multiple of the distance that fits the robot in any pose: a little closer while it is low.
  dist: [[-1.2, 0.86], [0.26, 0.86], [0.46, 0.9], [0.82, 0.96], [1.9, 0.92]],
  // The height the camera looks at, as a part of the robot's height at full stretch: it follows the body up.
  aim: [[-1.2, 0.34], [0.26, 0.36], [0.46, 0.42], [0.82, 0.46], [2, 0.46]],
};

/** The value of a keyframed track at p. `ease` slows into and out of each key (a pose); without it the track is linear. */
function at(keys: Key[], p: number, ease = false): number {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      const [p0, v0] = keys[i - 1];
      const [p1, v1] = keys[i];
      const t = (p - p0) / (p1 - p0);
      return v0 + (v1 - v0) * (ease ? t * t * (3 - 2 * t) : t);
    }
  }
  return keys[keys.length - 1][1];
}

/** Straight-line reading of a table (xs rising). */
function table(xs: number[], ys: number[], x: number): number {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / (xs[i] - xs[i - 1]);
  }
  return ys[ys.length - 1];
}

/** p: the story time the scroll asks for (see KEYS). x, y: the pointer's place over the panel, -1..1. */
type Wanted = { p: number; x: number; y: number };

type Rig = {
  scene: THREE.Object3D;
  /** Scale that fits the robot to SIZE, its height at full stretch, and how far it reaches from its middle in any pose. */
  scale: number;
  top: number;
  radius: number;
  /** legDeg: the leg angle. up: 0 parked on the skid .. 1 balancing. turn: how far it has turned on the spot (radians). */
  pose: (legDeg: number, up: number, turn: number) => void;
};

function buildRig(scene: THREE.Object3D): Rig | null {
  const part = (name: string) => scene.getObjectByName(name) || null;
  const body = part('body');
  const legs = (['L', 'R'] as const).map((side) => ({
    crank: part(`crank_${side}`),
    rocker: part(`rocker_${side}`),
    shin: part(`shin_${side}`),
    wheel: part(`wheel_${side}`),
    side,
  }));
  if (!body || legs.some((l) => !l.crank || !l.rocker || !l.shin || !l.wheel)) return null;

  const data = body.userData as Record<string, unknown>;
  const numbers = (v: unknown): number[] => (Array.isArray(v) ? v.map(Number) : []);
  const wheelRadius = (Number(data.wheel_radius_mm) || 40) / 1000;
  const balanceLeg = numbers(data.balance_leg_deg);
  const balanceLean = numbers(data.balance_pitch_deg);
  const parkLean = Number(data.park_pitch_deg ?? -24.2);
  const leanAt = (legDeg: number) => (balanceLeg.length > 1 ? table(balanceLeg, balanceLean, legDeg) : 0);

  // Where each knee sits with the links level, kept on the scene (useGLTF shares and caches it).
  if (!scene.userData.kneeAtLevel) {
    scene.userData.kneeAtLevel = Object.fromEntries(legs.map((l) => [l.side, l.shin!.position.clone()]));
  }
  const kneeAtLevel = scene.userData.kneeAtLevel as Record<string, THREE.Vector3>;
  const reach = Object.fromEntries(legs.map((l) => [l.side, kneeAtLevel[l.side].clone().sub(l.crank!.position)]));
  // Half the distance between the wheels over the wheel radius: how far each wheel rolls as the robot turns on the spot.
  const wheelPerTurn = Math.abs(kneeAtLevel.R.x + legs[1].wheel!.position.x) / wheelRadius;
  const axle = new THREE.Vector3();

  const pose = (legDeg: number, up: number, turn: number) => {
    const leg = rad(legDeg);
    for (const l of legs) {
      l.crank!.rotation.x = leg;
      l.rocker!.rotation.x = leg;
      l.shin!.position.copy(reach[l.side]).applyAxisAngle(ACROSS, leg).add(l.crank!.position);
    }
    // The body leans about the wheel axle, which stays one wheel radius above the floor. Nose down is a negative
    // turn about x (the robot's front is -z). Parked, it has tipped back onto its tail skid.
    const lean = -rad(parkLean + (leanAt(legDeg) - parkLean) * up);
    axle.copy(legs[1].shin!.position).add(legs[1].wheel!.position).setX(0).applyAxisAngle(ACROSS, lean);
    body.rotation.x = lean;
    body.position.set(0, wheelRadius - axle.y, -axle.z);
    // Turning left on the spot: the right wheel rolls forward (its top moves to the front, -z), the left one back.
    // The wheels hang from the leaning body, so its lean is taken back out of their own turn.
    legs[0].wheel!.rotation.x = turn * wheelPerTurn - lean;
    legs[1].wheel!.rotation.x = -turn * wheelPerTurn - lean;
  };

  // Fit: the robot's largest size (across the wheels, or its height at full stretch) to SIZE.
  const boxAt = (legDeg: number, up: number) => {
    pose(legDeg, up, 0);
    scene.updateMatrixWorld(true);
    return new THREE.Box3().setFromObject(scene);
  };
  const tall = boxAt(40, 1);
  const all = tall.clone().union(boxAt(-40, 1)).union(boxAt(-40, 0));
  const size = all.getSize(new THREE.Vector3());
  const scale = SIZE / Math.max(size.x, size.y, size.z);
  const top = all.max.y * scale;
  const middle = top * 0.46;
  const halfX = Math.max(-all.min.x, all.max.x) * scale;
  const halfZ = Math.max(-all.min.z, all.max.z) * scale;
  const radius = Math.hypot(Math.hypot(halfX, halfZ), Math.max(middle, top - middle));
  return { scene, scale, top, radius, pose };
}

/** The pose's name, for the labels beside the model. */
function nameOf(legDeg: number, up: number): RobotPose {
  if (up < 0.5) return 'parked';
  if (legDeg > 29) return 'tall';
  if (legDeg < -20) return 'low';
  return 'standing';
}

type RobotProps = {
  wanted: React.MutableRefObject<Wanted>;
  onReady: () => void;
  onPose?: (pose: RobotPose) => void;
};

function Robot({ wanted, onReady, onPose }: RobotProps) {
  const { scene } = useGLTF(MODEL, DRACO_PATH);
  const { camera, size: viewport, invalidate: draw } = useThree();
  const turntable = useRef<THREE.Group>(null);
  const rig = useMemo(() => buildRig(scene), [scene]);
  if (!rig) throw new Error('The robot model is missing a moving part');
  const fit = useRef(6);
  const shown = useRef<Wanted | null>(null);
  const named = useRef<RobotPose | null>(null);

  // The camera distance that fits the robot's whole turn in this panel, tall or wide.
  useLayoutEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const vertical = rad(camera.fov) / 2;
    const horizontal = Math.atan((Math.tan(vertical) * viewport.width) / viewport.height);
    fit.current = (rig.radius * 0.9) / Math.sin(Math.min(vertical, horizontal));
    draw();
  }, [camera, viewport.width, viewport.height, rig.radius, draw]);

  useEffect(() => {
    onReady();
  }, [rig, onReady]);

  useFrame((_, delta) => {
    const want = wanted.current;
    // The first frame starts on the pose; after that the pose follows the scroll with a short ease. A long pause
    // between frames (nothing is drawn while the page is still) must not count as time passed.
    const now = shown.current || (shown.current = { ...want });
    const k = 1 - Math.exp(-Math.min(delta, 1 / 30) * 7);
    now.p += (want.p - now.p) * k;
    now.x += (want.x - now.x) * k;
    now.y += (want.y - now.y) * k;

    const p = now.p;
    const turn = rad(at(KEYS.view, p)) + now.x * rad(9);
    const leg = at(KEYS.leg, p, true);
    const up = at(KEYS.up, p, true);
    if (turntable.current) turntable.current.rotation.y = Math.PI + turn; // the robot's front is -z; the camera stands at +z
    rig.pose(leg, up, turn);

    const elev = rad(at(KEYS.elev, p)) - now.y * rad(4);
    const distance = fit.current * at(KEYS.dist, p);
    const aim = rig.top * at(KEYS.aim, p);
    camera.position.set(0, aim + distance * Math.sin(elev), distance * Math.cos(elev));
    camera.lookAt(0, aim, 0);

    const name = nameOf(leg, up);
    if (name !== named.current) {
      named.current = name;
      onPose?.(name);
    }
    if (Math.abs(want.p - now.p) > 0.0004 || Math.abs(want.x - now.x) > 0.002 || Math.abs(want.y - now.y) > 0.002) draw();
  });

  return (
    <group ref={turntable}>
      <group scale={rig.scale}>
        <primitive object={rig.scene} />
      </group>
    </group>
  );
}

type Props = {
  /** The element whose travel up the window drives the keyframes (the robot's panel). */
  track: React.RefObject<HTMLElement>;
  /** Called once the model is on screen, so the panel can fade its still picture out. */
  onReady: () => void;
  /** Called when the robot moves into another pose. */
  onPose?: (pose: RobotPose) => void;
};

const WheelLegScrollModel: React.FC<Props> = ({ track, onReady, onPose }) => {
  const wanted = useRef<Wanted>({ p: 0.5, x: 0, y: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    // The stage is the panel's first child: as tall as the panel on phones, shorter and pinned under the header (its
    // CSS `top`, which only changes with the window) in a tall card on wide screens.
    const stage = el.firstElementChild as HTMLElement | null;
    let pinTop = 0;
    const read = () => {
      const box = el.getBoundingClientRect();
      const h = window.innerHeight || 1;
      // How far the panel has travelled up the window: 0 = its top edge reaches the bottom, 1 = its bottom edge leaves at the top.
      const travelled = (h - box.top) / (h + box.height);
      // The part of that travel with the whole stage in view.
      const stageHeight = stage ? stage.offsetHeight : box.height;
      let from = stageHeight / (h + box.height);
      let to = (h - pinTop + box.height - stageHeight) / (h + box.height);
      if (to - from < 0.12) {
        // A window too short to hold the whole stage: play the story round the middle of its travel.
        const middle = (from + to) / 2;
        from = middle - 0.06;
        to = middle + 0.06;
      }
      wanted.current.p = (travelled - from) / (to - from);
      if (box.bottom > -120 && box.top < h + 120) invalidate(); // only draw while the panel is near the window
    };
    // The page scrolls inside a container, and scroll events don't bubble: catch them on the way down instead.
    const measure = () => {
      pinTop = stage ? parseFloat(getComputedStyle(stage).top) || 0 : 0;
      read();
    };
    document.addEventListener('scroll', read, { capture: true, passive: true });
    window.addEventListener('resize', measure);
    measure();

    // On a desk the pointer nudges the view: a few degrees round and up or down.
    const fine = window.matchMedia('(pointer: fine)').matches;
    const moved = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const box = el.getBoundingClientRect();
      wanted.current.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      wanted.current.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      invalidate();
    };
    const left = () => {
      wanted.current.x = 0;
      wanted.current.y = 0;
      invalidate();
    };
    if (fine) {
      el.addEventListener('pointermove', moved, { passive: true });
      el.addEventListener('pointerleave', left);
    }
    return () => {
      document.removeEventListener('scroll', read, { capture: true });
      window.removeEventListener('resize', measure);
      el.removeEventListener('pointermove', moved);
      el.removeEventListener('pointerleave', left);
    };
  }, [track]);

  return (
    <Canvas
      // Phones have dense screens and small graphics chips: one and a half device pixels per point is plenty there.
      dpr={[1, window.matchMedia('(max-width: 767px)').matches ? 1.5 : 2]}
      frameloop="demand"
      camera={{ position: [0, 1.4, 6], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      // The canvas is a picture, not a control: a swipe over it scrolls the page.
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 6, 4]} intensity={1.4} />
      <StudioEnvironment intensity={1} />
      <Suspense fallback={null}>
        <Robot wanted={wanted} onReady={onReady} onPose={onPose} />
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.3} scale={4} blur={2.6} far={1.4} resolution={256} color="#0b1020" />
    </Canvas>
  );
};

export default WheelLegScrollModel;
