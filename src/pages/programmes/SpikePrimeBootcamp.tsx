import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaRobot, FaFacebook } from 'react-icons/fa';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { SEOConfig } from '../../components/SEO';
import FadeContent from '../../components/ui/FadeContent';
import SmartImage from '../../components/ui/SmartImage';
import PhotoGrid, { Photo } from '../../components/Journey/PhotoGrid';
import { ProgrammeBack, ProgrammeLabel } from '../../components/Programmes/ProgrammeCrumb';
import StoryChapter from '../../components/Journey/StoryChapter';

/**
 * The record of the LEGO SPIKE Prime Robotics Bootcamp, 31 May to 12 July 2025.
 *
 * WHERE EVERY FACT COMES FROM (written 30 Nov 2026):
 *  - The certificate handed out on the last day (visible in the photographs): "LEGO Spike Prime Robotics Bootcamp
 *    organized by Plastal-Bot Builders, held from 31st May to 12th July", "Venue: American Corner CBU", "Date
 *    Issued: 12th July, 2025", with the American Spaces Zambia and Technicbots logos.
 *  - Our own Facebook posts from March to July 2025: the call for learners (ages 10 to 16, free, online Fridays
 *    and in-person Saturdays, registration closing 25 May), each session's recap, the Scavenger Hunt Challenge
 *    announcement (12 July; follow lines, pick up objects, bring them back for points), the judges, the guest
 *    speaker, the team names and the closing thank-you.
 *  - The kits: the Technicbots / David page on this site (about US$2,000 raised in 2024).
 * NOT here, because neither record shows it: how many learners took part, any part played by the CBU Robotics
 * Club, and CAD or 3D printing (the page this replaces claimed all three). Add them only when Fred confirms.
 * Children are not named.
 * PHOTOGRAPHS: sessions 1 to 4 are from the team's own Drive folder "SpikePrimeBootCamp" (Day 1 to Day 4; Fred
 * shared it on 30 Nov 2026; two of session 3's come from the "untitled folder" inside Day 3, a hand-picked
 * selection). Web-sized copies are in resources/SpikePrime/web/day*-*.jpg; the 1600 px sources are
 * kept outside the repository in ~/RoboCoreProjects/Plastal_Programme_Photos/spike_prime_2025. The folder had no
 * Day 5, so session 5 has no photos. The final day's photos are the photographer's set already in the repository.
 */

const W = 'resources/SpikePrime/web';
const FACEBOOK = 'https://www.facebook.com/plastalbotbuiders';

type Part = { mode: 'online' | 'in-person'; when: string; text: string };
type Session = { title: string; parts: Part[]; photos?: Photo[] };

const SESSIONS: Session[] = [
  {
    title: 'Meet the kit',
    parts: [
      {
        mode: 'in-person',
        when: 'Saturday 31 May',
        text: 'The first session at the American Corner. Learners opened the SPIKE Prime kits, built their first robots and began programming them.',
      },
    ],
    photos: [
      { src: `${W}/day1-full-room.jpg`, alt: 'Learners sit at long tables with laptops and SPIKE Prime kits, facing a screen at the front of the American Corner', caption: 'The first session, 31 May' },
      { src: `${W}/day1-connecting-the-hub.jpg`, alt: 'Seven boys crowd around a laptop connected by cable to a SPIKE Prime hub', caption: 'Connecting the hub' },
      { src: `${W}/day1-first-builds.jpg`, alt: 'Three girls build with pieces from an open SPIKE Prime kit', caption: 'First builds' },
      { src: `${W}/day1-first-program.jpg`, alt: 'Seven learners stand around a laptop showing block code, with small builds on the table', caption: 'A first program' },
    ],
  },
  {
    title: 'Making it move',
    parts: [
      { mode: 'online', when: 'Friday', text: 'The basics of robot movement: driving straight and making turns.' },
      { mode: 'in-person', when: 'Saturday', text: 'Programming those movements for real, and testing the builds on the table.' },
    ],
    photos: [
      { src: `${W}/day2-the-room.jpg`, alt: 'Learners at tables with laptops and yellow SPIKE Prime kit boxes', caption: 'Day 2 at the American Corner' },
      { src: `${W}/day2-building-together.jpg`, alt: 'Four boys reach in to build a robot together beside an open kit', caption: 'Building together' },
      { src: `${W}/day2-robot-on-the-table.jpg`, alt: 'A facilitator leans over a table covered in parts while learners watch a small wheeled robot', caption: 'A robot on the table' },
      { src: `${W}/day2-two-at-the-laptop.jpg`, alt: 'Two boys lean over a laptop with a robot beside it', caption: 'Two at the laptop' },
    ],
  },
  {
    title: 'How robots sense',
    parts: [
      { mode: 'online', when: 'Friday 13 June', text: 'The colour, distance and touch sensors: how a robot sees, feels and reacts.' },
      { mode: 'in-person', when: 'Saturday', text: 'Detecting colours and sensing distance, and testing how sensors let a robot respond to what is around it.' },
    ],
    photos: [
      { src: `${W}/day3-around-the-laptops.jpg`, alt: 'Seven boys study two laptops with their robot on the table in front of them', caption: 'Working it out' },
      { src: `${W}/day3-distance-sensor-robot.jpg`, alt: 'A close view of a wheeled robot with a distance sensor mounted on its front like a pair of eyes', caption: 'A robot with its distance sensor' },
      { src: `${W}/day3-adjusting-the-robot.jpg`, alt: 'A learner steadies his robot, which has a distance sensor on the front, on the table', caption: 'Setting it down for a test' },
      { src: `${W}/day3-group-photo.jpg`, alt: 'Learners and facilitators stand together behind two SPIKE Prime kit boxes', caption: 'Day 3 group photo' },
    ],
  },
  {
    title: 'Loops and logic',
    parts: [
      { mode: 'online', when: 'Friday 27 June', text: 'Intermediate programming: loops, conditions and sound, with the robot answering its sensors and lighting up its display.' },
      { mode: 'in-person', when: 'Saturday', text: 'Putting loops and logic to work, so the robots react to what they sense.' },
    ],
    photos: [
      { src: `${W}/day4-typing-the-program.jpg`, alt: 'Two boys work at a laptop, one typing', caption: 'Writing the program' },
      { src: `${W}/day4-robot-and-code.jpg`, alt: 'A robot sits on the table in front of a laptop showing a long block program', caption: 'The robot and its code' },
      { src: `${W}/day4-facilitator-helps.jpg`, alt: 'A facilitator points at a laptop screen for three learners', caption: 'A facilitator helps' },
      { src: `${W}/day4-explaining-the-program.jpg`, alt: 'A facilitator gestures as he explains a block program on the screen to a group of learners', caption: 'Talking through the code' },
    ],
  },
  {
    title: 'Ready for the challenge',
    parts: [
      { mode: 'online', when: 'Friday', text: 'Advanced movement techniques, and the full details of the final challenge.' },
      { mode: 'in-person', when: 'Saturday', text: 'The last lessons: perfecting the code, testing the builds and getting ready for competition day.' },
    ],
  },
];

// Who is who in the photographs: Fred, 30 Nov 2026 (he sent the three pictures with the names). The portraits are
// cut from the final-day photographs (SCAVENGER HUNT 61 and 22 of 82).
const JUDGES = [
  { name: 'Kalubwa Darius Lungénda', role: 'Electromechanical engineer and co-founder of UniplexityAI', photo: `${W}/judge-kalubwa-darius-lungenda.jpg` },
  { name: 'Aliyon Tembo', role: 'Student engineer working across hardware and software', photo: `${W}/judge-aliyon-tembo.jpg` },
  { name: 'Temwani Sungubele', role: 'Computer science student and CEO of Veyonix Technology Company', photo: `${W}/judge-temwani-sungubele.jpg` },
];

const CHALLENGE_PHOTOS: Photo[] = [
  { src: `${W}/bootcamp-building-together.jpg`, alt: 'A learner positions a LEGO SPIKE Prime robot on the challenge mat', caption: 'Setting the robot on its course' },
  { src: `${W}/challenge-team-checks-code.jpg`, alt: 'Four learners study a laptop with their robot beside it', caption: 'Checking the program' },
  { src: `${W}/bootcamp-coding-the-robot.jpg`, alt: 'A learner programs the robot while teammates watch', caption: 'Programming the next move' },
  { src: `${W}/challenge-robot-off-the-field.jpg`, alt: 'A learner lifts his robot from a challenge mat marked Field 1', caption: 'Off the field for a fix' },
  { src: `${W}/bootcamp-team-at-laptop.jpg`, alt: 'A group of boys gathers around a laptop and their robot', caption: 'Team problem-solving' },
  { src: `${W}/bootcamp-first-robot-test.jpg`, alt: 'Learners lean over a table to watch their robot run', caption: 'Watching a run' },
  { src: `${W}/challenge-facilitator-helps.jpg`, alt: 'A facilitator looks over a team’s work with three learners', caption: 'A facilitator checks in' },
  { src: `${W}/bootcamp-team-debugging.jpg`, alt: 'Two learners smile while working at a laptop together', caption: 'Debugging together' },
  { src: `${W}/bootcamp-facilitators-and-learners.jpg`, alt: 'Facilitators and learners read a challenge sheet together', caption: 'Reading the next clue' },
  { src: `${W}/bootcamp-robot-presentation.jpg`, alt: 'Judge Kalubwa Darius Lungénda at the podium with his laptop', caption: 'Judge Kalubwa Darius Lungénda' },
  { src: 'resources/SpikePrime/SCAVENGERHUNT7.jpg', alt: 'A learner receives a certificate at the front of the room', caption: 'Certificate handover' },
  { src: `${W}/challenge-two-learners.jpg`, alt: 'Two learners smile and make peace signs for the camera', caption: 'Two of the learners' },
  { src: 'resources/SpikePrime/SCAVENGERHUNT6.jpg', alt: 'Bootcamp learners hold up their certificates in a group photo', caption: 'Every learner, certified' },
  { src: `${W}/bootcamp-organising-team.jpg`, alt: 'Five adults, the three judges among them, stand together at the front of the room', caption: 'The judges and guests' },
  { src: `${W}/challenge-facilitator-and-learner.jpg`, alt: 'Aliyon Tembo stands with folded arms beside Temwani Sungubele, who gives two thumbs up', caption: 'Judges Aliyon Tembo and Temwani Sungubele' },
];

const ModeChip: React.FC<{ mode: Part['mode'] }> = ({ mode }) => (
  <span className={`session-mode session-mode--${mode}`}>{mode === 'online' ? 'Online' : 'In person'}</span>
);

const SpikePrimeBootcamp: React.FC = () => (
  <>
    <SEOConfig
      title="LEGO SPIKE Prime Robotics Bootcamp 2025 | Plastal-Bot Builders"
      description="The record of our six-week LEGO SPIKE Prime Robotics Bootcamp for ages 10 to 16, run from 31 May to 12 July 2025 at the American Corner, Copperbelt University: the sessions, the final robot challenge and the people who made it possible."
      image="/resources/SpikePrime/web/challenge-testing-together.jpg"
    />
    <div className="scroll-smooth focus:scroll-auto">
      <Header />
      {/* ---------- Hero ---------- */}
      <FadeContent blur duration={900} easing="ease-out" initialOpacity={0}>
        <section className="w-full px-4 sm:px-6 lg:px-8 pt-8 pb-4" aria-labelledby="bootcamp-title">
          <div className="max-w-7xl mx-auto">
            <ProgrammeBack />
            <div className="story-hero mt-4">
              <SmartImage
                src={`${W}/challenge-testing-together.jpg`}
                alt="Four learners lean over a table to watch their LEGO SPIKE Prime robot between two laptops"
                className="story-hero__img"
                loading="eager"
                style={{ objectPosition: '50% 30%' }}
              />
              <div className="story-hero__scrim" aria-hidden="true" />
              <div className="story-hero__body">
                <ProgrammeLabel status="completed" />
                <h1 id="bootcamp-title" className="type-h1 mb-3">
                  LEGO SPIKE Prime Robotics Bootcamp
                </h1>
                <p className="type-body max-w-2xl" style={{ color: 'rgba(255,255,255,.92)' }}>
                  Six weeks of building and coding robots at the American Corner in Kitwe, for learners aged 10 to
                  16. This is the record of what we ran: the sessions, the final challenge and the people who made
                  it possible.
                </p>
              </div>
            </div>

            {/* Key facts */}
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4" data-no-decrypt>
              {[
                { Icon: FaCalendarAlt, big: '31 May – 12 July 2025', small: 'Six weeks' },
                { Icon: FaMapMarkerAlt, big: 'American Corner, CBU', small: 'Copperbelt University, Kitwe' },
                { Icon: FaUsers, big: 'Ages 10 to 16', small: 'Free to join' },
                { Icon: FaRobot, big: 'LEGO SPIKE Prime', small: 'Build it, then code it' },
              ].map(({ Icon, big, small }) => (
                <li key={big} className="fact-tile">
                  <Icon aria-hidden="true" className="mx-auto mb-2 text-hex" />
                  <p className="text-sm font-bold">{big}</p>
                  <p className="text-xs opacity-75 mt-0.5">{small}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </FadeContent>

      {/* ---------- 01 How it was set up ---------- */}
      <StoryChapter
        id="setup"
        number="01"
        timeframe="March – May 2025"
        title={<span className="text-hex">How it was set up</span>}
        lede="A bootcamp for beginners and the already curious alike, with an online lesson every Friday and a hands-on session every Saturday."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="type-body mb-4">
              The robots were LEGO Education SPIKE Prime kits, bought with about US$2,000 that we raised in 2024
              with the help of fundraising partners including{' '}
              <Link to="/team/technicbots" className="text-hex font-semibold hover:underline">
                Technicbots
              </Link>
              . On 28 March 2025 we took them to Valley View Combined School for a workshop on block programming and
              sensors.
            </p>
            <p className="type-body mb-6">
              In May we opened registration for something longer: free, for ages 10 to 16, with a certificate and a
              final showcase. Registration closed on 25 May, and the first session was on Saturday 31 May.
            </p>

            <h3 className="type-h4 mb-3">How each week ran</h3>
            <ul className="space-y-3">
              <li className="interactive-card p-5">
                <ModeChip mode="online" />
                <p className="font-semibold mt-2">Fridays, 2 to 4 pm, on Google Meet</p>
                <p className="opacity-90 text-sm mt-1">A lesson introducing the week’s idea, so Saturday could be spent building.</p>
              </li>
              <li className="interactive-card p-5">
                <ModeChip mode="in-person" />
                <p className="font-semibold mt-2">Saturdays at the American Corner, Copperbelt University</p>
                <p className="opacity-90 text-sm mt-1">Building and programming the robots in teams, with facilitators at each table.</p>
              </li>
            </ul>
          </div>
          <figure className="lg:col-span-5">
            <SmartImage
              src={`${W}/bootcamp-kit-unboxing.jpg`}
              alt="Three learners work from an open SPIKE Prime kit with a robot beside them"
              className="w-full h-72 lg:h-full lg:min-h-[24rem] object-cover rounded-xl"
            />
            <figcaption className="type-caption mt-2">Building from a SPIKE Prime kit on the final day.</figcaption>
          </figure>
        </div>
      </StoryChapter>

      {/* ---------- 02 Session by session ---------- */}
      <StoryChapter
        id="sessions"
        number="02"
        timeframe="31 May – 5 July 2025"
        title={<span className="text-hex">Session by session</span>}
        lede="Five sessions, from a box of parts to a robot that reacts to the world, each one adding a skill the final challenge would need."
      >
        {/* Each session: its name on the left, what was taught beside it, and that day's photographs in a strip
            underneath. (The photographs first stood in a block beside the text, which left the card half empty
            wherever the text was short.) */}
        <ol className="space-y-6">
          {SESSIONS.map((session, i) => (
            <li key={session.title} className="interactive-card p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4">
                <div className="lg:col-span-4">
                  <p className="session-number" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="type-h3">
                    <span className="sr-only">Session {i + 1}: </span>
                    {session.title}
                  </h3>
                </div>
                <ul className={`lg:col-span-8 grid grid-cols-1 gap-4 md:gap-8 ${session.parts.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {session.parts.map((part) => (
                    <li key={part.mode}>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <ModeChip mode={part.mode} />
                        <span className="text-sm font-semibold" data-no-decrypt>{part.when}</span>
                      </div>
                      <p className="opacity-90">{part.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {session.photos && (
                <div className="mt-6">
                  <PhotoGrid
                    photos={session.photos}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-3"
                    tileClassName="w-full h-32 sm:h-44 lg:h-40 xl:h-48 object-cover rounded-lg"
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </StoryChapter>

      {/* ---------- 03 The final challenge ---------- */}
      <StoryChapter
        id="challenge"
        number="03"
        timeframe="12 July 2025"
        title={<span className="text-hex">The Scavenger Hunt Challenge</span>}
        lede="The last day, and the test of everything: a competition day at the American Corner, from eight in the morning to three in the afternoon."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-10">
          <div className="lg:col-span-7">
            <p className="type-body mb-4">
              Each team built and programmed a robot to follow lines, pick up objects and carry them back to the
              start, scoring points for every one it brought home. The teams chose their own names, Tech Titans and
              Cyber Squad among them.
            </p>
            <p className="type-body mb-8">
              A panel of three judges scored the runs. Every learner went home with a certificate, and two were
              recognised as the bootcamp’s most outstanding participants.
            </p>

            <h3 className="type-h4 mb-3">Guest speaker</h3>
            <div className="interactive-card p-5">
              <p className="font-semibold">Eng. Yvonne Shumba</p>
              <p className="opacity-85 text-sm mt-0.5">
                Global Service Excellence Specialist at Epiroc, representing LauncHER Engineers Hub
              </p>
              <p className="opacity-90 text-sm mt-3">
                She spoke to the learners on the final day. She is an advocate for diversity in STEM and mentors young
                women entering engineering.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <h3 className="type-h4 mb-3">The judges</h3>
            <ul className="space-y-3">
              {JUDGES.map((judge) => (
                <li key={judge.name} className="interactive-card overflow-hidden flex items-stretch">
                  <SmartImage
                    src={judge.photo}
                    alt={`${judge.name}, photographed at the bootcamp's final day`}
                    className="w-24 sm:w-28 flex-shrink-0 object-cover object-top"
                    style={{ aspectRatio: '4 / 5' }}
                  />
                  <div className="p-4 flex flex-col justify-center">
                    <p className="font-semibold">{judge.name}</p>
                    <p className="opacity-85 text-sm mt-0.5">{judge.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="type-h4 mb-1">The day in pictures</h3>
        <p className="type-caption mb-4">Photographs from the final day, 12 July 2025.</p>
        <PhotoGrid photos={CHALLENGE_PHOTOS} />
      </StoryChapter>

      {/* ---------- 04 Who made it possible ---------- */}
      <StoryChapter
        id="thanks"
        number="04"
        title={<span className="text-hex">Who made it possible</span>}
        lede="A free bootcamp only happens when other people give something: a room, equipment, a Saturday."
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { who: 'American Corner, Copperbelt University', what: 'Part of American Spaces Zambia. It gave the bootcamp its home for every in-person session.' },
            { who: 'Technicbots and our fundraising partners', what: 'Their help in 2024 paid for the SPIKE Prime kits the learners built with.' },
            { who: 'The judges and our guest speaker', what: 'Four professionals and students in engineering and technology who gave the final day their time.' },
            { who: 'Parents and guardians', what: 'They brought the learners every Saturday and logged them in every Friday.' },
          ].map((item) => (
            <li key={item.who} className="interactive-card p-6">
              <h3 className="text-hex text-lg font-bold mb-2">{item.who}</h3>
              <p className="opacity-90 text-sm">{item.what}</p>
            </li>
          ))}
        </ul>
      </StoryChapter>

      {/* ---------- Where the record comes from, and what next ---------- */}
      <FadeContent blur duration={900} easing="ease-out" initialOpacity={0}>
        <section className="w-full px-4 sm:px-6 lg:px-8 pt-2 pb-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="interactive-card wb-glass p-6 sm:p-8">
              <h2 className="type-h3 mb-2">As it happened</h2>
              <p className="opacity-90 mb-5">
                We posted every session at the time. This page was put together from those posts, from our own
                photographs of each session and from the certificate each learner received.
              </p>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className="custom-button--ghost">
                <FaFacebook aria-hidden="true" /> See the posts on Facebook
              </a>
            </div>
            <div className="interactive-card wb-glass p-6 sm:p-8">
              <h2 className="type-h3 mb-2">What comes next</h2>
              <p className="opacity-90 mb-5">
                We are planning a 5-day robotics and AI bootcamp for 2027, and we can bring a programme like this
                one to your school or hub.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/programs/robotics-ai-bootcamp" className="custom-button--ghost">
                  See the plan
                </Link>
                <Link to="/support#partner" className="custom-button--ghost">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
          <p className="max-w-7xl mx-auto type-caption mt-6">
            LEGO® and SPIKE™ are trademarks of the LEGO Group, which does not sponsor, authorise or endorse this
            site.
          </p>
        </section>
      </FadeContent>

      <Footer />
    </div>
  </>
);

export default SpikePrimeBootcamp;
