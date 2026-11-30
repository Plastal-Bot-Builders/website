import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import SmartImage from '../ui/SmartImage';
import type { RobotPose } from './WheelLegScrollModel';

// The 3D robot and its libraries load only when the panel is near the window, and only where they can run.
const WheelLegScrollModel = lazy(() => import('./WheelLegScrollModel'));

/**
 * The robot's stage in the Research page's "Meet the robot" card.
 *
 * Where a 3D model can run and the visitor hasn't asked for less, the stage shows the robot in 3D, posed by the
 * page's scroll (WheelLegScrollModel.tsx): parked, low, standing, tall. Everywhere else (no WebGL, Save-Data,
 * reduced motion, 2 GB of memory or less), and if the model fails to load, it shows the labelled picture of the
 * robot at the picture's own shape. Which of the two it is gets decided before the first paint, so nothing on the
 * page changes size later. Same staging as the home page's RoboCorePreview.tsx.
 */
const PICTURE = 'resources/Research/web/rcai-anatomy.jpg';
const PICTURE_ALT =
  'The wheel-leg robot with its parts labelled: RoboCore V2 controller, MG90S hip servo, parallelogram links, DG01D-E gearmotor with encoder, 80 mm wheel';
// In the order the scroll plays them.
const POSES: { id: RobotPose; label: string }[] = [
  { id: 'parked', label: 'Parked' },
  { id: 'low', label: 'Low' },
  { id: 'standing', label: 'Standing' },
  { id: 'tall', label: 'Tall' },
];

/** Whether this visitor gets the 3D model: it needs WebGL, and they must not have asked for less data or less motion. */
function canShowModel(): boolean {
  try {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (saveData || (typeof memory === 'number' && memory <= 2)) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null;
    // This was only a test: hand the graphics context straight back (a page may hold just a few).
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** If the 3D model fails (a lost download, a graphics driver), the stage goes back to its picture. */
class ModelBoundary extends React.Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const WheelLegStage: React.FC = () => {
  const panel = useRef<HTMLDivElement>(null);
  // Decided once, before the first paint: the 3D model, or the picture alone.
  const [model, setModel] = useState(canShowModel);
  // near: the panel has come close to the window, so the model is fetched. live: the model is drawn, so it is shown.
  const [near, setNear] = useState(false);
  const [live, setLive] = useState(false);
  const [pose, setPose] = useState<RobotPose>('parked');
  const onReady = useCallback(() => setLive(true), []);
  const onPose = useCallback((next: RobotPose) => setPose(next), []);
  const onModelError = useCallback(() => {
    setLive(false);
    setModel(false);
  }, []);

  // The model starts loading when the panel comes within a screen or so of the window.
  useEffect(() => {
    const el = panel.current;
    if (!model || !el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [model]);

  if (!model) {
    // The picture alone, at its own shape. In the wide layout it stays in the window while the card scrolls past.
    return (
      <div className="h-full">
        <div className="lg:sticky p-3 sm:p-5" style={{ top: '6.5rem' }}>
          <SmartImage src={PICTURE} alt={PICTURE_ALT} width={1600} height={1000} className="block w-full h-auto rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={panel}
      className="relative h-full min-h-[22rem] sm:min-h-[28rem]"
      role="img"
      aria-label={live ? `${PICTURE_ALT}. Shown in 3D: it changes pose as the page scrolls.` : PICTURE_ALT}
    >
      {/* In a card taller than the window (wide screens) the stage stays in the window while the card scrolls past;
          on phones it is simply as tall as its panel. The model's script reads this element's height and `top`. */}
      <div className="sticky flex flex-col" style={{ top: '6.5rem', height: 'min(100%, 62vh)' }}>
        <div className="relative flex-1 min-h-0">
          {/* The picture holds the stage until the model is drawn. */}
          <SmartImage
            src={PICTURE}
            alt=""
            className="absolute inset-0 w-full h-full object-contain p-3 sm:p-5"
            style={{ opacity: live ? 0 : 1, transition: 'opacity 900ms ease' }}
          />
          {near && (
            <ModelBoundary onError={onModelError}>
              <div className="absolute inset-0" style={{ opacity: live ? 1 : 0, transition: 'opacity 900ms ease' }}>
                <Suspense fallback={null}>
                  <WheelLegScrollModel track={panel} onReady={onReady} onPose={onPose} />
                </Suspense>
              </div>
            </ModelBoundary>
          )}
        </div>
        {/* The pose labels have a strip of their own under the model, so the robot never stands behind them. */}
        <div
          className="flex flex-col items-center gap-2 px-3 pt-1 pb-3"
          aria-hidden="true"
          style={{ opacity: live ? 1 : 0, transition: 'opacity 900ms ease' }}
        >
          <ul className="flex flex-wrap justify-center gap-1.5">
            {POSES.map((p) => (
              <li
                key={p.id}
                className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border"
                style={{
                  transition: 'background-color 300ms ease, color 300ms ease, border-color 300ms ease',
                  background: p.id === pose ? 'var(--accent)' : 'transparent',
                  borderColor: p.id === pose ? 'var(--accent)' : 'var(--surface-border)',
                  color: p.id === pose ? '#0b0a1f' : 'inherit',
                  opacity: p.id === pose ? 1 : 0.7,
                }}
              >
                {p.label}
              </li>
            ))}
          </ul>
          <p className="text-[11px] opacity-60">Scroll to move the robot</p>
        </div>
      </div>
    </div>
  );
};

export default WheelLegStage;
