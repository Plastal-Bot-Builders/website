import React from 'react';
import AutoVideo from './AutoVideo';

type StoryVideoProps = {
  /** Path without extension, e.g. "resources/Geneva2026/web/prep-programming" */
  base: string;
  label: string;
  caption?: string;
  className?: string;
};

/**
 * A story video in its own figure. It plays by itself, silent and without a player bar (AutoVideo.tsx), and the
 * poster frame holds the layout so there is no shift.
 */
const StoryVideo: React.FC<StoryVideoProps> = ({ base, label, caption, className = '' }) => (
  <figure className={className}>
    <div className="relative">
      <AutoVideo base={base} label={label} className="video-frame" />
    </div>
    {caption && <figcaption className="type-caption mt-2">{caption}</figcaption>}
  </figure>
);

export default StoryVideo;
