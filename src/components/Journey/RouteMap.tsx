import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../../utils/asset';
import { CONTOURS } from './routeContours';
import './RouteMap.css';

/**
 * The Road to Geneva as a line on a chart, drawn by the page's scroll. The section is tall and the chart stays
 * pinned while the visitor scrolls through it: the line grows from Lusaka to Geneva and the story's dated chapters
 * light up along it, each linking to its chapter below.
 *
 * What is true on the chart and what is not: Lusaka and Geneva are plotted at their real latitude and longitude
 * relative to each other. The contour lines behind them are an invented terrain (routeContours.ts), there for the
 * look of a survey sheet; they replaced a degree grid that tangled with the page's own grid (Fred, 30 Nov 2026).
 * A photo from each chapter pops out of its point as the line reaches it: full size while it is the current stop,
 * then it shrinks back to a thumbnail on its pin. The stops along the line are moments in time, March to July 2026,
 * not places: the team did not win the nationals over the Sahara. The list beside the chart says so with dates.
 */

// Degrees to chart units: 5 units per degree, longitude -20..50, latitude 55..-25.
const X = (lon: number) => (lon + 20) * 5;
const Y = (lat: number) => (55 - lat) * 5;
const LUSAKA = { x: X(28.28), y: Y(-15.42) };
const GENEVA = { x: X(6.14), y: Y(46.2) };
const PATH = `M${LUSAKA.x} ${LUSAKA.y}Q${X(-6)} ${Y(12)} ${GENEVA.x} ${GENEVA.y}`;

// The dated chapters of the story (ids are the chapters' anchors on the page), and how far along the line each sits.
const M = 'resources/Geneva2026/web';
// card: where the photo card's top-left corner sits from its pin, and how it leans (chart units, degrees).
const STOPS = [
  { at: 0.04, no: '01', when: 'March 2026', what: 'Building on a hand-made practice field', id: 'building', photo: `${M}/prep-build-01.webp`, card: { dx: 12, dy: -112, tilt: 4 } },
  { at: 0.36, no: '02', when: 'April 2026', what: 'National champions', id: 'nationals', photo: `${M}/nationals-robot-01.webp`, card: { dx: 20, dy: -62, tilt: -3 } },
  { at: 0.68, no: '03', when: 'May – June 2026', what: 'Levelling up for the world stage', id: 'levelling-up', photo: `${M}/swiss-prep-proto-01.webp`, card: { dx: -116, dy: -44, tilt: 3 } },
  { at: 1, no: '06', when: 'July 2026', what: 'Geneva: representing Zambia', id: 'geneva', photo: `${M}/geneva-flag.webp`, card: { dx: 18, dy: 16, tilt: -4 } },
];
const CARD = { w: 96, h: 72, strip: 15 };

const RouteMap: React.FC = () => {
  const wrap = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);
  const head = useRef<SVGGElement>(null);
  const [points, setPoints] = useState<Array<{ x: number; y: number }>>([]);
  const [reached, setReached] = useState(-1);
  const [still] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Where each stop sits on the curve.
  useEffect(() => {
    const path = line.current;
    if (!path) return;
    const length = path.getTotalLength();
    setPoints(STOPS.map((stop) => { const p = path.getPointAtLength(stop.at * length); return { x: p.x, y: p.y }; }));
  }, []);

  useEffect(() => {
    const el = wrap.current;
    const path = line.current;
    if (!el || !path) return;
    if (still) {
      el.style.setProperty('--route', '1');
      setReached(STOPS.length - 1);
      return;
    }
    const length = path.getTotalLength();
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const h = window.innerHeight || 1;
      // 0 when the section's top reaches a third of the way down the window; 1 a little before it un-pins.
      const travel = Math.max(1, box.height - h * 0.9);
      const p = Math.min(1, Math.max(0, (h * 0.33 - box.top) / travel));
      el.style.setProperty('--route', p.toFixed(4));
      const tip = path.getPointAtLength(p * length);
      if (head.current) head.current.setAttribute('transform', `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)})`);
      let last = -1;
      STOPS.forEach((stop, i) => { if (p >= stop.at - 0.01) last = i; });
      setReached((was) => (was === last ? was : last));
    };
    const request = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    document.addEventListener('scroll', request, { capture: true, passive: true }); // the page scrolls in its own container
    window.addEventListener('resize', request);
    request();
    return () => {
      document.removeEventListener('scroll', request, { capture: true });
      window.removeEventListener('resize', request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [still]);

  return (
    <section ref={wrap} className={`route w-full px-4 sm:px-6 lg:px-8 ${still ? 'route--still' : ''}`} aria-labelledby="route-title">
      <div className="max-w-7xl mx-auto h-full">
        <div className="route__stage">
          <svg className="route__chart" viewBox="0 0 350 400" role="img" aria-label="Chart of the route from Lusaka, Zambia to Geneva, Switzerland">
            <defs>
              <clipPath id="route-photo">
                <rect x="4" y="4" width={CARD.w - 8} height={CARD.h - 4} rx="3" />
              </clipPath>
            </defs>
            {CONTOURS.map((c, i) => (
              <path key={i} className={`route__contour ${c.major ? 'route__contour--major' : ''}`} d={c.d} />
            ))}

            <path className="route__ghost" d={PATH} />
            <path ref={line} className="route__line" d={PATH} pathLength={1} />

            <circle className="route__place-ring" cx={LUSAKA.x} cy={LUSAKA.y} r="9" />
            <circle className="route__place" cx={LUSAKA.x} cy={LUSAKA.y} r="4" />
            <text className="route__name" x={LUSAKA.x + 14} y={LUSAKA.y + 2}>LUSAKA</text>
            <text className="route__coord" x={LUSAKA.x + 14} y={LUSAKA.y + 14}>15.42°S 28.28°E</text>
            <circle className="route__place-ring" cx={GENEVA.x} cy={GENEVA.y} r="9" />
            <circle className="route__place" cx={GENEVA.x} cy={GENEVA.y} r="4" />
            <text className="route__name" x={GENEVA.x + 14} y={GENEVA.y - 6}>GENEVA</text>
            <text className="route__coord" x={GENEVA.x + 14} y={GENEVA.y + 6}>46.20°N 6.14°E</text>

            {points.slice(1, -1).map((p, i) => (
              <g key={STOPS[i + 1].no}>
                <circle className={`route__stop ${reached >= i + 1 ? 'is-on' : ''}`} cx={p.x} cy={p.y} r="9" />
                <text className="route__stop-no" x={p.x} y={p.y + 3} textAnchor="middle">{STOPS[i + 1].no}</text>
              </g>
            ))}
            {points.map((p, i) => {
              const stop = STOPS[i];
              return (
                <g key={`card${stop.no}`} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
                  <g
                    className={`route__card ${reached >= i ? 'is-on' : ''} ${reached === i ? 'is-now' : ''}`}
                    style={{ ['--tilt' as string]: `${stop.card.tilt}deg` }}
                  >
                    <line className="route__card-pin" x1="0" y1="0" x2={stop.card.dx + CARD.w / 2} y2={stop.card.dy + CARD.h / 2} />
                    <g transform={`translate(${stop.card.dx} ${stop.card.dy})`}>
                      <rect className="route__card-frame" width={CARD.w} height={CARD.h + CARD.strip} rx="5" />
                      <image href={asset(stop.photo)} x="4" y="4" width={CARD.w - 8} height={CARD.h - 4} preserveAspectRatio="xMidYMid slice" clipPath="url(#route-photo)" />
                      <text className="route__card-when" x={CARD.w / 2} y={CARD.h + 10} textAnchor="middle">{stop.when.toUpperCase()}</text>
                    </g>
                  </g>
                </g>
              );
            })}
            {!still && (
              <g ref={head} transform={`translate(${LUSAKA.x} ${LUSAKA.y})`}>
                <circle className="route__head-glow" r="11" />
                <circle className="route__head" r="5" />
              </g>
            )}
          </svg>

          <div className="route__side">
            <p className="route__kicker">Lusaka → Geneva · March to July 2026</p>
            <h2 id="route-title" className="type-h2">
              <span className="text-hex">Four months</span> on one line
            </h2>
            <ol className="route__list">
              {STOPS.map((stop, i) => (
                <li key={stop.no}>
                  <Link to={`/journey-to-geneva#${stop.id}`} className={`route__item ${reached >= i ? 'is-on' : ''} ${reached === i ? 'is-now' : ''}`}>
                    <span className="route__no">{stop.no}</span>
                    <span>
                      <span className="route__when">{stop.when}</span>
                      <span className="route__what">{stop.what}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteMap;
