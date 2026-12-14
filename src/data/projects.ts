import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'findback-ai-enterprise',
    name: 'FindBack AI Enterprise',
    summary:
      'Multi-modal lost-and-found recovery platform with Gemini Vision matching, spatial indexing, and cryptographic handover receipts.',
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
      'Node.js',
    ],
    features: [
      'Multi-modal AI matching (Gemini Vision, SimHash text fingerprinting, Haversine & H3 spatial indexing)',
      'Lost-and-found claim lifecycle with evidence verification states',
      'Cryptographic SHA-256 handover code verification and 48-hour expiry',
      'Admin moderation dashboard with audit logs and row-level security (RLS)',
      'Native Capacitor camera and geolocation capture with browser fallback',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/findback-ai-enterprise',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An end-to-end lost-and-found item recovery platform combining web and Capacitor mobile delivery with weighted multi-modal matching, row-level data isolation, administrative moderation, and cryptographic handover verification.',
      problem:
        'Manual lost-and-found tracking relies on disconnected logs without visual/spatial similarity ranking or verifiable proof when an item is returned to its owner.',
      approach:
        'Built a React, Vite, and Tailwind CSS client packaged with Capacitor for mobile camera/GPS capture, paired with an Express/Node.js backend, Supabase PostgreSQL storage with RLS policies, and Gemini Vision + SimHash + H3 spatial scoring.',
      architectureFlow: [
        {
          label: 'Web & Capacitor Mobile UI',
          detail:
            'React, Vite, Tailwind CSS, and Capacitor capture item photos and coordinates across desktop and Android.',
        },
        {
          label: 'Multi-Modal Matching Engine',
          detail:
            'Combines Gemini Vision similarity, SimHash text fingerprinting, and Haversine/H3 spatial proximity.',
        },
        {
          label: 'Supabase RLS & Secure Handover',
          detail:
            'PostgreSQL RLS policies, admin audit logging, and SHA-256 6-digit handover receipts manage verified item returns.',
        },
      ],
    },
  },
  {
    slug: 'holy-cross-campus-navigator',
    name: 'Holy Cross Campus Navigator',
    summary:
      'Offline-capable interactive campus navigation PWA with A* pathfinding across 40+ buildings, Leaflet maps, and voice guidance.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'Mobile / PWA'],
    technologies: ['JavaScript', 'Leaflet', 'A* Pathfinding', 'HTML5 Canvas', 'PWA', 'Capacitor'],
    features: [
      'Interactive navigation across 40+ campus buildings and 88+ mapped paths',
      'A* shortest-path route finding with step-by-step directions',
      'Voice assistance via Web Speech API and built-in location chatbot',
      'Multiple viewing modes including Leaflet map and custom 2D/3D views',
      'Installable Progressive Web App with offline service worker & Capacitor shell',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/college-navigator-',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An interactive campus navigation web and mobile application built for Holy Cross College, Tiruchirappalli, running client-side with zero external server dependency for offline campus exploration.',
      problem:
        'Generic road-map apps rarely index pedestrian campus walkways or building interiors accurately, making campus orientation difficult for students and visitors.',
      approach:
        'Modeled 40+ buildings and 88+ mapped paths into an A* graph in modular ES6 JavaScript, paired with Leaflet and HTML5 Canvas rendering, Web Speech voice navigation, localStorage favorites, and PWA/Capacitor packaging.',
      architectureFlow: [
        {
          label: 'Campus Graph & A* Engine',
          detail:
            'JavaScript A* search calculates shortest walkable paths across 40+ buildings and 88+ path segments.',
        },
        {
          label: 'Leaflet & Canvas Views',
          detail:
            'Switches between realistic Leaflet street/satellite layers and custom interactive 2D/3D campus maps.',
        },
        {
          label: 'Voice, Chatbot & PWA Shell',
          detail:
            'Web Speech API announcements, localStorage favorites, service worker caching, and Capacitor Android support.',
        },
      ],
    },
  },
  {
    slug: 'asrt-academic-project',
    name: 'ASRT Academic Project',
    summary:
      'AI-assisted software testing research using TF-IDF feature extraction, Random Forest prioritization, and a FastAPI dashboard.',
    status: 'documented',
    categories: ['AI & ML', 'Research'],
    technologies: ['Python', 'FastAPI', 'Random Forest', 'TF-IDF', 'SQLite'],
    features: [
      'Automated software-testing prioritization research workflow',
      'FastAPI backend & interactive testing dashboard',
      'Reported APFD of 0.842 (academic research metric)',
    ],
    repoUrl: undefined,
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An academic research project investigating AI-assisted automated software testing prioritization and reporting using TF-IDF text representation, Random Forest modeling, SQLite storage, and a FastAPI testing dashboard.',
      problem:
        'Running large regression test suites sequentially without prioritization delays feedback on defect-prone modules during iterative development.',
      approach:
        'Built a Python and FastAPI service backed by SQLite that vectorizes test data via TF-IDF and ranks test cases with a Random Forest model, surfaced through a testing dashboard.',
      researchNote:
        'The reported APFD (Average Percentage of Faults Detected) of 0.842 reflects an evaluation metric recorded in this academic research study, not a production benchmark.',
      architectureFlow: [
        {
          label: 'Text Feature Extraction',
          detail:
            'TF-IDF converts test case descriptions and artifacts into structured numerical feature vectors.',
        },
        {
          label: 'Random Forest Prioritization',
          detail:
            'Python Random Forest model ranks test execution order (reported academic research APFD: 0.842).',
        },
        {
          label: 'FastAPI & SQLite Dashboard',
          detail:
            'FastAPI endpoints and SQLite persistence serve execution insights to the testing dashboard.',
        },
      ],
    },
  },
  {
    slug: 'aurora-grid-optimizer',
    name: 'AURORA Grid Optimizer',
    summary:
      'Renewable energy yield forecasting and grid battery storage optimization platform using FastAPI, Scikit-learn, and 3D PV studio.',
    status: 'documented',
    categories: ['AI & ML', 'Web & Full-Stack'],
    technologies: ['Python', 'FastAPI', 'TypeScript', 'Scikit-learn', 'SQLAlchemy', 'Three.js'],
    features: [
      'Solar and wind yield forecasting using Gradient Boosting and Random Forest',
      'Deterministic conservation-of-energy battery charge/discharge optimization',
      'Interactive SCADA command center UI and 3D Solar Array Twin studio',
      'FastAPI REST backend with SQLAlchemy/SQLite persistence and pytest suite',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/Aurora',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A microgrid SCADA and renewable energy optimization platform pairing Scikit-learn forecasting models with deterministic battery dispatch logic, natural-language operational explanations, and an interactive 3D photovoltaic studio.',
      problem:
        'Microgrid operators need clear daily battery charge/discharge guidance grounded in renewable generation forecasts rather than opaque black-box alerts.',
      approach:
        'Built an isolated Python forecasting and conservation-of-energy optimization engine behind a FastAPI REST backend with SQLAlchemy persistence, paired with a TypeScript SCADA command interface and Three.js solar array visualization.',
      architectureFlow: [
        {
          label: 'ML Forecasting Services',
          detail:
            'Scikit-learn Gradient Boosting and Random Forest models forecast solar and wind yield intervals.',
        },
        {
          label: 'Deterministic Optimizer & Advisor',
          detail:
            'Conservation-of-energy battery scheduler determines CHARGE/DISCHARGE/HOLD actions and plain-language summaries.',
        },
        {
          label: 'SCADA UI & 3D Studio',
          detail:
            'FastAPI serves live telemetry views alongside an interactive 3D rooftop solar simulator.',
        },
      ],
    },
  },
  {
    slug: 'fraud-detection-ml',
    name: 'Fraud Detection using Machine Learning',
    summary:
      'Financial fraud detection system powered by Random Forest with geo-spatial tracking, behavioral analysis, and a Streamlit UI.',
    status: 'documented',
    categories: ['AI & ML', 'Web & Full-Stack'],
    technologies: ['Python', 'Random Forest', 'Scikit-learn', 'Streamlit', 'Pandas', 'NumPy', 'Seaborn'],
    features: [
      'Financial transaction classification using Random Forest',
      'Geo-spatial tracking and temporal behavioral pattern analysis',
      'Detection workflows for smurfing and money-laundering indicators',
      'Interactive Streamlit analytics dashboard with CSV audit logging',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/fraud-detection',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A Python and Streamlit fraud analytics application using Random Forest classification alongside geo-spatial and temporal features to flag suspicious financial patterns.',
      problem:
        'Rule-only thresholds struggle to surface structured transaction anomalies such as split-amount smurfing across locations and short time windows.',
      approach:
        'Trained a Scikit-learn Random Forest classifier over structured transaction datasets in Pandas/NumPy and surfaced predictions, audit logs, and Matplotlib/Seaborn charts in a custom Streamlit web interface.',
      architectureFlow: [
        {
          label: 'Data Prep & Encoding',
          detail:
            'Pandas, NumPy, and LabelEncoder preprocess financial transaction records and temporal/geo features.',
        },
        {
          label: 'Random Forest Classifier',
          detail:
            'Scikit-learn Random Forest evaluates transaction risk for smurfing and laundering indicators.',
        },
        {
          label: 'Streamlit Audit Dashboard',
          detail:
            'Interactive dashboard visualizes flagged events with Seaborn/Matplotlib and writes audit_log.csv.',
        },
      ],
    },
  },
  {
    slug: 'smart-inventory-management',
    name: 'Smart Inventory Management',
    summary:
      'Full-stack inventory platform pairing a React + Recharts UI and Capacitor shell with a FastAPI + ML forecasting backend.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'AI & ML', 'Mobile / PWA'],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'FastAPI',
      'SQLAlchemy',
      'SQLite',
      'Scikit-learn',
      'XGBoost',
      'Capacitor',
    ],
    features: [
      'Inventory tracking, vendor management, procurement, and PDF summary reports',
      'ML demand forecasting interface comparing time-series and XGBoost workflows',
      'Anomaly detection, vision inspection, and vendor sentiment modules',
      'JWT-authenticated FastAPI + SQLAlchemy backend backed by SQLite',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/Smart-Inventory-using-ML',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A Smart Inventory Management System (SIMS) combining a React + Recharts dashboard and Capacitor wrapper with a Python FastAPI backend for forecasting, anomaly checks, and reporting.',
      problem:
        'Basic stock CRUD tools lack forward demand visibility, anomaly surfacing, and consolidated procurement reporting.',
      approach:
        'Built modular React views (Dashboard, Inventory, MLPredictor, Anomaly, Vendors, Procurement, Reports) backed by FastAPI, SQLAlchemy/SQLite, Scikit-learn, XGBoost, and ReportLab PDF export.',
      architectureFlow: [
        {
          label: 'React + Recharts Frontend',
          detail:
            'Interactive analytics, procurement, anomaly, and vendor modules wrapped for mobile via Capacitor.',
        },
        {
          label: 'FastAPI Service & Auth',
          detail:
            'JWT/passlib-protected REST endpoints handle stock updates, report exports, and ML requests.',
        },
        {
          label: 'Forecasting & SQLite Persistence',
          detail:
            'SQLAlchemy models store inventory state in sims.db alongside Scikit-learn and XGBoost pipelines.',
        },
      ],
    },
  },
  {
    slug: 'aurova-ai-diary',
    name: 'Aurova AI Diary',
    summary:
      'Cloud-synced personal diary and wellness companion with Firebase Firestore, voice transcription, mood analytics, and PDF export.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'Mobile / PWA', 'AI & ML'],
    technologies: ['JavaScript', 'Vite', 'Firebase', 'Firestore', 'Capacitor', 'Chart.js', 'jsPDF', 'PWA'],
    features: [
      'Firebase Authentication & real-time Firestore cloud diary sync with offline support',
      'Voice-to-diary transcription using Web Speech API & English/Tamil localization',
      'Mood streak tracking, wellness goals, and Chart.js emotional balance analytics',
      'Exportable PDF "Life Book" via jsPDF & Capacitor Android build support',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/aurova-app',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A cross-platform digital diary and wellbeing companion built with modular JavaScript, Vite, Firebase, and Capacitor Android packaging.',
      problem:
        'Journaling apps often separate text capture, multi-device sync, voice entry, and long-term mood pattern review into disconnected tools.',
      approach:
        'Integrated Firebase Auth and Firestore real-time listeners with Web Speech voice capture, bilingual English/Tamil localization, Chart.js mood dashboards, jsPDF book export, and PWA/Capacitor Android support.',
      architectureFlow: [
        {
          label: 'Modular Client & Localization',
          detail:
            'Vite-bundled diary UI supporting English/Tamil localization, Web Speech voice entry, and PWA caching.',
        },
        {
          label: 'Firebase Auth & Firestore',
          detail:
            'Real-time cloud diary entries, wellness goals, social sharing, and offline IndexedDB persistence.',
        },
        {
          label: 'Analytics, Export & Android',
          detail:
            'Chart.js mood insights, jsPDF Life Book generation, and Capacitor Android packaging.',
        },
      ],
    },
  },
  {
    slug: 'gen-e-dashboard',
    name: 'Gen-E Dashboard',
    summary:
      'Real-time mobile device monitoring dashboard streaming battery, storage, CPU temperature, and network metrics over WebSockets.',
    status: 'documented',
    categories: ['Web & Full-Stack'],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express', 'WebSockets', 'JWT'],
    features: [
      'Real-time WebSocket streaming tracking 11 device metric types',
      'Battery health, storage usage, network speed/latency, and CPU temp gauges',
      'Top-app usage & battery drain analysis charts built with Recharts',
      'Express.js REST API with JWT authentication',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/gen-e-dashboard-using-bi',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A full-stack device telemetry and BI monitoring dashboard pairing a React + Recharts frontend with an Express + WebSocket backend.',
      problem:
        'Static polling snapshots miss transient thermal, battery, and network drops when monitoring connected mobile devices.',
      approach:
        'Connected a React + Tailwind CSS + Recharts dashboard to a Node.js/Express server with a live WebSocket channel (ws) and JWT authentication to stream 11 telemetry categories continuously.',
      architectureFlow: [
        {
          label: 'Telemetry Ingestion & API',
          detail:
            'Node.js and Express backend authenticates device/client sessions with JWT and processes telemetry updates.',
        },
        {
          label: 'WebSocket Live Stream',
          detail:
            'WebSocket server broadcasts live battery, storage, network, and CPU temperature updates to connected views.',
        },
        {
          label: 'React + Recharts Visualization',
          detail:
            'Responsive cards, gauges, and top-app battery drain bar charts render live metrics cleanly.',
        },
      ],
    },
  },
  {
    slug: 'smart-silence-zone',
    name: 'Smart Silence Zone',
    summary:
      'Context-aware native Android app in Kotlin & Jetpack Compose that automates campus ringer profiles via Wi-Fi BSSID and geofences.',
    status: 'documented',
    categories: ['Mobile / PWA'],
    technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'SQLCipher', 'Dagger Hilt', 'Android'],
    features: [
      'Native Android 14/15 foreground service compliance for location & connected devices',
      'Room DB encrypted at rest via 256-bit AES SQLCipher',
      'Zero-throttle indoor room detection via active Wi-Fi BSSID association',
      'Interactive web presentation simulator alongside native Kotlin app',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/Smart-Silence-Zone',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A native Android ringer-automation application engineered for campus classrooms and quiet zones using Kotlin, Jetpack Compose, Dagger Hilt, and encrypted Room persistence.',
      problem:
        'Android restricts active Wi-Fi background scans, making corridor and classroom ringer automation slow or battery-heavy with naive polling.',
      approach:
        'Used passive ConnectivityManager NetworkCallback association checks against an Admin-surveyed SQLCipher-encrypted Room database, paired with Android 14/15 foreground service compliance and geofence triggers.',
      architectureFlow: [
        {
          label: 'Jetpack Compose UI & Hilt DI',
          detail:
            'Kotlin Compose screens and Dagger Hilt dependency injection coordinate zone setup and emergency overrides.',
        },
        {
          label: 'BSSID & Geofence Sensors',
          detail:
            'WifiFloorDetector uses active network callbacks to match campus BSSIDs without triggering scan throttles.',
        },
        {
          label: 'Encrypted Room Persistence',
          detail:
            'Room database protected with 256-bit AES SQLCipher stores surveyed zones and logs safely on-device.',
        },
      ],
    },
  },
  {
    slug: 'plantpulse-iot',
    name: 'PlantPulse IoT Monitoring',
    summary:
      'Smart IoT soil moisture monitoring system with PHP/MySQL REST API, virtual sensor simulator, Docker config, and Android companion app.',
    status: 'documented',
    categories: ['Web & Full-Stack', 'Mobile / PWA'],
    technologies: ['JavaScript', 'HTML/CSS', 'PHP', 'MySQL', 'Android Kotlin', 'Docker'],
    features: [
      'Real-time soil moisture gauges, threshold alerts, and historical readings',
      'PHP 8 REST API with PDO MySQL and HMAC bearer token authentication',
      'Built-in virtual hardware simulator for testing ESP32/ESP8266 JSON payloads',
      'Docker deployment setup alongside Android Kotlin WebView companion app',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/PLANTPULSE',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'An IoT-ready plant soil moisture monitoring and irrigation management platform spanning web dashboards, PHP/MySQL REST APIs, hardware sensor ingestion, and a Kotlin Android client.',
      problem:
        'Monitoring soil moisture thresholds remotely across multiple plants requires unified sensor ingestion, alert thresholds, and cross-device viewing without expensive IoT clouds.',
      approach:
        'Built an HTML/CSS/JavaScript dashboard, PHP 8 PDO MySQL backend with HMAC token auth, Docker entrypoint config, hardware ingestion endpoints for ESP32/ESP8266, and an Android Kotlin WebView app.',
      architectureFlow: [
        {
          label: 'ESP32 / Virtual Simulator',
          detail:
            'Sends JSON moisture telemetry payloads over HTTP POST to /api/sensor/ingest.php.',
        },
        {
          label: 'PHP 8 REST API & MySQL',
          detail:
            'HMAC-authenticated endpoints persist readings, evaluate moisture alerts, and serve dashboard queries.',
        },
        {
          label: 'Web & Kotlin Android Clients',
          detail:
            'Responsive web UI and Kotlin Android companion app display moisture gauges and alert statuses.',
        },
      ],
    },
  },
  {
    slug: 'secure-task-manager-android',
    name: 'Secure Task Manager Android',
    summary:
      'Native Android task management application built with Java, XML layouts, SQLite storage, and salted SHA-256 authentication.',
    status: 'documented',
    categories: ['Mobile / PWA'],
    technologies: ['Java', 'Android SDK', 'XML', 'SQLite', 'SHA-256'],
    features: [
      'Local user authentication protected with salted SHA-256 password hashing',
      'Structured SQLite task persistence for offline mobile reliability',
      'Native Java and XML Android UI architecture',
    ],
    repoUrl: 'https://github.com/yasar-arafath-maker/secure-task-manager-android',
    liveUrl: undefined,
    caseStudy: {
      overview:
        'A security-conscious native Android task manager written in Java and XML with SQLite persistence and salted SHA-256 credential hashing.',
      problem:
        'Simple offline mobile task apps often store user credentials in plain text or skip proper local password hashing.',
      approach:
        'Implemented an Android application in Java and XML backed by SQLite where user credentials are protected using salted SHA-256 hashing before storage.',
      architectureFlow: [
        {
          label: 'Android XML & Java UI',
          detail: 'Native Android screens for authentication and daily task management.',
        },
        {
          label: 'Salted SHA-256 Auth Layer',
          detail: 'Hashes credentials with per-user salts before database verification.',
        },
        {
          label: 'SQLite Local Storage',
          detail: 'Stores user and task records reliably offline on Android.',
        },
      ],
    },
  },
  {
    slug: 'farmigo-ai',
    name: 'Farmigo AI',
    summary: 'AI project repository initialized on GitHub — codebase and detailed stack pending.',
    status: 'pending-details',
    categories: ['AI & ML'],
    technologies: [],
    features: [],
    repoUrl: 'https://github.com/yasar-arafath-maker/Farmigo-AI',
    liveUrl: undefined,
    pendingNote:
      'Public GitHub repository exists at yasar-arafath-maker/Farmigo-AI and is currently awaiting initial code push and stack details.',
  },
];
