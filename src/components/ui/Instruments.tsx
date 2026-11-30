import React from 'react';
import './Instruments.css';

/**
 * One small instrument per main page, the way the home page has its radar: a timeline on About, a running trace
 * on Programs, a link between two points on Support. Each sits under the page's heading. Decoration only
 * (aria-hidden), and none of them shows a made-up reading: the only number is the year we started.
 */

const START = 2022; // the year Plastal-Bot Builders began (the home page's "since 2022")

/** About: a rule from the founding year to this year that fills once when the page opens. */
export const TimelineRule: React.FC = () => {
  const now = Math.max(new Date().getFullYear(), START + 1);
  const years = Array.from({ length: now - START + 1 }, (_, i) => START + i);
  const x = (year: number) => 12 + ((year - START) / (now - START)) * 296;
  return (
    <svg className="wb-inst wb-inst--timeline" viewBox="0 0 320 44" aria-hidden="true" focusable="false">
      <line className="faint" x1="12" y1="16" x2="308" y2="16" />
      <line className="line fill" x1="12" y1="16" x2="308" y2="16" pathLength={1} />
      {years.map((year) => (
        <g key={year}>
          <line className="faint" x1={x(year)} y1="10" x2={x(year)} y2="22" style={{ opacity: 0.6 }} />
          <text x={x(year)} y="38" textAnchor={year === START ? 'start' : year === now ? 'end' : 'middle'} dx={year === START ? -2 : year === now ? 2 : 0}>
            {year}
          </text>
        </g>
      ))}
      <circle className="dot" cx="12" cy="16" r="3.5" />
      <circle className="dot now" cx="308" cy="16" r="5" />
    </svg>
  );
};

/** Programs: a signal trace that keeps running across a faint copy of itself. */
export const SignalTrace: React.FC = () => {
  const d = 'M4 22H52L62 8L76 36L88 22H132L140 14L150 30L158 22H204L214 6L228 38L240 22H276L284 16L292 28L298 22H316';
  return (
    <svg className="wb-inst wb-inst--trace" viewBox="0 0 320 44" aria-hidden="true" focusable="false">
      {[80, 160, 240].map((gx) => (
        <line key={gx} className="faint" x1={gx} y1="2" x2={gx} y2="42" strokeDasharray="2 4" />
      ))}
      <path className="ghost" d={d} />
      <path className="line" d={d} pathLength={1} />
    </svg>
  );
};

/** Support: two points and a pulse that travels between them. */
export const LinkLine: React.FC = () => (
  <svg className="wb-inst wb-inst--link" viewBox="0 0 320 44" aria-hidden="true" focusable="false">
    <line className="faint" x1="36" y1="16" x2="284" y2="16" strokeDasharray="3 5" />
    <circle className="ring" cx="36" cy="16" r="8" />
    <circle className="dot" cx="36" cy="16" r="3" />
    <circle className="ring" cx="284" cy="16" r="8" />
    <circle className="dot" cx="284" cy="16" r="3" />
    <circle className="dot pulse" cx="36" cy="16" r="4" />
    <text x="36" y="40" textAnchor="middle">YOU</text>
    <text x="284" y="40" textAnchor="middle">US</text>
  </svg>
);
