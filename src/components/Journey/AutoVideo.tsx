import React, { useEffect, useRef, useState } from 'react';
import { asset } from '../../utils/asset';

type AutoVideoProps = {
  /** Path without extension, e.g. "resources/Geneva2026/web/prep-programming" */
  base: string;
  label: string;
  className?: string;
};

/**
 * A story video that plays by itself: silent and looping, it starts when half of it is on screen and pauses when
 * it leaves, with no player bar, so it sits in the page like a moving photograph. Nothing downloads until it is
 * about to be seen (the poster holds its place). A small button in the corner turns the sound on and off.
 *
 * Visitors who asked their browser to save data, or to reduce motion, get the ordinary player instead: poster,
 * press play, nothing downloaded until they do. Many of our readers pay for every megabyte.
 */
const AutoVideo: React.FC<AutoVideoProps> = ({ base, label, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [manual] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    return saver || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  });

  useEffect(() => {
    const video = ref.current;
    if (!video || manual) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined); // a refused autoplay just leaves the poster
        else video.pause();
      },
      { threshold: 0.5 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, [manual]);

  if (manual) {
    return (
      <video className={className} controls preload="none" playsInline poster={asset(`${base}-poster.jpg`)} aria-label={label}>
        <source src={asset(`${base}.mp4`)} type="video/mp4" />
      </video>
    );
  }
  return (
    <>
      <video ref={ref} className={className} muted={muted} loop playsInline preload="none" poster={asset(`${base}-poster.jpg`)} aria-label={label}>
        <source src={asset(`${base}.mp4`)} type="video/mp4" />
      </video>
      <button
        type="button"
        className="auto-video__sound"
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        aria-pressed={!muted}
        onClick={() => setMuted((m) => !m)}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {muted ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
        </svg>
      </button>
    </>
  );
};

export default AutoVideo;
