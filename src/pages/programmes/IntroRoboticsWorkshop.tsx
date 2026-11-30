import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { SEOConfig } from '../../components/SEO';
import FadeContent from '../../components/ui/FadeContent';
import SmartImage from '../../components/ui/SmartImage';
import PhotoGrid, { Photo } from '../../components/Journey/PhotoGrid';
import { ProgrammeBack, ProgrammeLabel } from '../../components/Programmes/ProgrammeCrumb';

/**
 * The Introduction to Robotics and Programming Workshop (May 2024). Moved here from the Programmes page on
 * 30 Nov 2026 with its text as it was, so that each programme has its own page. It still reads as an essay about
 * why robotics matters rather than a record of what happened; a record like the SPIKE Prime Bootcamp's is the
 * next step (our Facebook posts from May 2024 have the three days).
 */
const IntroRoboticsWorkshop: React.FC = () => {
  const introGallery: Photo[] = [
    'IMG_4428', 'IMG_4433', 'IMG_4555', 'IMG_4565', 'IMG_4592', 'IMG_4622', 'IMG_4754', 'IMG_4765', 'IMG_4596',
  ].map((name, i) => ({
    src: `resources/IntroRoboticsWorkshop/${name}.jpg`,
    alt: `Learners at the Introduction to Robotics and Programming Workshop, photo ${i + 1}`,
  }));

  return (
    <>
      <SEOConfig
        title="Introduction to Robotics and Programming Workshop | Plastal-Bot Builders"
        description="Our three-day introductory workshop in May 2024 at the American Corner, Copperbelt University: electronics, Tinkercad circuit simulation and Arduino programming for beginners."
        image="/resources/IntroRoboticsWorkshop/IMG_4428.jpg"
      />
      <section className="scroll-smooth focus:scroll-auto">
        <Header />
        {/* Intro Workshop Section */}
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0} delay={0.3}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
            {/* Hero / Introduction */}
            <div className="mb-8">
              <ProgrammeBack />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 lg:items-end mt-5">
              <div className="lg:col-span-7">
              <ProgrammeLabel status="completed" when="May 2024 · three days" />
              <h1 className="type-h1">
                Introduction to Robotics and <span className="text-hex">Programming Workshop</span>
              </h1>
              </div>
              <p className="type-body lg:col-span-5">
                Robotics education is a powerful catalyst for opportunity in Zambia. Despite perceptions about limited infrastructure
                and job prospects, hands-on robotics and programming help learners build critical thinking, creativity, and problem-solving
                skills. These workshops bridge the digital divide and open pathways to innovation, entrepreneurship, and future-ready careers.
              </p>
              </div>
              
              <div className="mt-6 rounded-xl overflow-hidden interactive-card">
                <SmartImage
                  src="resources/IntroRoboticsWorkshop/IMG_4428.jpg"
                  alt="Learners building robots at the Introduction to Robotics and Programming Workshop"
                  className="w-full h-56 md:h-72 object-cover"
                />
              </div>
            </div>

            {/* Program Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="interactive-card p-6">
                <h3 className="text-xl font-bold mb-2 text-hex">Why Robotics in Zambia?</h3>
                <p className="opacity-90">
                  Beyond the myths that robotics is impractical, the field develops transferable skills and stimulates local innovation.
                  It supports economic growth by nurturing problem solvers who can tackle community challenges with technology.
                </p>
              </div>
              <div className="interactive-card p-6">
                <h3 className="text-xl font-bold mb-2 text-hex">Workshop Goals</h3>
                <ul className="list-disc list-inside space-y-1 opacity-90">
                  <li>Ignite curiosity and confidence with hands-on builds</li>
                  <li>Bridge the digital divide using accessible tools</li>
                  <li>Foster teamwork, communication, and leadership</li>
                  <li>Promote STEM pathways for long-term growth</li>
                </ul>
              </div>
              <figure className="interactive-card overflow-hidden">
                <SmartImage
                  src="resources/IntroRoboticsWorkshop/web/intro-wiring-circuit.jpg"
                  alt="A learner wires a breadboard circuit next to a laptop"
                  className="w-full h-full min-h-[14rem] object-cover"
                />
              </figure>
            </div>

            {/* Impact Areas */}
            <h2 className="text-2xl font-bold mb-4">Impact Areas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {[
                {
                  title: 'Addressing Challenges in the Zambian Landscape',
                  photo: { src: 'resources/IntroRoboticsWorkshop/web/intro-laptop-sim.jpg', alt: 'A Tinkercad circuit simulation on a laptop beside the real breadboard a learner is wiring' },
                  points: [
                    'Filling educational gaps with blended learning',
                    'Tinkercad integration for safe circuit prototyping',
                    'Hands-on activities for lasting understanding'
                  ]
                },
                {
                  title: 'Promoting Inclusivity and Community Development',
                  photo: { src: 'resources/IntroRoboticsWorkshop/web/intro-class-presentation.jpg', alt: 'Pupils in school uniform present their work on a projector screen' },
                  points: [
                    'Broad age range participation (as young as 6)',
                    'Reducing gender disparities via outreach',
                    'Community showcases and parent engagement'
                  ]
                },
                {
                  title: 'Tackling Youth Unemployment',
                  points: [
                    'Alignment with market skills: Python, C++, Arduino',
                    'Foundations in microcontrollers and robotics',
                    'Portfolio-building through practical projects'
                  ]
                },
                {
                  title: 'Improving Education Quality',
                  points: [
                    'Critical thinking and problem-solving',
                    'Collaborative teamwork and peer learning',
                    'Creativity through design and iteration'
                  ]
                },
              ].map((block: { title: string; points: string[]; photo?: { src: string; alt: string } }, i) => (
                <div key={i} className="interactive-card overflow-hidden">
                  {block.photo && (
                    <SmartImage src={block.photo.src} alt={block.photo.alt} className="w-full h-44 sm:h-52 object-cover" />
                  )}
                  <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-hex">{block.title}</h3>
                  <ul className="list-disc list-inside space-y-1 opacity-90">
                    {block.points.map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Unique Insights */}
            <h2 className="text-2xl font-bold mb-4">Unique Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { title: 'Empowering Local Innovators', desc: 'Learners prototype solutions to local challenges, building agency and ownership.' },
                { title: 'Sustainable Development (SDGs)', desc: 'Aligns with quality education, decent work, and industry innovation.' },
                { title: 'Global Collaboration', desc: 'Encourages partnerships with clubs, universities, and global mentors.' }
              ].map((item, i) => (
                <div key={i} className="interactive-card p-6">
                  <h3 className="text-xl font-bold mb-2 text-hex">{item.title}</h3>
                  <p className="opacity-90">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Community & National Impact */}
            <div className="interactive-card overflow-hidden mb-10 grid grid-cols-1 md:grid-cols-5">
              <SmartImage
                src="resources/IntroRoboticsWorkshop/web/intro-wiring-closeup.jpg"
                alt="A learner looks up from the circuit he is building with a facilitator"
                className="w-full h-64 md:h-72 object-cover object-top md:col-span-2"
              />
              <div className="p-6 md:col-span-3 flex flex-col justify-center">
                <h2 className="text-2xl font-bold mb-2">Community & National Impact</h2>
                <p className="opacity-90">
                  Robotics education strengthens the local economy, attracts investment, and nurtures an innovation culture.
                  By equipping youth with modern skills, workshops like this accelerate Zambia's progress and competitiveness.
                </p>
              </div>
            </div>

            {/* Role of Stakeholders */}
            <h2 className="text-2xl font-bold mb-4">Role of Stakeholders</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {[
                { title: 'Educators', desc: 'Integrate project-based robotics and encourage experimentation.' },
                { title: 'Parents & Community', desc: 'Support participation and celebrate achievements.' },
                { title: 'Policymakers', desc: 'Invest in STEM infrastructure and teacher training.' },
                { title: 'Private Sector & Non-profits', desc: 'Provide mentorships, internships, and sponsorships.' }
              ].map((s, i) => (
                <div key={i} className="interactive-card p-6">
                  <h3 className="text-xl font-bold mb-2 text-hex">{s.title}</h3>
                  <p className="opacity-90">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Conclusion */}
            <div className="interactive-card p-6 mb-10">
              <h2 className="text-2xl font-bold mb-2">Conclusion</h2>
              <p className="opacity-90">
                This completed workshop prepared youth for future careers, fostered innovation, and contributed to national development.
                Its lasting impact continues as learners apply their skills in schools, clubs, and community projects.
              </p>
            </div>

            {/* Gallery */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Workshop Gallery</h2>
              <PhotoGrid photos={introGallery} className="grid grid-cols-2 md:grid-cols-3 gap-3" tileClassName="w-full h-28 md:h-40 object-cover rounded-lg" />
            </div>
          </div>
        </FadeContent>

        <Footer />
      </section>
    </>
  );
};

export default IntroRoboticsWorkshop;
