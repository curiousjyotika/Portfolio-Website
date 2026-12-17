export type PageId = 'meet' | 'work' | 'projects' | 'ooo' | 'contact';

export interface WorkExperienceItem {
  id: string;
  index: string;
  company: string;
  sector: string;
  role: string;
  period: string;
  location: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  impactMetric: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  video?: string;
  tagline: string;
  description: string;
  outcomes: string[];
  stack: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  year: string;
  aspect: 'portrait' | 'landscape' | 'square';
  image: string;
  imageAlt: string;
}

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const PROFILE = {
  name: 'Jyotika Sawlani',
  role: 'Senior Business Analyst & Product Owner',
  certification: 'CSPO Certified · AI-Powered Delivery',
  location: 'Ahmedabad, India',
  email: 'sawlanijyotika@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jyotika-sawlani/',
  whatsappNumber: '917383644843',
  resumes: {
    businessAnalysis: {
      id: 'business_analysis' as const,
      label: 'Business Analyst Profile',
      meta: 'Senior Business Analyst · PDF',
      url: assetUrl('/assets/aistudio/Jyotika-Sawlani-SrBA_8d253924.pdf'),
      fileName: 'Jyotika-Sawlani-SrBA_8d253924.pdf',
      downloadName: 'Jyotika-Sawlani-Senior-BA.pdf',
    },
    product: {
      id: 'product' as const,
      label: 'Product Profile',
      meta: 'Product & APM · PDF',
      url: assetUrl('/assets/aistudio/Jyotika-Sawlani-APM_ee7a2975.pdf'),
      fileName: 'Jyotika-Sawlani-APM_ee7a2975.pdf',
      downloadName: 'Jyotika-Sawlani-Product-APM.pdf',
    },
  },
  tagline: 'Chasing the why and how.',
  bioParagraphs: [
    'Hi! I’m Jyotika. I enjoy understanding why things are built, how they work, what could make them better.',
    'I’m a CSPO-certified, AI-powered Senior Business Analyst with 5+ years of experience building SaaS products across insurance, healthcare, and finance. Starting out as a software developer and project manager gave me a handy superpower: I can map out stakeholder strategy at 10 AM and debug an MSSQL query or .rdl template by lunch.'
  ],
  metrics: [
    { value: '5+ yrs', label: 'Building SaaS Products' },
    { value: '200+', label: 'Custom Reports Shipped' },
    { value: '55%', label: 'Faster Report Turnaround' },
    { value: '12 / yr', label: 'Books Read' },
  ],
  credentials: [
    'Certified Scrum Product Owner (CSPO)',
    'Google Project Management (PMP Track)',
    'B.E. Computer Engineering · Govt. Engineering College, Gandhinagar (9.5 CGPA)',
  ],
  coreToolkit: [
    'Requirements & BRD / FRD Architecture',
    'Cursor AI + Internal MCPs & RAG',
    'MSSQL · SSRS · Power BI · Tableau',
    'Agile Backlog & Stakeholder Alignment',
  ],
  portrait: assetUrl('/media/jyotika-portrait.svg'),
  introVideo: assetUrl('/media/jyotika-intro.mp4'),
  introSubtitles: assetUrl('/media/jyotika-intro.vtt'),
};

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: 'hci-sr-ba',
    index: '01',
    company: 'HCIactive Pvt. Ltd.',
    sector: 'SaaS · Insurance & Healthcare',
    role: 'Senior Business Analyst',
    period: 'Aug 2023 – Present',
    location: 'Ahmedabad',
    image: assetUrl('/media/work-hci-srba.svg'),
    imageAlt: 'Minimalist dark architectural telemetry visualization representing analytics leadership at HCIactive',
    summary:
      'Leading the 3-person analytics department overseeing client and internal business intelligence while pioneering AI-assisted report generation across 25+ enterprise healthcare and insurance accounts.',
    highlights: [
      'Automated SSRS report generation by connecting Cursor AI to internal MCPs and RAG—turning plain-English business specs into production .rdl files with MSSQL and VB.NET logic.',
      'Delivered 200+ customized operational and executive reports across 25+ enterprise clients through tight alignment with engineering, QA, data, accounting, and ops.',
      'Interviewed, onboarded, and mentored Business Analysts on domain standards, documentation architecture, and agile backlog refinement.',
    ],
    impactMetric: '55% reduction in reporting turnaround time',
  },
  {
    id: 'hci-dev',
    index: '02',
    company: 'HCIactive Pvt. Ltd.',
    sector: 'SaaS · Insurance, Healthcare & Finance',
    role: 'Software Developer & Acting Product Owner',
    period: 'May 2022 – Aug 2023',
    location: 'Ahmedabad',
    image: assetUrl('/media/work-hci-dev.svg'),
    imageAlt: 'Monochrome geometric interface structure representing ADA accessibility and Agent Portal ownership',
    summary:
      'Bridged engineering execution and product ownership at the intersection of insurance, healthcare, and finance—driving platform accessibility and owning core portal business rules.',
    highlights: [
      'Spearheaded an ADA accessibility compliance initiative, coordinating a 4-member engineering team to elevate usability across multiple HCI web applications.',
      'Owned HCI’s Agent Portal application with full Product Owner responsibilities—validating product rules, refining requirements, and guiding delivery.',
      'Earned promotion to Senior Business Analyst based on techno-functional rigor and analytical problem-solving.',
    ],
    impactMetric: '4-developer accessibility squad led end-to-end',
  },
  {
    id: 'launch-engine',
    index: '03',
    company: 'The Launch Engine Pvt. Ltd.',
    sector: 'Web & Mobile Development Services',
    role: 'Associate Project Manager',
    period: 'Nov 2020 – Apr 2022',
    location: 'India',
    image: assetUrl('/media/work-launch-engine.svg'),
    imageAlt: 'Dark editorial sprint grid artwork symbolizing concurrent web and mobile delivery',
    summary:
      'Orchestrated concurrent multi-platform client deliveries, establishing structured Agile rituals and crisp functional specifications from discovery through launch.',
    highlights: [
      'Coordinated simultaneous delivery of 5 WordPress web and mobile builds as primary client point of contact across timelines, scope, and sprint commitments.',
      'Authored functional and technical documentation pairing stakeholder intent with engineering feasibility research.',
      'Introduced daily SCRUMs, sprint velocity tracking, and proactive blocker resolution to unify engineering and client expectations.',
    ],
    impactMetric: '5 concurrent web & mobile products shipped',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meceo-rca-copilot',
    index: '01',
    title: 'Meceo — AI Copilot for Root Cause Analysis',
    category: 'Decision Intelligence · Google GenAI SDK',
    year: '2026',
    image: assetUrl('/media/proj-meceo.svg'),
    imageAlt: 'Bold dark geometric MECE tree diagram representing Meceo root cause analysis buckets',
    video: assetUrl('/assets/aistudio/meceo-walkthrough_09f35233.mp4'),
    tagline:
      'From ambiguous problem statements to an AI powered structured MECE analysis.',
    description:
      'Unstructured brainstorming often leads teams to overlapping hypotheses, blind spots, and misdiagnosed root causes. Meceo is an AI-powered analytical workspace built to bring consulting-grade rigor to Root Cause Analysis (RCA)—guiding product, engineering, and operations teams from problem framing to a stress-tested MECE breakdown, and letting them re-slice the investigation across multiple analytical dimensions in seconds.',
    outcomes: [
      'Problem Framing & Strategy Critique: Evaluates initial problem statements for missing metrics, segments, or timeframes and surfaces targeted AI strategy notes to sharpen diagnostic scope.',
      'Hybrid Human-in-the-Loop Structuring: Supports human-driven capture (add, edit, lock, and track uncategorized causes) alongside one-click AI ideation and MECE bucket generation.',
      'Multi-Dimension Reframing & Exhaustiveness Audit: Re-groups the exact same root causes through alternative segmentation lenses on demand and surfaces Coverage Gaps, Blind Spots, and Actionable Next Steps.',
      'Executive-Ready Export & Deterministic AI: Built on @google/genai (gemini-3-flash-preview) with strict JSON responseSchema contracts, split-pane React 19 UX, and one-click JPEG export via html-to-image.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Framer Motion',
      'Google GenAI SDK',
      'html-to-image',
    ],
  },
  {
    id: 'better-ai-habit-coach',
    index: '02',
    title: 'Better — Adaptive AI Habit Coach',
    category: 'Behavioral AI · Mobile-First Coaching',
    year: '2026',
    image: assetUrl('/media/proj-better.svg'),
    imageAlt: 'Bold dark geometric mobile habit check-in and 7-day vitality chart illustration for Better',
    video: assetUrl('/assets/aistudio/better_demo_dc639fa3.mp4'),
    tagline:
      'Adapting daily goals to real-time mood and energy levels—momentum without burnout.',
    description:
      'Traditional habit trackers treat every day the same, ignoring fluctuations in mental and physical bandwidth. Better is a mobile-first, AI-powered habit coaching web app built around a closed-loop workflow (Check-In → AI Calibration → One-Click Execution → Historical Reflection)—encouraging full-intensity execution on high-energy days and reframing goals into manageable micro-habits on low-energy days.',
    outcomes: [
      '4-Step Interactive Onboarding: Captures user context, custom AI advisor persona naming, focus areas, quantified goal parameters (action, intensity, cadence, 1–10 energy load rating), and motivational tones.',
      'Daily State Calibration: Frictionless 2-step check-in logging daily mood and a 5-tier energy level to establish real-time context before coaching begins.',
      'Context-Aware AI Coaching & Structured Action Sync: Powered by Google Gemini API (@google/genai) synthesizing profile, goals, tone, and energy to embed structured task payloads synced to the checklist in one tap.',
      'Execution Tracker & 7-Day Vitality Analytics: Tactile animated checklist with live efficiency bar paired with dual-series area and bar charts comparing mood, energy capacity, and velocity.',
    ],
    stack: [
      'Google GenAI SDK',
      'Mobile-First UX',
      'Structured Payloads',
      'Habit Analytics',
      'React',
      'TypeScript',
    ],
  },
];

export const OOO_GALLERY: GalleryItem[] = [
  {
    id: 'reading',
    title: 'Twelve Books a Year',
    caption:
      'Reading with a steady goal of at least 12 books per year—mixing behavioral psychology, systems thinking, and sharp fiction.',
    category: 'Reading',
    year: '12 / Year',
    aspect: 'landscape',
    image: assetUrl('/media/ooo-reading.svg'),
    imageAlt: 'Bold solid-shape stack of hardbound books under a warm ember circle',
  },
  {
    id: 'darts',
    title: 'Playing Darts',
    caption:
      'Unwinding over a game of darts—equal parts hand-eye focus, friendly competition, and chasing that clean triple-twenty.',
    category: 'Darts',
    year: 'After Hours',
    aspect: 'square',
    image: assetUrl('/media/ooo-darts.svg'),
    imageAlt: 'Minimalist bold target rings and dart silhouette',
  },
  {
    id: 'cats',
    title: 'Always Looking for Cats',
    caption:
      'Wherever I go—neighborhood walks, cafés, or airports—I am guaranteed to pause and try to befriend every cat in sight.',
    category: 'Cat Spotting',
    year: 'Always',
    aspect: 'square',
    image: assetUrl('/media/ooo-cats.svg'),
    imageAlt: 'Playful geometric cat silhouette with bold solid shapes',
  },
  {
    id: 'music',
    title: 'Guitar & Piano',
    caption:
      'Messing around with a little bit of guitar and piano—not particularly good at either, honestly, but I genuinely enjoy trying.',
    category: 'Music',
    year: 'Work in Progress',
    aspect: 'square',
    image: assetUrl('/media/ooo-music.svg'),
    imageAlt: 'Bold geometric acoustic guitar and piano keys illustration',
  },
  {
    id: 'binge-watching',
    title: 'Binge Watching',
    caption:
      'Zero guilt about disappearing into a great thriller, sitcom, or documentary series for an entire Sunday afternoon.',
    category: 'Screen Time',
    year: 'Weekends',
    aspect: 'landscape',
    image: assetUrl('/media/ooo-binge.svg'),
    imageAlt: 'Dark cinema screen and play button shapes representing weekend binge watching',
  },
  {
    id: 'coffee',
    title: 'Trying Different Coffee',
    caption:
      'Always curious about new roasts, pour-overs, cold brews, and local café experiments—no two mornings need to taste the same.',
    category: 'Coffee',
    year: 'Daily Ritual',
    aspect: 'portrait',
    image: assetUrl('/media/ooo-espresso.svg'),
    imageAlt: 'Dark geometric pour-over carafe and steam circles',
  },
  {
    id: 'travelling',
    title: 'Indonesia, Thailand, Sri Lanka & Vietnam',
    caption:
      'Collecting stamps, street food, and coastal sunsets across Southeast and South Asia—so far: Indonesia, Thailand, Sri Lanka, and Vietnam.',
    category: 'Travelling',
    year: '4 Countries',
    aspect: 'landscape',
    image: assetUrl('/media/ooo-travel.svg'),
    imageAlt: 'Tropical horizon and four destination marker circles for Indonesia, Thailand, Sri Lanka, and Vietnam',
  },
];
