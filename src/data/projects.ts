import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'findback-ai-enterprise',
    name: 'FindBack AI Enterprise',
    summary: 'AI-powered lost-and-found platform with visual matching and structured handover.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'AI & ML', 'Mobile / PWA'],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Capacitor',
      'Gemini Vision',
      'Supabase',
      'PostgreSQL',
    ],
    features: [
      'AI-powered image matching',
      'Lost-and-found management',
      'Admin dashboard',
      'Real-time updates',
      'Secure handover workflow',
    ],
    // TODO: confirm per-project GitHub repository URL and live demo URL with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An AI-powered lost-and-found platform combining responsive web and mobile delivery with vision-assisted item matching, live status updates, administrative moderation, and a structured return workflow.',
      problem:
        'Coordinating lost and found items across shared spaces is error-prone when records live in disconnected logs without visual matching or clear verification steps at handover.',
      approach:
        'Built a React, Vite, and Tailwind CSS application wrapped with Capacitor for mobile access, integrating Gemini Vision for image matching and Supabase backed by PostgreSQL for real-time updates, admin oversight, and secure handover tracking.',
      architectureFlow: [
        {
          label: 'Web & Mobile Client',
          detail:
            'React, Vite, Tailwind CSS, and Capacitor power both browser and mobile-packaged workflows.',
        },
        {
          label: 'AI Image Matching',
          detail:
            'Gemini Vision assists in comparing item photos to help surface potential lost-and-found matches.',
        },
        {
          label: 'Backend, Real-Time & Admin',
          detail:
            'Supabase and PostgreSQL handle item records, live updates, the admin dashboard, and the secure handover workflow.',
        },
      ],
    },
  },
  {
    slug: 'holy-cross-campus-navigator',
    name: 'Holy Cross Campus Navigator',
    summary: 'Interactive campus navigation app with A* route finding and voice guidance.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'Mobile / PWA'],
    technologies: ['JavaScript', 'Leaflet', 'A* Pathfinding', 'PWA', 'Capacitor'],
    features: [
      'Navigation across 40+ buildings',
      '88+ mapped paths',
      'Route finding',
      'Voice assistance',
    ],
    // TODO: confirm per-project GitHub repository URL and live demo URL with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A campus navigation application designed for finding walkable routes across 40+ buildings and 88+ mapped paths with interactive map rendering and voice assistance.',
      problem:
        'Standard street maps rarely model pedestrian campus footpaths or building entrances accurately, leaving visitors and new students without reliable turn-by-turn guidance.',
      approach:
        'Mapped 40+ campus buildings and 88+ path segments into a navigable graph using A* pathfinding in JavaScript, rendered through Leaflet with voice assistance and distributed as a PWA and Capacitor mobile package.',
      architectureFlow: [
        {
          label: 'Interactive Campus Map',
          detail:
            'Leaflet renders building locations and walkable campus paths across 40+ mapped structures.',
        },
        {
          label: 'A* Pathfinding Graph',
          detail:
            'JavaScript A* routing computes shortest-path directions over 88+ mapped campus path segments.',
        },
        {
          label: 'Voice & Offline-Capable Shell',
          detail:
            'Voice assistance guides movement along the active route inside a PWA and Capacitor wrapper.',
        },
      ],
    },
  },
  {
    slug: 'asrt-academic-project',
    name: 'ASRT Academic Project',
    summary: 'AI-assisted software testing research with FastAPI dashboard and TF-IDF ranking.',
    status: 'documented',
    categories: ['AI & ML', 'Research'],
    technologies: ['Python', 'FastAPI', 'Random Forest', 'TF-IDF', 'SQLite'],
    features: [
      'Automated software-testing research',
      'Testing dashboard',
      'Reported APFD of 0.842 (academic research metric)',
    ],
    // TODO: confirm per-project GitHub repository URL and live demo URL with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An academic research project investigating automated software-testing prioritization using TF-IDF text representation, Random Forest classification, SQLite storage, and a FastAPI testing dashboard.',
      problem:
        'Running large test suites sequentially without prioritization delays feedback on defect-prone areas during iterative software changes.',
      approach:
        'Built a Python and FastAPI workflow that extracts TF-IDF features, applies a Random Forest model to prioritize test execution, stores run data in SQLite, and presents results through a testing dashboard.',
      researchNote:
        'The reported APFD (Average Percentage of Faults Detected) of 0.842 reflects an evaluation metric recorded in this academic research study, not a production benchmark.',
      architectureFlow: [
        {
          label: 'Text Feature Extraction',
          detail:
            'TF-IDF transforms test case attributes into numerical vectors for automated analysis.',
        },
        {
          label: 'Random Forest Prioritization',
          detail:
            'Python Random Forest model ranks test cases (reported academic research APFD: 0.842).',
        },
        {
          label: 'FastAPI & SQLite Dashboard',
          detail:
            'FastAPI endpoints and SQLite persistence power the testing dashboard interface.',
        },
      ],
    },
  },
  {
    slug: 'fraud-detection-ml',
    name: 'Fraud Detection using Machine Learning',
    summary: 'Machine learning project — technical stack, features, and links pending confirmation.',
    status: 'pending-details',
    categories: ['AI & ML'],
    technologies: ['Machine Learning'],
    features: [],
    // TODO: confirm tech stack, features, and any repo/demo links with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    pendingNote:
      'Confirmed project area: Machine Learning. Detailed libraries, features, and repository links are pending confirmation.',
  },
  {
    slug: 'smart-inventory-management',
    name: 'Smart Inventory Management',
    summary: 'Inventory management project — technical stack, features, and links pending confirmation.',
    status: 'pending-details',
    categories: ['Web & Full-Stack'],
    technologies: [],
    features: [],
    // TODO: confirm tech stack, features, and any repo/demo links with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    pendingNote:
      'Case-study structure ready. Exact technologies, features, screenshots, and repository links will be added once confirmed.',
  },
  {
    slug: 'aurova-ai-diary',
    name: 'Aurova AI Diary',
    summary: 'AI project — technical stack, features, and links pending confirmation.',
    status: 'pending-details',
    categories: ['AI & ML'],
    technologies: [],
    features: [],
    // TODO: confirm tech stack, features, and any repo/demo links with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    pendingNote:
      'Case-study structure ready. Exact technologies, features, screenshots, and repository links will be added once confirmed.',
  },
  {
    slug: 'gen-e-dashboard',
    name: 'Gen-E Dashboard',
    summary: 'Dashboard project — technical stack, features, and links pending confirmation.',
    status: 'pending-details',
    categories: ['Web & Full-Stack'],
    technologies: [],
    features: [],
    // TODO: confirm tech stack, features, and any repo/demo links with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    pendingNote:
      'Case-study structure ready. Exact technologies, features, screenshots, and repository links will be added once confirmed.',
  },
  {
    slug: 'farmigo-ai',
    name: 'Farmigo AI',
    summary: 'AI project — technical stack, features, and links pending confirmation.',
    status: 'pending-details',
    categories: ['AI & ML'],
    technologies: [],
    features: [],
    // TODO: confirm tech stack, features, and any repo/demo links with Yasar
    repoUrl: undefined,
    liveUrl: undefined,
    pendingNote:
      'Case-study structure ready. Exact technologies, features, screenshots, and repository links will be added once confirmed.',
  },
];
