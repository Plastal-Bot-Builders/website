import React from 'react';
import { Link } from 'react-router-dom';
import { ProgrammeStatus } from '../../data/programmes';

/** Words for the two states. "Completed" means it happened; "Planned" means it has not. */
export const STATUS_LABEL: Record<ProgrammeStatus, string> = { completed: 'Completed', planned: 'Planned' };

export const StatusChip: React.FC<{ status: ProgrammeStatus }> = ({ status }) => (
  <span className={`programme-status programme-status--${status}`}>{STATUS_LABEL[status]}</span>
);

/**
 * The top of a programme's page, built the way the site's other inside pages are (the ICTAZ news page is the
 * model): a small link back on its own line, and the page's label sitting directly above its title.
 *
 * The first version put the link, the state and the dates side by side in one row above the page. Fred:
 * "I have an issue with how this has been structured... Can it be made differently, considering how everything
 * has been done" (30 Nov 2026). Three unrelated things in a row matched nothing else on the site.
 */

/** The way back to the list: the same small accent link the news pages use. */
export const ProgrammeBack: React.FC = () => (
  <Link to="/programs" className="text-hex font-semibold text-sm hover:underline">
    <span aria-hidden="true">←</span> Programmes
  </Link>
);

/** The label above a programme's title: its state, and its dates when the page does not show them elsewhere. */
export const ProgrammeLabel: React.FC<{ status: ProgrammeStatus; when?: string; className?: string }> = ({
  status,
  when,
  className = 'mb-4',
}) => (
  <div className={`flex flex-wrap items-center gap-2 ${className}`}>
    <StatusChip status={status} />
    {when && (
      <span className="tag" data-no-decrypt>
        {when}
      </span>
    )}
  </div>
);
