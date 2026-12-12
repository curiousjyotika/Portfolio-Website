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

export const PROFILE = {
  name: 'Jyotika Sawlani',
  role: 'Senior Business Analyst & Product Owner',
  certification: 'CSPO Certified · AI-Powered Delivery',
  location: 'Ahmedabad, India',
  email: 'sawlanijyotika@gmail.com',
  phone: '+91-7383644843',
  whatsappNumber: '917383644843',
  resumeUrl: '/assets/aistudio/Jyotika-Sawlani-SrBA_a9debc6c.pdf',
  tagline: 'Chasing the why and how.',
  bioParagraphs: [
    'I’m a CSPO-certified, AI-powered Senior Business Analyst with 5+ years of experience building SaaS products across insurance, healthcare, and finance. Starting out as a software developer and project manager gave me a handy superpower: I can map out stakeholder strategy at 10 AM and debug an MSSQL query or .rdl template by lunch.',
    'At HCIactive, I lead a 3-person analytics team and tinker with AI workflows—hooking Cursor AI up to internal MCPs and RAG so plain-English ideas turn into working SSRS reports 55% faster. Outside sprint boards, you’ll find me chasing my 12-books-a-year goal or aiming for triple-twenty on a dartboard.'
  ],
  metrics: [
    { value: '5+ yrs', label: 'Building SaaS Products' },
    { value: '200+', label: 'Custom Reports Shipped' },
    { value: '55%', label: 'Faster Report Turnaround' },
    { value: '12 / yr', label: 'Books Read (Plus 9.5 CGPA)' },
  ],
  credentials: [
    'Certified Scrum Product Owner (CSPO)',
    'Google Project Management (PMP Track)',
    'B.E. Computer Engineering · Govt. Engineering College, Gandhinagar',
  ],
  coreToolkit: [
    'Requirements & BRD / FRD Architecture',
    'Cursor AI + Internal MCPs & RAG',
    'MSSQL · SSRS · Power BI · Tableau',
    'Agile Backlog & Stakeholder Alignment',
  ],
  portrait: '/media/jyotika-portrait.svg',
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
    image: '/media/work-hci-srba.svg',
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
    image: '/media/work-hci-dev.svg',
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
    image: '/media/work-launch-engine.svg',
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
    image: '/media/proj-meceo.svg',
    imageAlt: 'Bold dark geometric MECE tree diagram representing Meceo root cause analysis buckets',
    tagline:
      'Transforming ambiguous problem statements and raw hypotheses into MECE root-cause frameworks.',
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
    image: '/media/proj-better.svg',
    imageAlt: 'Bold dark geometric mobile habit check-in and 7-day vitality chart illustration for Better',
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
    id: 'darts',
    title: 'Precision After Hours',
    caption: 'Quiet focus over a game of darts—where consistency beats force every single throw.',
    category: 'Darts',
    year: '2026',
    aspect: 'landscape',
    image: '/media/ooo-darts.svg',
    imageAlt: 'Minimalist dark geometric study of a dartboard with a subtle ember bullseye accent',
  },
  {
    id: 'reading',
    title: 'Twelve Books a Year',
    caption: 'An annual commitment to at least 12 books—equal parts behavioral psychology, systems thinking, and literary fiction.',
    category: 'Reading',
    year: '2026',
    aspect: 'portrait',
    image: '/media/ooo-reading.svg',
    imageAlt: 'Moody chiaroscuro illustration of stacked hardbound books under warm evening light',
  },
  {
    id: 'ahmedabad',
    title: 'Concrete & Shadow',
    caption: 'Weekend walks through Ahmedabad’s modernist brick and stepwell geometry when the afternoon light drops low.',
    category: 'Architecture',
    year: '2025',
    aspect: 'square',
    image: '/media/ooo-ahmedabad.svg',
    imageAlt: 'Minimalist dark architectural stepwell and modernist shadow lines',
  },
  {
    id: 'espresso',
    title: 'First Pour, Zero Noise',
    caption: 'Slow manual brew before opening a single Jira ticket or SQL window.',
    category: 'Ritual',
    year: '2026',
    aspect: 'portrait',
    image: '/media/ooo-espresso.svg',
    imageAlt: 'Dark editorial still life of matte black pour-over vessel and steam lines',
  },
  {
    id: 'monochrome',
    title: '35mm Night Studies',
    caption: 'Chasing stark monochrome silhouettes and sodium-vapor street reflections.',
    category: 'Photography',
    year: '2025',
    aspect: 'landscape',
    image: '/media/ooo-monochrome.svg',
    imageAlt: 'High-contrast 35mm monochrome street light study with warm ember reflection',
  },
  {
    id: 'journal',
    title: 'Analog Margins',
    caption: 'Rough product diagrams and reading notes sketched on dot-grid paper away from screens.',
    category: 'Notebooks',
    year: '2025',
    aspect: 'square',
    image: '/media/ooo-journal.svg',
    imageAlt: 'Minimalist dark notebook spread with geometric ink diagrams',
  },
  {
    id: 'chess',
    title: 'Endgame Patience',
    caption: 'Slow evening blitz matches—thinking three moves past the obvious exchange.',
    category: 'Strategy',
    year: '2026',
    aspect: 'square',
    image: '/media/ooo-chess.svg',
    imageAlt: 'Sculptural obsidian chess silhouette against a subtle warm horizon',
  },
  {
    id: 'vinyl',
    title: 'Late-Night Listening',
    caption: 'Ambient jazz and minimalist piano records spinning past midnight.',
    category: 'Sound',
    year: '2026',
    aspect: 'landscape',
    image: '/media/ooo-vinyl.svg',
    imageAlt: 'Dark minimalist vinyl record grooves and tonearm geometry',
  },
];
