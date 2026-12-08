/**
 * SINGLE SOURCE OF TRUTH for SEO / AI-search metadata.
 *
 * Consumed by:
 *   - scripts/prerender.js       → writes per-route static HTML (head + crawlable body)
 *   - scripts/generate-sitemap.js → sitemap.xml + robots.txt
 *   - scripts/generate-site-seo.js → src/data/site-seo.json, which the running app reads so the tags it sets
 *     after loading are the same ones the static HTML carries (Google indexes the page as it runs)
 *
 * The home page is "/". "/home" is only an old address that redirects to it (public/_redirects).
 *
 * TO ADD A PAGE: add a route object below and add the <Route> in src/App.tsx.
 * Metadata, JSON-LD, breadcrumbs, sitemap entry and the crawlable fallback
 * content are then generated automatically — no per-page configuration.
 *
 * ── ACCURACY RULE ───────────────────────────────────────────────────────────
 * Everything here may be quoted verbatim by AI assistants (ChatGPT, Gemini,
 * Perplexity, Copilot). Only put verifiable facts in this file. Figures that
 * are unconfirmed live in UNVERIFIED below and are deliberately kept OUT of
 * structured data until confirmed.
 */

const ORG = {
  name: 'Plastal-Bot Builders',
  legalName: 'Plastal-Bot Builders',
  tagline: 'Robotics and STEM education for young innovators in Zambia',
  description:
    'Plastal-Bot Builders is a youth robotics and STEM education organisation based in Lusaka, Zambia. ' +
    'It runs hands-on robotics workshops, bootcamps and community outreach programmes, builds open student ' +
    'engineering projects, and represents Zambia at international robotics competitions.',
  email: 'plastalbotbuilders@gmail.com',
  telephone: '+260 975 608103',
  city: 'Lusaka',
  country: 'ZM',
  countryName: 'Zambia',
  logo: '/resources/Logo/fred.svg',
  sameAs: [
    'https://www.linkedin.com/company/plastal-bot-builders/',
    'https://www.facebook.com/plastalbotbuiders',
    'https://medium.com/@plastalbotbuilders',
    'https://www.instagram.com/plastal_bot_builders/',
  ],
};

/**
 * Facts confirmed from the project's own media/certificates. Safe to publish.
 */
const VERIFIED_FACTS = {
  competition2026: {
    nationalResult: 'Winner, AI for Good National Edition (Zambia), April 2026',
    internationalResult:
      'Finalist Team, AI for Good Robotics Competition, AI for Good Global Summit, Geneva, Switzerland, July 2026',
    countryRepresented: 'Zambia',
  },
  // The bootcamp's facts are from the certificate handed out on its last day and from our Facebook posts of May to
  // July 2025. "Run with the CBU Robotics Club" stood here until 30 Nov 2026; neither record shows it, so it is out
  // until confirmed.
  programmes: [
    'LEGO SPIKE Prime Robotics Bootcamp — a free six-week bootcamp for ages 10 to 16, run from 31 May to 12 July 2025 at the American Corner, Copperbelt University, Kitwe',
    'Introduction to Robotics and Programming Workshop — a three-day entry-level workshop in May 2024 covering electronics, Tinkercad simulation and Arduino programming',
  ],
  programmesPlanned: [
    '5-Day Robotics & AI Bootcamp — planned for 2027; dates and venue not set',
  ],
  projects: [
    'RoboCore — a robot kit and coding app for young makers, designed and built in Zambia (RoboCore V2 is a prototype)',
    'Gypul — a low-cost self-balancing education robot using an IMU for stabilisation and an ESP32 for control',
    'Environmental Monitoring Rover — an Arduino-based rover that logs air and water quality data',
  ],
  partners: [
    'Technicbots (FIRST Tech Challenge Team 8565)',
    'Sounder Bots (FIRST Tech Challenge Team 23270)',
    'The Spartabots (FIRST Robotics Competition Team 2976)',
  ],
  supporters: [
    'MTN Zambia',
    'Zamtel',
    'KoBold Metals',
    'Zanaco',
    'E-Mark',
    'EO Robotics Lab',
    'Government of Zambia',
  ],
};

/**
 * ⚠️  NOT published in structured data — needs confirmation from the team.
 * Students reached: the team confirmed 600+ (Nov 2026) and the site now says 600+ wherever it states its own
 * reach (the 8,000+ on the home and Technicbots pages is Technicbots' figure, not ours). Other reach counts were
 * removed (Nov 2026); what remains is the bootcamp's 50+ participants and future goals (RoboCore's 5,000, the
 * sponsorship projections), which are labelled as such, and no founding date appears anywhere. Publishing a figure that
 * later proves wrong is worse than publishing none, because AI assistants
 * repeat it confidently. Fill these in and set `publish: true` to include them.
 */
const UNVERIFIED = {
  publish: false,
  foundingDate: null,          // e.g. '2022'
  studentsReached: null,       // confirmed 600+ (Nov 2026); left null until publish is turned on
  workshopsDelivered: null,
  schoolsReached: null,
};

/** Shared image used when a route doesn't specify its own. */
const DEFAULT_IMAGE = '/resources/social/og-default.jpg';

/** The RoboCore IDE's share card (og-robocore-ide.jpg), used by the IDE and download pages. */
const IDE_IMAGE_ALT =
  'Code your robot your way. The RoboCore IDE app icon beside a RoboCore IDE program made of blocks.';

/**
 * Routes. `body` drives the crawlable fallback content that non-JavaScript
 * clients (most AI crawlers) receive; `schema` adds page-specific JSON-LD.
 */
const ROUTES = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Plastal-Bot Builders — Robotics & STEM Education in Zambia',
    description:
      'Plastal-Bot Builders is a Lusaka-based youth robotics organisation running hands-on STEM workshops and bootcamps, building student engineering projects, and representing Zambia at international robotics competitions.',
    image: DEFAULT_IMAGE,
    breadcrumb: [],
    body: {
      h1: 'Plastal-Bot Builders — empowering young innovators through robotics',
      summary:
        'Plastal-Bot Builders is a youth robotics and STEM education organisation based in Lusaka, Zambia. We teach robotics, programming and digital innovation through hands-on workshops and bootcamps, support students in building real engineering projects, and represent Zambia at international robotics competitions.',
      sections: [
        {
          h2: 'What we do',
          p: 'We run practical robotics and programming programmes for young people, from first-time learners to competition teams. Our work spans workshops in schools and communities, multi-week bootcamps, student-built engineering projects, and international competition participation.',
        },
        {
          h2: 'Our biggest milestone',
          p: 'After winning the AI for Good National Edition in Zambia in April 2026, our team represented Zambia at the AI for Good Robotics Competition at the AI for Good Global Summit in Geneva, Switzerland in July 2026, where they were recognised as a Finalist Team.',
        },
        {
          h2: 'Our programmes',
          list: VERIFIED_FACTS.programmes,
        },
        {
          h2: 'Our projects',
          list: VERIFIED_FACTS.projects,
        },
      ],
    },
    schema: ['WebSite', 'Organization'],
  },

  {
    path: '/about',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'About Plastal-Bot Builders — Our Mission and Team',
    description:
      'Learn who Plastal-Bot Builders are: a Zambian youth robotics and STEM education organisation, our mission to empower young innovators, and the team behind our programmes.',
    breadcrumb: [{ name: 'About', path: '/about' }],
    body: {
      h1: 'About Plastal-Bot Builders',
      summary:
        'Plastal-Bot Builders is a robotics and STEM education organisation based in Lusaka, Zambia. Our mission is to empower young people to become innovators and problem-solvers by giving them practical skills in robotics, programming and engineering.',
      sections: [
        {
          h2: 'Our mission',
          p: 'To empower young people to become innovators and change-makers by equipping them with the skills and knowledge to create sustainable solutions through technology, robotics and environmental advocacy.',
        },
        {
          h2: 'Where we work',
          p: `Plastal-Bot Builders is based in ${ORG.city}, ${ORG.countryName}, and delivers programmes in schools and communities across the country.`,
        },
      ],
    },
    schema: ['Organization'],
  },

  {
    path: '/journey-to-geneva',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'The Road to Geneva — Representing Zambia at the AI for Good Robotics Competition',
    description:
      'The full story of how Plastal-Bot Builders went from a hand-made practice field in Lusaka to winning the AI for Good National Edition and competing as a Finalist Team in Geneva, Switzerland.',
    image: '/resources/social/og-journey.jpg',
    breadcrumb: [
      { name: 'News & Achievements', path: '/news' },
      { name: 'The Road to Geneva', path: '/journey-to-geneva' },
    ],
    body: {
      h1: 'The Road to Geneva',
      summary:
        'In 2026 Plastal-Bot Builders won the AI for Good National Edition in Zambia and went on to represent the country at the AI for Good Robotics Competition in Geneva, Switzerland, where the team was recognised as a Finalist Team. This is the full story, from the first robot built on a hand-made practice field to the world stage.',
      sections: [
        {
          h2: 'Building for the national competition (March 2026)',
          p: 'The team designed, built and programmed their robot over several weeks, marking out a competition field by hand so they could practise the missions repeatedly in their own workshop.',
        },
        {
          h2: 'Winning the national competition (April 2026)',
          p: 'Plastal-Bot Builders won the AI for Good National Edition in Zambia, earning the right to represent the country at the international competition in Geneva.',
        },
        {
          h2: 'Preparing for Switzerland (May–June 2026)',
          p: 'With additional robotics kits donated by the international FIRST community, the team built and tested several competing prototypes, refining drivetrains, attachments and sensor behaviour.',
        },
        {
          h2: 'Partners who made the journey possible',
          list: VERIFIED_FACTS.supporters,
        },
        {
          h2: 'The international robotics community',
          p: 'Mr. Chandra Polisetty purchased and donated two complete LEGO robotics kits and two expansion kits, which allowed the team to build and test multiple prototypes in parallel. Technicbots provided ongoing technical mentorship throughout development.',
          list: VERIFIED_FACTS.partners,
        },
        {
          h2: 'Geneva — the world stage (July 2026)',
          p: 'At the AI for Good Global Summit in Geneva, Switzerland, the team competed against teams from around the world, demonstrated their robot to delegates, and was recognised as a Finalist Team at the AI for Good Robotics Competition.',
        },
      ],
    },
    schema: ['Article', 'Event', 'Video'],
    article: {
      headline: 'Plastal-Bot Builders represents Zambia at the AI for Good Robotics Competition in Geneva',
      datePublished: '2026-07-20',
      section: 'Robotics competition',
    },
    event: {
      name: 'AI for Good Robotics Competition — AI for Good Global Summit',
      startDate: '2026-07-08',
      location: { name: 'AI for Good Global Summit', city: 'Geneva', country: 'CH' },
      description:
        'International robotics competition at the AI for Good Global Summit, where Plastal-Bot Builders represented Zambia and was recognised as a Finalist Team.',
    },
    video: {
      name: 'Competition highlights — AI for Good Robotics Competition, Geneva',
      description: 'Highlights of Plastal-Bot Builders competing in Geneva, Switzerland.',
      contentUrl: '/resources/Geneva2026/web/geneva-highlight.mp4',
      thumbnailUrl: '/resources/Geneva2026/web/geneva-highlight-poster.jpg',
      uploadDate: '2026-07-20',
    },
    faq: [
      {
        q: 'What competition did Plastal-Bot Builders compete in?',
        a: 'Plastal-Bot Builders won the AI for Good National Edition in Zambia in April 2026 and went on to compete in the AI for Good Robotics Competition at the AI for Good Global Summit in Geneva, Switzerland, in July 2026, where the team was recognised as a Finalist Team.',
      },
      {
        q: 'Which country did Plastal-Bot Builders represent?',
        a: 'Plastal-Bot Builders represented Zambia at the international competition in Geneva, Switzerland.',
      },
      {
        q: 'Who supported the team’s journey to Switzerland?',
        a: 'Zambian organisations including MTN Zambia, Zamtel, KoBold Metals, Zanaco, E-Mark, EO Robotics Lab and the Government of Zambia supported the team, alongside international robotics partners including Mr. Chandra Polisetty, Technicbots (FTC 8565), Sounder Bots (FTC 23270) and The Spartabots (FRC 2976).',
      },
    ],
  },

  {
    path: '/news',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'News & Achievements — Plastal-Bot Builders',
    description:
      'Milestones from Plastal-Bot Builders: international robotics competitions, workshops, partnerships, awards and community outreach across Zambia and beyond.',
    breadcrumb: [{ name: 'News & Achievements', path: '/news' }],
    body: {
      h1: 'News & Achievements',
      summary:
        'A record of Plastal-Bot Builders milestones — competitions, workshops, partnerships and community outreach. The most recent milestone is representing Zambia at the AI for Good Robotics Competition in Geneva, Switzerland, in July 2026.',
      sections: [
        {
          h2: 'Recent milestones',
          list: [
            'RoboCore’s first public showing, at the ICTAZ Tech Fair in Lusaka — November 2026',
            'Finalist Team, AI for Good Robotics Competition, Geneva, Switzerland — July 2026',
            'Winner, AI for Good National Edition, Zambia — April 2026',
            'Hosted by Zambia’s Presidential Delivery Unit, where the team demonstrated their robot to government officials — July 2026',
            'Spike Prime Robotics Bootcamp completed with the CBU Robotics Club',
          ],
        },
      ],
    },
    schema: ['CollectionPage'],
  },

  {
    path: '/news/ictaz-tech-fair-2026',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'RoboCore at the ICTAZ Tech Fair 2026 — Plastal-Bot Builders',
    description:
      'On 13 November 2026 Plastal-Bot Builders brought RoboCore, its classroom robotics platform, to the ICTAZ Tech Fair in Lusaka, Zambia: its first public showing. Photos and the story.',
    image: '/resources/social/og-ictaz.jpg',
    imageAlt:
      'Fredrick Mwepu and Fred Mukuna of Plastal-Bot Builders show RoboCore to two visitors at the ICTAZ Tech Fair in Lusaka.',
    breadcrumb: [
      { name: 'News & Achievements', path: '/news' },
      { name: 'RoboCore at the ICTAZ Tech Fair', path: '/news/ictaz-tech-fair-2026' },
    ],
    body: {
      h1: 'RoboCore meets the public at the ICTAZ Tech Fair',
      summary:
        'On 13 November 2026 Plastal-Bot Builders brought RoboCore, its classroom robotics platform, to the ICTAZ Tech Fair in Lusaka, Zambia. It was the first time the public could get their hands on it.',
      sections: [
        {
          h2: 'Hands on the board',
          p: 'Visitors picked up the RoboCore controller board and played Ring Run, a game where you tilt the board to fly a plane through rings on screen. People stopped by to see the robot’s parts up close, ask how it works and give honest feedback on the board and the robot’s frame, among them a student from FIRST Global Zambia.',
        },
        {
          h2: 'Watch: RoboCore at our stand',
          p: 'ICTAZ (the ICT Association of Zambia) filmed Fredrick Mwepu at the stand, explaining RoboCore, the controller board at its heart, and how far the work has come: https://www.youtube.com/watch?v=9J71Q-bwPAo',
        },
        {
          h2: 'What comes next',
          p: 'RoboCore goes into its first school pilots next. Schools and innovation hubs can register their interest at plastalbotbuilders.com/robocore/pilot. Photos: Avant Media ZM.',
        },
      ],
    },
    schema: ['Article', 'Event'],
    article: {
      headline: 'RoboCore meets the public at the ICTAZ Tech Fair in Lusaka',
      datePublished: '2026-11-25',
      section: 'Events',
    },
    event: {
      name: 'ICTAZ Tech Fair 2026',
      startDate: '2026-11-13',
      location: { name: 'ICTAZ Tech Fair', city: 'Lusaka', country: 'ZM' },
      description:
        'Technology fair in Lusaka where Plastal-Bot Builders showed RoboCore, its classroom robotics platform, to the public for the first time.',
    },
  },

  {
    path: '/programs',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Robotics Programmes: What We Have Run and What Is Planned — Plastal-Bot Builders',
    description:
      'The robotics programmes Plastal-Bot Builders has run in Zambia, each with its own record, including the six-week LEGO SPIKE Prime Robotics Bootcamp of 2025, and the programmes planned next.',
    image: '/resources/SpikePrime/web/challenge-testing-together.jpg',
    imageAlt: 'Four learners lean over a table to watch their LEGO SPIKE Prime robot between two laptops.',
    breadcrumb: [{ name: 'Programmes', path: '/programs' }],
    body: {
      h1: 'Our programmes',
      summary:
        'Plastal-Bot Builders runs hands-on robotics and programming programmes for young people in Zambia. This page lists the programmes that have been completed, each with its own record, separately from the ones that are only planned.',
      sections: [
        { h2: 'Programmes we have run', list: VERIFIED_FACTS.programmes },
        { h2: 'Planned', list: VERIFIED_FACTS.programmesPlanned },
      ],
    },
    schema: ['CollectionPage'],
    faq: [
      {
        q: 'What robotics programmes has Plastal-Bot Builders run?',
        a: 'Two programmes have their own record: the LEGO SPIKE Prime Robotics Bootcamp, a free six-week bootcamp for ages 10 to 16 run from 31 May to 12 July 2025 at the American Corner, Copperbelt University, in Kitwe; and the Introduction to Robotics and Programming Workshop, a three-day entry-level workshop held in May 2024. Plastal-Bot Builders has also run school workshops, including a SPIKE Prime workshop at Valley View Combined School on 28 March 2025.',
      },
      {
        q: 'What programmes are planned?',
        a: 'A 5-Day Robotics & AI Bootcamp is planned for 2027. Its dates and venue are not set yet. People can register their interest by WhatsApp or email.',
      },
      {
        q: 'Where are the programmes held?',
        a: 'Past programmes were held at the American Corner at the Copperbelt University in Kitwe and in schools.',
      },
    ],
  },

  {
    path: '/programs/spike-prime-bootcamp',
    priority: '0.8',
    changefreq: 'yearly',
    title: 'LEGO SPIKE Prime Robotics Bootcamp 2025: The Record — Plastal-Bot Builders',
    description:
      'The record of the free six-week LEGO SPIKE Prime Robotics Bootcamp for ages 10 to 16, run by Plastal-Bot Builders from 31 May to 12 July 2025 at the American Corner, Copperbelt University, Kitwe.',
    image: '/resources/SpikePrime/web/challenge-testing-together.jpg',
    imageAlt: 'Four learners lean over a table to watch their LEGO SPIKE Prime robot between two laptops.',
    breadcrumb: [
      { name: 'Programmes', path: '/programs' },
      { name: 'LEGO SPIKE Prime Robotics Bootcamp', path: '/programs/spike-prime-bootcamp' },
    ],
    body: {
      h1: 'LEGO SPIKE Prime Robotics Bootcamp',
      summary:
        'Plastal-Bot Builders ran a free six-week robotics bootcamp for learners aged 10 to 16 from 31 May to 12 July 2025 at the American Corner, Copperbelt University, in Kitwe, Zambia. Learners built and programmed LEGO Education SPIKE Prime robots, with an online lesson on Fridays and an in-person session on Saturdays.',
      sections: [
        {
          h2: 'How it was set up',
          p: 'Registration was free and closed on 25 May 2025. Online lessons ran on Fridays from 2 to 4 pm on Google Meet, and in-person sessions ran on Saturdays at the American Corner. The SPIKE Prime kits were bought with about US$2,000 raised in 2024 with the help of fundraising partners including Technicbots.',
        },
        {
          h2: 'Session by session',
          list: [
            'Meet the kit (Saturday 31 May): building the first robots and beginning to program them',
            'Making it move: driving straight and making turns',
            'How robots sense (online lesson on 13 June): the colour, distance and touch sensors',
            'Loops and logic (online lesson on 27 June): loops, conditions, sound and reacting to sensors',
            'Ready for the challenge: advanced movement and the last lessons before competition day',
          ],
        },
        {
          h2: 'The Scavenger Hunt Challenge',
          p: 'The bootcamp ended on 12 July 2025 with the Scavenger Hunt Challenge: teams built and programmed robots to follow lines, pick up objects and carry them back to the start for points. Three judges scored the runs (Kalubwa Darius Lungénda, Aliyon Tembo and Temwani Sungubele) and Eng. Yvonne Shumba of LauncHER Engineers Hub was guest speaker. Every learner received a certificate and two were recognised as the most outstanding participants.',
        },
        {
          h2: 'Who made it possible',
          p: 'The American Corner at the Copperbelt University, part of American Spaces Zambia, hosted every in-person session. Technicbots and other fundraising partners helped pay for the kits.',
        },
      ],
    },
    schema: ['Article', 'Event'],
    article: {
      headline: 'LEGO SPIKE Prime Robotics Bootcamp 2025: the record',
      datePublished: '2026-11-30',
      section: 'Programmes',
    },
    event: {
      name: 'LEGO SPIKE Prime Robotics Bootcamp',
      startDate: '2025-05-31',
      location: { name: 'American Corner, Copperbelt University', city: 'Kitwe', country: 'ZM' },
      description:
        'A free six-week robotics bootcamp for learners aged 10 to 16, run by Plastal-Bot Builders from 31 May to 12 July 2025 and ending with the Scavenger Hunt Challenge.',
    },
  },

  {
    path: '/programs/intro-robotics-workshop',
    priority: '0.6',
    changefreq: 'yearly',
    title: 'Introduction to Robotics and Programming Workshop (May 2024) — Plastal-Bot Builders',
    description:
      'The three-day Introduction to Robotics and Programming Workshop that Plastal-Bot Builders held in May 2024 at the American Corner, Copperbelt University: electronics, Tinkercad simulation and Arduino programming for beginners.',
    breadcrumb: [
      { name: 'Programmes', path: '/programs' },
      { name: 'Introduction to Robotics and Programming Workshop', path: '/programs/intro-robotics-workshop' },
    ],
    body: {
      h1: 'Introduction to Robotics and Programming Workshop',
      summary:
        'A three-day entry-level workshop held by Plastal-Bot Builders in May 2024 at the American Corner, Copperbelt University, in Kitwe, Zambia. Learners were introduced to electronics, circuit simulation in Tinkercad and Arduino programming.',
      sections: [],
    },
    schema: ['WebPage'],
  },

  {
    path: '/programs/robotics-ai-bootcamp',
    priority: '0.6',
    changefreq: 'monthly',
    title: '5-Day Robotics & AI Bootcamp (Planned for 2027) — Plastal-Bot Builders',
    description:
      'A hands-on week of robotics and AI that Plastal-Bot Builders is planning for 2027. Dates and venue are not set yet; register your interest by WhatsApp or email.',
    breadcrumb: [
      { name: 'Programmes', path: '/programs' },
      { name: '5-Day Robotics & AI Bootcamp', path: '/programs/robotics-ai-bootcamp' },
    ],
    body: {
      h1: '5-Day Robotics & AI Bootcamp (planned for 2027)',
      summary:
        'Plastal-Bot Builders is planning an intensive five-day robotics and AI bootcamp for 2027. It has not run yet: the dates and venue are still being set, and the programme may change. People can register their interest now by WhatsApp or email.',
      sections: [
        {
          h2: 'Planned topics',
          p: 'The plan covers robotics and electronics basics, CAD modelling, programming and an introduction to AI, computer vision and ROS 2, ending with group projects and a showcase.',
        },
      ],
    },
    schema: ['WebPage'],
  },

  {
    path: '/projects',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Student Robotics Projects — Plastal-Bot Builders',
    description:
      'Open, hands-on robotics projects built by Plastal-Bot Builders students, including the Gypul self-balancing robot and an Arduino-based environmental monitoring rover.',
    breadcrumb: [{ name: 'Projects', path: '/projects' }],
    body: {
      h1: 'Student robotics projects',
      summary:
        'Engineering projects designed and built by Plastal-Bot Builders students and mentors, built to be classroom-ready and open for others to learn from.',
      sections: [{ h2: 'Featured projects', list: VERIFIED_FACTS.projects }],
    },
    schema: ['CollectionPage'],
  },

  // Research & Development (src/pages/research.tsx). Figures from the RoboCoreAI repository's docs. The learned
  // controller has only run in simulation: keep saying so until it has run on the real robot.
  {
    path: '/research',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Research & Development — RoboCore AI | Plastal-Bot Builders',
    description:
      'How Plastal-Bot Builders designs, simulates and tests its robots in Zambia, and RoboCore AI: a robot on the RoboCore V2 controller that taught itself to balance, drive and turn in simulation.',
    image: '/resources/Research/web/rcai-anatomy.jpg',
    imageAlt: 'The RoboCore AI wheel-leg robot with its parts labelled: RoboCore V2 controller, hip servos, parallelogram legs, gearmotors and 80 mm wheels.',
    breadcrumb: [{ name: 'Research & Development', path: '/research' }],
    body: {
      h1: 'Research & Development',
      summary:
        'Plastal-Bot Builders designs its robots in CAD, turns them into physics simulations and tests them before building. The current research project, RoboCore AI, is a two-wheeled robot with jointed legs on the RoboCore V2 controller (ESP32-S3) that learned to balance, drive, turn and change its height through reinforcement learning in simulation.',
      sections: [
        {
          h2: 'RoboCore AI: a robot that taught itself to balance',
          list: [
            'Trained with reinforcement learning (PPO) in a MuJoCo simulation of its own CAD, motors, servos and sensors',
            '111 hours of practice simulated in 58 minutes on a laptop; the learned controller is a 52 kB file',
            'About 10,000 calculations per decision, 100 decisions a second: small enough for the ESP32-S3',
            'Tested on 20 randomised robots; follows speed commands 1.6 to 4 times more closely than a reference controller; hard pushes remain its weak spot',
            'Status: simulation. Testing on the physical robot comes next',
            'Open source under the MIT licence: github.com/Plastal-Bot-Builders/RoboCoreAI',
          ],
        },
        {
          h2: 'Our builds so far',
          list: [
            'Gypul (RoboCore V1), an open-source self-balancing robot',
            'Three competition robot generations for the AI for Good finals in Geneva, 2026',
            'RoboCore V2: controller board, robot kit and IDE (prototype)',
            'RoboCore AI: a learned controller for a wheel-leg robot on the V2 board',
          ],
        },
      ],
    },
  },

  // RoboCore's own section. Copy as on the RoboCore print pieces: "designed and built in Zambia", V2 is a prototype,
  // pilots come next. No dates, prices or sales until they are real.
  {
    path: '/robocore',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'RoboCore — the robot kit and coding app for young makers | Plastal-Bot Builders',
    description:
      'RoboCore is a robot you build yourself and a coding app to bring it to life: drag-and-drop blocks or Arduino C++, in the browser. Designed and built in Zambia by Plastal-Bot Builders.',
    image: '/resources/social/og-robocore.jpg',
    imageAlt:
      'Build a robot. Code it in your browser. The RoboCore robot, a navy frame with a yellow lift and gripper, beside a RoboCore IDE program made of blocks.',
    breadcrumb: [{ name: 'RoboCore', path: '/robocore' }],
    body: {
      h1: 'RoboCore — the robot kit and coding app for young makers',
      summary:
        'RoboCore is a robot you build yourself and a coding app to bring it to life. Start with drag-and-drop blocks, move on to real Arduino C++, and watch your code drive, sense and react. It is designed and built in Zambia by Plastal-Bot Builders.',
      sections: [
        {
          h2: 'Inside RoboCore V2',
          list: [
            'ESP32-S3 controller with Wi-Fi and Bluetooth',
            'Two drive motors with encoders',
            'Robot arm with a gripper on servo motors',
            'Ultrasonic distance sensor',
            '3-channel line sensor',
            'Motion sensor (6-axis IMU)',
            'RGB light, buzzer and a USER button',
            'USB-C and a rechargeable battery',
          ],
        },
        {
          h2: 'The controller board',
          p: 'Connect movement, lights, sound and sensors in one place. Program the controller over USB-C and combine its features into your own robotics projects.',
        },
        {
          h2: 'The RoboCore IDE',
          p: 'The RoboCore IDE runs in the browser. It has blocks made for the robot, such as “move forward for 10 cm” and “when an obstacle is closer than 20 cm”, and switches to Arduino C++ whenever the student is ready: the blocks show the code they write. Programs upload over USB-C, or run on a preview board without a robot. It has 74 blocks in 10 categories and 17 example projects, and Cog, a learning partner that explains errors and gives hints.',
        },
        {
          h2: 'Where RoboCore is now',
          p: 'RoboCore V2 is the newest prototype, after the first, the self-balancing robot Gypul. Pilots with schools and innovation hubs in Zambia come next. RoboCore is supported by Mukuba UniPod (UNDP) and the Copperbelt University.',
        },
      ],
    },
    faq: [
      {
        q: 'What is RoboCore?',
        a: 'RoboCore is a robot kit and coding app for young makers, designed and built in Zambia by Plastal-Bot Builders. Students build the robot, then code it with drag-and-drop blocks or Arduino C++.',
      },
      {
        q: 'Can I try RoboCore without a robot?',
        a: 'Yes. The coding app includes a simulated preview board for exploring programs without physical hardware. Open the browser app in Chrome or Edge on a computer.',
      },
      {
        q: 'Where is RoboCore made?',
        a: 'RoboCore is designed and built in Zambia by Plastal-Bot Builders. It is currently a prototype, with school and innovation-hub pilots planned next.',
      },
      {
        q: 'Can I buy RoboCore?',
        a: 'Not yet. RoboCore V2 is a prototype. Pilots with schools and innovation hubs in Zambia come next.',
      },
      {
        q: 'How do you program RoboCore?',
        a: 'Use the RoboCore IDE on macOS, Windows or Linux, or in Chrome or Edge on a computer. Start with blocks or write Arduino C++. The blocks show the C++ they create.',
      },
    ],
    schema: ['CreativeWork'],
  },

  {
    path: '/robocore/ide',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'The RoboCore IDE: blocks, Arduino C++ and Cog | RoboCore',
    description:
      'The RoboCore IDE: robot blocks or Arduino C++, Cog the learning partner, a preview board, and support for RoboCore V2, Arduino Uno and ESP32 boards.',
    image: '/resources/social/og-robocore-ide.jpg',
    imageAlt: IDE_IMAGE_ALT,
    breadcrumb: [
      { name: 'RoboCore', path: '/robocore' },
      { name: 'IDE', path: '/robocore/ide' },
    ],
    body: {
      h1: 'Code it your way',
      summary:
        'The RoboCore IDE lets you start with blocks made for the robot, move on to real Arduino C++, and get help from Cog, a learning partner that helps you find the answer yourself.',
      sections: [
        {
          h2: 'Blocks, then C++',
          p: '74 blocks in 10 categories, made for the robot. The blocks show the Arduino C++ they write, and the code editor offers suggestions, explanations and problems marked in the code.',
        },
        {
          h2: 'Cog, your learning partner',
          p: 'Cog explains errors and blocks first, then gives hints one at a time. It changes code only when you press Apply. Teachers choose the help style, and writing code for a learner needs the teacher’s PIN.',
        },
        {
          h2: 'Works with the boards you have',
          list: [
            'RoboCore V2 (ESP32-S3): every block, the RoboCore library and the preview board',
            'Arduino Uno R3 (ATmega328P): uploads through its own bootloader over USB',
            'ESP32 DevKit V1 and NodeMCU-32S (ESP32): upload over USB',
          ],
        },
      ],
    },
  },

  {
    path: '/robocore/hardware',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Explore the RoboCore robot and kit | RoboCore',
    description:
      'Explore what you can build with RoboCore: a programmable robot with a lift, gripper and sensors, plus a coding app for hands-on learning.',
    image: '/resources/social/og-robocore.jpg',
    breadcrumb: [
      { name: 'RoboCore', path: '/robocore' },
      { name: 'Hardware', path: '/robocore/hardware' },
    ],
    body: {
      h1: 'Meet your next robotics project',
      summary:
        'What is on the RoboCore V2 controller board, and the robot built around it. RoboCore is our newest prototype, so details may still change before the pilot kits.',
      sections: [
        {
          h2: 'The controller board',
          list: [
            'Write a program and see the robot respond.',
            'Drive, lift and grip with motors and servos.',
            'Explore distance, line following and motion sensing.',
            'Start with lights, sounds and buttons.',
          ],
        },
        { h2: 'The robot', p: '154 × 286 × 111 mm, with two driven wheels, four V-wheels, a lift with a gripper and a 3D-printed frame.' },
      ],
    },
  },

  {
    path: '/robocore/vision',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Our vision: young Zambians who build technology | RoboCore',
    description:
      'Why we are building RoboCore, what Plastal-Bot Builders has done so far, and what we hope to achieve: pilots in Zambian schools, kits assembled in Zambia, and 5,000 young people reached.',
    image: '/resources/social/og-robocore.jpg',
    breadcrumb: [
      { name: 'RoboCore', path: '/robocore' },
      { name: 'Vision', path: '/robocore/vision' },
    ],
    body: {
      h1: 'Young Zambians who build technology',
      summary:
        'When students build and program real machines, they learn science and engineering more deeply. When the tools are affordable and made for their classrooms, far more schools can offer that.',
      sections: [
        {
          h2: 'What we’ve done',
          list: [
            'Winners of the AI for Good National Edition (Zambia), April 2026, and finalists at the AI for Good Global Summit, Geneva, July 2026',
            'Our team has been part of initiatives that have reached more than 600 young people in Zambia',
            'Workshops and bootcamps in robotics, electronics and programming',
            'RoboCore V1 (Gypul) and the RoboCore V2 prototype: board, robot and IDE',
          ],
        },
        {
          h2: 'What we hope to achieve',
          list: [
            'Pilots with schools and innovation hubs in Zambia, measuring learners’ skills and attitudes',
            'Kits printed, assembled and packaged in Zambia, and in time the boards too',
            'Lessons and teacher training that fit the curriculum',
            '5,000 young people reached in the next three to five years',
          ],
        },
      ],
    },
  },

  {
    path: '/robocore/download',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Download the RoboCore IDE for Mac, Windows and Linux | RoboCore',
    description: 'Download the RoboCore IDE: blocks and Arduino C++ for the RoboCore robot, on Mac, Windows and Linux.',
    image: '/resources/social/og-robocore-ide.jpg',
    imageAlt: IDE_IMAGE_ALT,
    breadcrumb: [
      { name: 'RoboCore', path: '/robocore' },
      { name: 'Download', path: '/robocore/download' },
    ],
    body: {
      h1: 'Download the RoboCore IDE',
      summary:
        'The RoboCore IDE brings blocks and Arduino C++ for the RoboCore robot to your own computer. It is available for macOS, Windows and Linux, and in the browser.',
      sections: [
        {
          h2: 'Systems',
          list: [
            'macOS 12 Monterey or later: a .dmg for Apple silicon Macs and one for Intel Macs',
            'Windows 10 or 11, 64-bit (.exe installer)',
            '64-bit (x86-64) Linux with GTK 3, such as Fedora (.rpm) or Ubuntu 24.04 or newer (.tar.gz)',
          ],
        },
      ],
    },
  },

  {
    path: '/robocore/pilot',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Bring RoboCore to your school | RoboCore',
    description:
      'Ask about a RoboCore pilot for your school or innovation hub in Zambia, or about partnering with the team that builds it.',
    image: '/resources/social/og-robocore.jpg',
    breadcrumb: [
      { name: 'RoboCore', path: '/robocore' },
      { name: 'Pilot', path: '/robocore/pilot' },
    ],
    body: {
      h1: 'Bring RoboCore to your school',
      summary:
        'Schools, innovation hubs, partners and sponsors can write to the RoboCore team from this page. RoboCore is a prototype and pilots come next, so there are no dates or prices yet.',
      sections: [
        {
          h2: 'What to tell us',
          list: [
            'Your name and your school or organisation',
            'Your town or city',
            'About how many learners you have in mind',
          ],
        },
        {
          h2: 'What happens next',
          p: 'We reply, ask about your learners and what you would like to do with RoboCore, and tell you when pilot kits are ready and what a pilot would involve.',
        },
      ],
    },
  },

  {
    path: '/projects/gypul',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Gypul — Self-Balancing Education Robot | Plastal-Bot Builders',
    description:
      'Gypul is a low-cost self-balancing robot built by Plastal-Bot Builders for classrooms and makerspaces, using an IMU for stabilisation, an ESP32 for control and 3D-printed parts.',
    breadcrumb: [
      { name: 'Projects', path: '/projects' },
      { name: 'Gypul', path: '/projects/gypul' },
    ],
    body: {
      h1: 'Gypul — self-balancing education robot',
      summary:
        'Gypul is a low-cost self-balancing robot platform built for classrooms and makerspaces. It uses an IMU for stabilisation, an ESP32 microcontroller for control, and 3D-printed parts for easy assembly. Students use it to learn PID control, sensor fusion and embedded programming.',
      sections: [
        {
          h2: 'How it works',
          p: 'An inertial measurement unit reports the robot’s tilt angle, and a PID control loop running on the ESP32 drives the motors to keep the robot upright. The chassis is 3D printed so it can be reproduced cheaply.',
        },
      ],
    },
    schema: ['CreativeWork'],
  },



  {
    path: '/support',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Support Plastal-Bot Builders — Sponsor, Volunteer or Give Equipment',
    description:
      'Three ways to back robotics education in Zambia: sponsor or partner with Plastal-Bot Builders, volunteer or mentor, or give equipment. Reach the team by email or WhatsApp.',
    breadcrumb: [{ name: 'Support', path: '/support' }],
    body: {
      h1: 'Support Plastal-Bot Builders',
      summary:
        'Plastal-Bot Builders teaches robotics and coding to young people in Zambia. There are three practical ways to help: sponsor or partner with us, volunteer or mentor, or give equipment. Each starts with a message to the team.',
      sections: [
        {
          h2: 'Three ways to help',
          list: [
            'Sponsor or partner: companies, schools and organisations can back a workshop, host a session or support a competition team. There are no fixed packages.',
            'Volunteer or mentor: engineers, teachers, students and makers can help run a workshop, mentor a team or teach a skill.',
            'Give equipment: laptops, robotics kits, components and tools, working or repairable.',
          ],
        },
        {
          h2: 'Reach us',
          list: ['Email plastalbotbuilders@gmail.com', 'WhatsApp +260 975 608103', 'Lusaka, Zambia'],
        },
      ],
    },
    schema: ['WebPage'],
    faq: [
      {
        q: 'How can I support Plastal-Bot Builders?',
        a: 'You can sponsor or partner with us as a company, school or organisation, volunteer or mentor, or give equipment such as laptops, robotics kits and tools. Email plastalbotbuilders@gmail.com or message us on WhatsApp to start.',
      },
      {
        q: 'Can I donate money online?',
        a: 'Not yet. Plastal-Bot Builders is not set up to take money online. If you would like to fund something specific, such as a workshop or a competition team, talk to us about sponsoring it.',
      },
    ],
  },


  {
    path: '/membershipform',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Become a Member — Join Plastal-Bot Builders',
    description:
      'Apply to join Plastal-Bot Builders as a student or professional member and take part in robotics programmes, mentorship and community projects in Zambia.',
    breadcrumb: [{ name: 'Become a Member', path: '/membershipform' }],
    body: {
      h1: 'Become a member',
      summary:
        'Join Plastal-Bot Builders as a student or professional member. Members take part in robotics programmes, mentorship, and community projects.',
      sections: [],
    },
    schema: ['WebPage'],
    robots: 'index, follow',
  },

  {
    path: '/team/technicbots',
    priority: '0.5',
    changefreq: 'yearly',
    title: 'Technicbots FTC Team 8565 — International Partner | Plastal-Bot Builders',
    description:
      'How Technicbots, FIRST Tech Challenge Team 8565, partners with Plastal-Bot Builders to provide mentorship, equipment support and international competition pathways for Zambian students.',
    breadcrumb: [
      { name: 'About', path: '/about' },
      { name: 'Technicbots', path: '/team/technicbots' },
    ],
    body: {
      h1: 'Technicbots — FIRST Tech Challenge Team 8565',
      summary:
        'Technicbots is a FIRST Tech Challenge team that partners with Plastal-Bot Builders, sharing resources, mentorship and technical guidance to support robotics education in Zambia.',
      sections: [],
    },
    schema: ['WebPage'],
  },

  {
    path: '/privacy',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Privacy Policy — Plastal-Bot Builders',
    description:
      'How Plastal-Bot Builders collects, uses and protects personal information on its website, and the choices you have.',
    breadcrumb: [{ name: 'Privacy Policy', path: '/privacy' }],
    body: {
      h1: 'Privacy Policy',
      summary:
        'What personal information Plastal-Bot Builders collects through its website (membership applications, event registrations, the newsletter, messages and the chat assistant), why, who helps handle it, how long it is kept, and your rights under Zambia’s Data Protection Act No. 3 of 2021.',
      sections: [
        {
          h2: 'Your rights',
          p: 'You can ask Plastal-Bot Builders for a copy of the information it holds about you, and ask it to correct or delete that information, stop using it, or stop sending you emails. Email plastalbotbuilders@gmail.com.',
        },
      ],
    },
    schema: ['WebPage'],
  },

  {
    path: '/terms',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Terms of Use — Plastal-Bot Builders',
    description: 'The terms for using the Plastal-Bot Builders website, including the RoboCore pages and downloads.',
    breadcrumb: [{ name: 'Terms of Use', path: '/terms' }],
    body: {
      h1: 'Terms of Use',
      summary:
        'The terms for using the Plastal-Bot Builders website and the RoboCore pages: using the site, our content, RoboCore downloads, forms, the chat assistant, links to other sites, and the law that applies (Zambia).',
      sections: [],
    },
    schema: ['WebPage'],
  },
];

module.exports = { ORG, VERIFIED_FACTS, UNVERIFIED, ROUTES, DEFAULT_IMAGE };
