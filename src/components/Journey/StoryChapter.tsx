import React from 'react';
import FadeContent from '../ui/FadeContent';

type StoryChapterProps = {
  /** Anchor id used by the chapter navigation */
  id: string;
  /** Two-digit chapter marker, e.g. "01" */
  number?: string;
  /** Short date range, e.g. "March 2026" */
  timeframe?: string;
  title: React.ReactNode;
  /** Short standfirst: beside the title on wide screens, under it on narrow ones */
  lede?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * One chapter of a story page (the Road to Geneva, a programme's record). Keeps heading levels, spacing and reveal
 * animation identical across every chapter.
 *
 * The heading uses the full width of the page: the title on the left and the standfirst on the right, level with
 * the title's last line. Until 30 Nov 2026 both sat in the left 60% of the page (max-w-4xl and max-w-3xl), which
 * left a wide empty block beside every chapter heading; Fred asked what those spaces were for.
 */
const StoryChapter: React.FC<StoryChapterProps> = ({
  id,
  number,
  timeframe,
  title,
  lede,
  children,
}) => (
  <FadeContent blur duration={900} easing="ease-out" initialOpacity={0}>
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-16 chapter-anchor"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 lg:items-end mb-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {number && (
                <span
                  aria-hidden="true"
                  className="text-hex font-extrabold tracking-[0.2em] text-sm"
                >
                  CHAPTER {number}
                </span>
              )}
              {timeframe && (
                <span className="tag" data-no-decrypt>
                  {timeframe}
                </span>
              )}
            </div>

            <h2 id={`${id}-title`} className="type-h2">
              {title}
            </h2>
          </div>

          {lede && <p className="type-body opacity-90 lg:col-span-5">{lede}</p>}
        </div>

        {children}
      </div>
    </section>
  </FadeContent>
);

export default StoryChapter;
