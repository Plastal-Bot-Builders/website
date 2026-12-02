import React from 'react';
import { ARMS, EYES, EYE_LINE, HEAD, LOOP, LOOP_CENTRE } from './siteLoaderParts';
import './SiteLoader.css';

/**
 * The site's own loading screen: our robot, with the loop of arrows that is its body turning a quarter at a time
 * while the page's code arrives. The arrows in the logo already chase each other in a circle, so the logo is the
 * spinner; nothing is borrowed. It blinks now and then. Under it, ".loading( )" in the menu's own style.
 *
 * It replaced the grid of dots from the react-loader-spinner package (Fred, 2 Dec 2026: "We've been using a loader
 * gotten from somewhere else ... can we make something of our own"). RoboCore's pages keep their own loader
 * (RoboCore/RoboCoreLoader.tsx): the two brands stay apart.
 *
 * Drawn in the theme's loader colour (--loader-spinner: mint on dark, navy on light), CSS animation only, and
 * still for visitors who ask for reduced motion. On the workbench pages the screen is see-through, so the bench's
 * grid stays in view behind the robot instead of the page blinking to a flat colour and back.
 *
 * To look at it without waiting for a slow connection: /__loader on the development server (not in the built site).
 */
const SiteLoader: React.FC = () => (
  <div className="site-loader" role="status" aria-live="polite">
    {/* The view is cropped to the robot (the logo file has empty margins and its wordmark below). */}
    <svg className="site-loader__bot" viewBox="5.6 0 20.8 26.6" aria-hidden="true" focusable="false">
      <path d={HEAD} />
      {/* The eyes close towards their own middle line: moved there, scaled, moved back. */}
      <g transform={`translate(0 ${EYE_LINE})`}>
        <g className="site-loader__eyes">
          <g transform={`translate(0 ${-EYE_LINE})`}>
            {EYES.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </g>
        </g>
      </g>
      {ARMS.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
      {/* The loop turns about its own centre: moved there, turned, moved back. */}
      <g transform={`translate(${LOOP_CENTRE.x} ${LOOP_CENTRE.y})`}>
        <g className="site-loader__loop">
          <g transform={`translate(${-LOOP_CENTRE.x} ${-LOOP_CENTRE.y})`}>
            {LOOP.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </g>
        </g>
      </g>
    </svg>
    <p className="site-loader__label" aria-hidden="true">
      .loading( )<span className="site-loader__cursor">_</span>
    </p>
    <span className="sr-only">Loading page content…</span>
  </div>
);

export default SiteLoader;
