import React, { useEffect } from 'react';
import { LinkLine } from '../components/ui/Instruments';
import { Link, useLocation } from 'react-router-dom';
import { FaChalkboardTeacher, FaEnvelope, FaHandshake, FaLaptop, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ThemedImage from '../theme/ThemedImage';
import { SEOConfig } from '../components/SEO';
import FadeContent from '../components/ui/FadeContent';

/**
 * The one Support page. It replaced a hub and nine sub-pages (donations, sponsorship tiers, fundraising,
 * mentorship forms and so on) on 30 Nov 2026: those described programmes we do not run, and their buttons and forms
 * led nowhere. This page lists only what someone can really do today, and every button reaches a person:
 * an email or a WhatsApp message to the team, or the membership form.
 *
 * Deliberately not here: taking money online (we are not set up for it), fixed sponsorship packages, impact
 * numbers. Add a way of supporting only when it works end to end.
 *
 * The page stores nothing. Old addresses (/support/donations, ...) forward here from App.tsx, some to a section.
 */

/** How to reach the team: the same address and number as the footer and the RoboCore enquiry page. */
const EMAIL = 'plastalbotbuilders@gmail.com';
const WHATSAPP = '260975608103';
const WHATSAPP_SHOWN = '+260 975 608103';

const mailLink = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

type Way = {
  id: string;
  Icon: typeof FaHandshake;
  image: string;
  alt: string;
  who: string;
  title: [string, string];
  text: string;
  examples: string[];
  action: { label: string; to: string } | { label: string; subject: string };
};

const WAYS: Way[] = [
  {
    id: 'partner',
    Icon: FaHandshake,
    image: 'resources/Illustrations/Partnerships.svg',
    alt: 'Two people shaking hands on a partnership',
    who: 'Companies, schools and organisations',
    title: ['Sponsor', 'or partner'],
    text:
      'Back a workshop, host a session, or bring robotics into your own programme. There are no fixed packages: tell us what you have in mind and we will work out what fits.',
    examples: ['Fund a workshop or a bootcamp', 'Host us at your school or hub', 'Back a competition team'],
    action: { label: 'Start a conversation', subject: 'Sponsoring or partnering with Plastal-Bot Builders' },
  },
  {
    id: 'volunteer',
    Icon: FaChalkboardTeacher,
    image: 'resources/Illustrations/Mentorship.svg',
    alt: 'A mentor guiding a learner',
    who: 'Engineers, teachers, students and makers',
    title: ['Volunteer', 'or mentor'],
    text:
      'Help run a workshop, mentor a team, or teach what you know: electronics, code, design, or how to present an idea. One afternoon helps. So does a whole term.',
    examples: ['Help at a workshop', 'Mentor a student team', 'Teach a skill you use at work'],
    action: { label: 'Apply to join', to: '/membershipform' },
  },
  {
    id: 'equipment',
    Icon: FaLaptop,
    image: 'resources/Illustrations/Fundraising.svg',
    alt: 'Boxes of electronics being handed over',
    who: 'Anyone with kit sitting idle',
    title: ['Give', 'equipment'],
    text:
      'Laptops, robotics kits, components and tools go straight into learners’ hands. Working or repairable, tell us what you have and where it is.',
    examples: ['Laptops and tablets', 'Robotics kits and microcontrollers', 'Tools and electronic components'],
    action: { label: 'Offer equipment', subject: 'Equipment for Plastal-Bot Builders' },
  },
];

const STEPS = [
  { title: 'Message us', text: 'Email or WhatsApp. Say who you are and what you have in mind.' },
  { title: 'We talk', text: 'A short call or a visit, so we understand what you want to achieve.' },
  { title: 'We agree the next step', text: 'A date, a workshop or a hand-over: something concrete.' },
];

const Support: React.FC = () => {
  const { hash } = useLocation();

  // Links such as /support#volunteer (the footer, the old sub-page addresses) land on their section. The page
  // scrolls inside the app's own container, so the browser does not do this for a link from another page.
  useEffect(() => {
    if (!hash) return undefined;
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <>
      <SEOConfig
        title="Support Plastal-Bot Builders — Sponsor, Volunteer or Give Equipment"
        description="Three ways to back robotics education in Zambia: sponsor or partner with us, volunteer or mentor, or give equipment. Reach the team by email or WhatsApp."
        image="/resources/Photos/fredmpelembe.jpeg"
      />
      <section className="scroll-smooth focus:scroll-auto">
        <Header />
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
            {/* Hero */}
            {/* The words on the left, the Support illustration on the right (it was text only, in the left 60% of
                the page, with the rest left empty). */}
            <section className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
              <h1 className="mb-6 type-h1">
                <span className="text-hex">Support</span> Us
              </h1>
              <LinkLine />
              <p className="type-body mb-4">
                We teach robotics and coding to young people in Zambia. We are a small team, so the help that counts is
                practical: a partner who opens a door, a volunteer who shows up, a laptop that still works.
              </p>
              <p className="type-body mb-8">
                Supporters like MTN Zambia, Zamtel, KoBold Metals and Zanaco helped take our team to the AI
                for Good finals in Geneva.{' '}
                <Link to="/journey-to-geneva" className="text-hex font-semibold hover:underline">
                  Read that story
                </Link>
                .
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="custom-button text-center" style={{ textDecoration: 'none' }}>
                  Talk to us
                </a>
                <Link to="/membershipform" className="custom-button--ghost text-center" style={{ textDecoration: 'none' }}>
                  Volunteer
                </Link>
              </div>
              </div>
              <div className="lg:col-span-5">
                {/* Nonprofit.svg, not Support.svg: that one is a customer-service drawing labelled "customer loyalty"
                    and "promotion", which is not what this page is about. */}
                <ThemedImage
                  alt="Illustration of people working together for a cause"
                  src="resources/Illustrations/Nonprofit.svg"
                  className="w-full max-w-md mx-auto h-auto"
                />
              </div>
            </section>

            {/* The three ways */}
            <section className="mb-16" aria-labelledby="ways-title">
              <h2 id="ways-title" className="mb-8 type-h2">
                <span className="text-hex">Three ways</span> to help
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {WAYS.map(({ id, Icon, image, alt, who, title, text, examples, action }) => (
                  <div key={id} id={id} className="interactive-card p-6 flex flex-col h-full scroll-mt-28">
                    <div className="mb-4">
                      <ThemedImage alt={alt} src={image} className="w-full h-auto object-cover" />
                    </div>
                    <p className="text-xs uppercase tracking-widest text-hex mb-2">{who}</p>
                    <h3 className="text-xl font-semibold mb-3">
                      <Icon aria-hidden="true" className="inline-block mr-2 text-hex" />
                      <span className="text-hex">{title[0]}</span> {title[1]}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed mb-4">{text}</p>
                    <ul className="text-sm space-y-1 mb-6">
                      {examples.map((example) => (
                        <li key={example} className="flex items-start">
                          <span aria-hidden="true" className="text-hex mr-2">•</span>
                          {example}
                        </li>
                      ))}
                    </ul>
                    {'to' in action ? (
                      <Link to={action.to} className="custom-button--ghost text-center mt-auto" style={{ textDecoration: 'none' }}>
                        {action.label}
                      </Link>
                    ) : (
                      <a href={mailLink(action.subject)} className="custom-button--ghost text-center mt-auto" style={{ textDecoration: 'none' }}>
                        {action.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* What happens after you write */}
            <section className="mb-16" aria-labelledby="steps-title">
              <h2 id="steps-title" className="mb-8 type-h2">
                <span className="text-hex">What happens</span> next
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {STEPS.map(({ title, text }, i) => (
                  <li key={title} className="interactive-card p-5 text-center flex flex-col items-center">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-accent on-accent flex items-center justify-center font-bold mb-3"
                    >
                      {i + 1}
                    </span>
                    <h3 className="type-h4 mb-1">{title}</h3>
                    <p className="text-sm leading-relaxed opacity-85">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Reach us */}
            <section id="contact" className="scroll-mt-28" aria-labelledby="contact-title">
              <h2 id="contact-title" className="mb-8 type-h2">
                <span className="text-hex">Reach</span> us
              </h2>
              <div className="interactive-card p-6 sm:p-8">
                <p className="type-body mb-6 max-w-2xl">
                  Write to us and a member of the team will answer. Tell us who you are and which of the three ways you
                  have in mind.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <a
                    href={mailLink('Supporting Plastal-Bot Builders')}
                    className="custom-button inline-flex items-center justify-center gap-2"
                    style={{ textDecoration: 'none' }}
                  >
                    <FaEnvelope aria-hidden="true" /> Email us
                  </a>
                  <a
                    href={whatsappLink('Hello Plastal-Bot Builders, I would like to support your work.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="custom-button--ghost text-center"
                    style={{ textDecoration: 'none' }}
                  >
                    <FaWhatsapp aria-hidden="true" /> WhatsApp
                  </a>
                </div>
                <ul className="text-sm space-y-2 mb-6">
                  <li className="flex items-center">
                    <FaEnvelope aria-hidden="true" className="text-hex mr-2 flex-shrink-0" />
                    <span>{EMAIL}</span>
                  </li>
                  <li className="flex items-center">
                    <FaWhatsapp aria-hidden="true" className="text-hex mr-2 flex-shrink-0" />
                    <span>{WHATSAPP_SHOWN}</span>
                  </li>
                  <li className="flex items-center">
                    <FaMapMarkerAlt aria-hidden="true" className="text-hex mr-2 flex-shrink-0" />
                    <span>Lusaka, Zambia</span>
                  </li>
                </ul>
                <p className="text-sm opacity-85 max-w-2xl">
                  We are not set up to take money online yet. If you would like to fund something specific, talk to us
                  about sponsoring it.
                </p>
              </div>
            </section>
          </div>
        </FadeContent>
        <Footer />
      </section>
    </>
  );
};

export default Support;
