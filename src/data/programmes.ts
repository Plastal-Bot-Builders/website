/**
 * Every programme Plastal-Bot Builders has run or plans to run. The Programmes page (/programs) is drawn from this
 * list: add a programme here once and it gets its card, its place in the right group ("Completed" or "Planned")
 * and its link. Each programme's own page lives in src/pages/programmes/ and is routed in src/App.tsx.
 *
 * ACCURACY RULE (the same one as scripts/seo/site-manifest.js): only what our own records show. For the SPIKE
 * Prime Bootcamp the records are the certificate handed out on the last day and the posts on our Facebook page at
 * the time (May to July 2025). No learner counts, partners or activities that those records do not show: the
 * earlier text on this site said "50+ learners", "with the CBU Robotics Club" and "CAD and 3D printing", none of
 * which the certificate or the posts confirm, so they are left out until Fred confirms them.
 */

export type ProgrammeStatus = 'completed' | 'planned';

export type Programme = {
  /** The page is /programs/<slug> */
  slug: string;
  status: ProgrammeStatus;
  title: string;
  /** Dates as a reader would say them */
  when: string;
  where: string;
  who?: string;
  summary: string;
  /** Completed programmes show a photograph; planned ones an illustration, because nothing has happened yet. */
  photo?: { src: string; alt: string };
  illustration?: { src: string; alt: string };
  /** Words on the card's link */
  linkLabel: string;
};

export const PROGRAMMES: Programme[] = [
  {
    slug: 'spike-prime-bootcamp',
    status: 'completed',
    title: 'LEGO SPIKE Prime Robotics Bootcamp',
    when: '31 May – 12 July 2025',
    where: 'American Corner, Copperbelt University, Kitwe',
    who: 'Ages 10 to 16 · free',
    summary:
      'Six weeks of building and coding LEGO SPIKE Prime robots: online lessons on Fridays, hands-on Saturdays, and a robot challenge to finish.',
    photo: {
      src: 'resources/SpikePrime/web/challenge-testing-together.jpg',
      alt: 'Four learners lean over a table to watch their LEGO SPIKE Prime robot between two laptops',
    },
    linkLabel: 'Read the full record',
  },
  {
    slug: 'intro-robotics-workshop',
    status: 'completed',
    title: 'Introduction to Robotics and Programming Workshop',
    when: 'May 2024 · three days',
    where: 'American Corner, Copperbelt University, Kitwe',
    summary:
      'A first step into robotics for beginners: electronics, circuit simulation in Tinkercad and Arduino programming.',
    photo: {
      src: 'resources/IntroRoboticsWorkshop/IMG_4428.jpg',
      alt: 'Learners building robots at the Introduction to Robotics and Programming Workshop',
    },
    linkLabel: 'See the workshop',
  },
  {
    slug: 'robotics-ai-bootcamp',
    status: 'planned',
    title: '5-Day Robotics & AI Bootcamp',
    when: 'Planned for 2027',
    where: 'Dates and venue not set yet',
    summary:
      'An intensive, hands-on week of robotics and AI with tools like Tinkercad, Fusion 360 and ROS 2. You can register your interest now.',
    illustration: {
      src: 'resources/Illustrations/Robotarmbro.svg',
      alt: 'Illustration of an orange industrial robot arm reaching out its hand',
    },
    linkLabel: 'See the plan',
  },
];

/**
 * Sessions we have run that do not have their own page yet. Taken from our Facebook posts; each one is a candidate
 * for a full record like the bootcamp's.
 */
export const OTHER_SESSIONS: Array<{ when: string; title: string; note: string }> = [
  {
    when: '28 March 2025',
    title: 'SPIKE Prime workshop at Valley View Combined School',
    note: 'Secondary school students worked in teams on block-based programming and the ultrasonic, touch and colour sensors.',
  },
  {
    when: '2024',
    title: 'Introduction to Robotics and Programming at Konkola Trust Secondary School',
    note: 'A school visit to run our introductory robotics and programming workshop.',
  },
  {
    when: 'Our first workshop',
    title: 'Scratch programming workshop at the American Corner, Copperbelt University',
    note: 'For many of the children it was their first time coding. They finished by presenting projects of their own.',
  },
];

export const programmePath = (slug: string) => `/programs/${slug}`;
