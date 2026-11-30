import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import { SignalTrace } from '../components/ui/Instruments';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ThemedImage from '../theme/ThemedImage';
import { SEOConfig } from '../components/SEO';
import FadeContent from '../components/ui/FadeContent';
import SmartImage from '../components/ui/SmartImage';
import { StatusChip } from '../components/Programmes/ProgrammeCrumb';
import { PROGRAMMES, OTHER_SESSIONS, Programme, programmePath } from '../data/programmes';

/**
 * The Programmes page: a list, in two groups that are never mixed. "Completed" is what we have run, each with its
 * own record page. "Planned" is what we have not run yet. (Until 30 Nov 2026 this page held every programme's
 * full text behind two tabs; Fred asked for past programmes to be documented one by one and for a clear line
 * between what has been done and what is still to come.) The list itself is src/data/programmes.ts.
 */

const Facts: React.FC<{ programme: Programme }> = ({ programme }) => (
  /* data-no-decrypt: the site's reveal effect scrambles letters and digits for a moment; a date must never read wrong. */
  <ul className="space-y-1.5 text-sm mb-4" data-no-decrypt>
    <li className="flex items-start gap-2">
      <FaCalendarAlt aria-hidden="true" className="text-hex mt-0.5 flex-shrink-0" />
      <span>{programme.when}</span>
    </li>
    <li className="flex items-start gap-2">
      <FaMapMarkerAlt aria-hidden="true" className="text-hex mt-0.5 flex-shrink-0" />
      <span>{programme.where}</span>
    </li>
    {programme.who && (
      <li className="flex items-start gap-2">
        <FaUsers aria-hidden="true" className="text-hex mt-0.5 flex-shrink-0" />
        <span>{programme.who}</span>
      </li>
    )}
  </ul>
);

/** A programme we have run: a photograph of it, the facts, and the way to its record. */
const CompletedCard: React.FC<{ programme: Programme }> = ({ programme }) => (
  <article className="interactive-card overflow-hidden flex flex-col h-full">
    {programme.photo && (
      <Link to={programmePath(programme.slug)} tabIndex={-1} aria-hidden="true" className="block">
        <SmartImage src={programme.photo.src} alt="" className="w-full h-52 sm:h-60 object-cover" />
      </Link>
    )}
    <div className="p-6 flex flex-col flex-1">
      <div className="mb-3">
        <StatusChip status="completed" />
      </div>
      <h3 className="type-h3 mb-3">{programme.title}</h3>
      <Facts programme={programme} />
      <p className="opacity-90 mb-6">{programme.summary}</p>
      <Link to={programmePath(programme.slug)} className="custom-button--ghost mt-auto self-start">
        {programme.linkLabel} <span aria-hidden="true">→</span>
      </Link>
    </div>
  </article>
);

/** A programme we have not run: drawn as an outline, with a drawing instead of a photograph. */
const PlannedCard: React.FC<{ programme: Programme }> = ({ programme }) => (
  <article className="programme-plan grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
    <div className="md:col-span-3">
      <div className="mb-3">
        <StatusChip status="planned" />
      </div>
      <h3 className="type-h3 mb-3">{programme.title}</h3>
      <Facts programme={programme} />
      <p className="opacity-90 mb-6">{programme.summary}</p>
      <Link to={programmePath(programme.slug)} className="custom-button--ghost">
        {programme.linkLabel} <span aria-hidden="true">→</span>
      </Link>
    </div>
    {programme.illustration && (
      <div className="md:col-span-2">
        <ThemedImage
          alt={programme.illustration.alt}
          src={programme.illustration.src}
          className="w-full max-w-xs mx-auto h-auto"
        />
      </div>
    )}
  </article>
);

const Programs: React.FC = () => {
  const completed = PROGRAMMES.filter((p) => p.status === 'completed');
  const planned = PROGRAMMES.filter((p) => p.status === 'planned');
  const jumpTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  };

  return (
    <>
      <SEOConfig
        title="Programmes | Plastal-Bot Builders"
        description="The robotics programmes Plastal-Bot Builders has run, each with its own record, and the ones we are planning next."
        image="/resources/SpikePrime/web/challenge-testing-together.jpg"
      />
      <section className="scroll-smooth focus:scroll-auto">
        <Header />

        {/* Introduction */}
        <FadeContent blur={true} duration={900} easing="ease-out" initialOpacity={0}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
            {/* Page heading: the title on the left and its introduction on the right, so neither leaves the other half of the page empty. */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="type-h1 mb-3">
                  Our <span className="text-hex">programmes</span>
                </h1>
                <SignalTrace />
              </div>
              <div className="lg:col-span-5">
                <p className="type-body mb-4">
                  What we have run so far, each with its own record of what was taught and how it went, and what we
                  are planning next. The two are kept apart so you always know which is which.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#completed" onClick={(e) => jumpTo(e, 'completed')} className="programme-jump">
                    <StatusChip status="completed" /> {completed.length} programmes
                  </a>
                  <a href="#planned" onClick={(e) => jumpTo(e, 'planned')} className="programme-jump">
                    <StatusChip status="planned" /> {planned.length} programme{planned.length === 1 ? '' : 's'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeContent>

        {/* Completed */}
        <FadeContent blur={true} duration={900} easing="ease-out" initialOpacity={0} delay={0.1}>
          <div id="completed" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 chapter-anchor">
            <h2 className="type-h2 mb-2">Programmes we have run</h2>
            <p className="type-body max-w-3xl mb-8 opacity-90">
              Each one has its own page: when and where it ran, what the learners did, and how it ended.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {completed.map((programme) => (
                <CompletedCard key={programme.slug} programme={programme} />
              ))}
            </div>

            {/* Run, but not written up yet */}
            <div className="mt-10">
              <h3 className="type-h4 mb-1">Also on our record</h3>
              <p className="type-caption mb-4">Sessions we have run that do not have their own page yet.</p>
              <ul className="programme-also">
                {OTHER_SESSIONS.map((session) => (
                  <li key={session.title}>
                    <span className="programme-also__when" data-no-decrypt>{session.when}</span>
                    <span>
                      <strong className="font-semibold">{session.title}</strong>
                      <span className="block opacity-80 text-sm mt-0.5">{session.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeContent>

        {/* Planned */}
        <FadeContent blur={true} duration={900} easing="ease-out" initialOpacity={0} delay={0.15}>
          <div id="planned" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 chapter-anchor">
            <h2 className="type-h2 mb-2">Planned</h2>
            <p className="type-body max-w-3xl mb-8 opacity-90">
              Not run yet. Dates, venues and details can still change.
            </p>
            <div className="space-y-6">
              {planned.map((programme) => (
                <PlannedCard key={programme.slug} programme={programme} />
              ))}
            </div>
          </div>
        </FadeContent>

        {/* A programme at your school */}
        <FadeContent blur={true} duration={900} easing="ease-out" initialOpacity={0} delay={0.2}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
            <div className="interactive-card wb-glass p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div>
                <h2 className="type-h3 mb-1">Want a programme at your school or hub?</h2>
                <p className="opacity-90">Tell us who the learners are and what you have in mind.</p>
              </div>
              <Link to="/support#partner" className="custom-button text-center" style={{ textDecoration: 'none' }}>
                Talk to us
              </Link>
            </div>
          </div>
        </FadeContent>

        <Footer />
      </section>
    </>
  );
};

export default Programs;
