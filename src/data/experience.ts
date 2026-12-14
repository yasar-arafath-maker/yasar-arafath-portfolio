import type { ExperienceEntry } from './types';

/**
 * Framed strictly as academic, open-source, and internship-task project experience —
 * no fabricated corporate employment or senior job titles.
 */
export const technicalExperiences: ExperienceEntry[] = [
  {
    id: 'project-based-engineering',
    title: 'Full-Stack, Cross-Platform & IoT Project Builds',
    context: 'Academic & Personal GitHub Repositories',
    period: '2024 – Present',
    description:
      'Designed and built multi-domain applications across React, JavaScript, Capacitor, Kotlin, Java, Python, PHP, and SQL/NoSQL databases.',
    highlights: [
      'Engineered FindBack AI Enterprise with React, Vite, Capacitor, Gemini Vision, SimHash/H3 spatial scoring, and Supabase PostgreSQL RLS.',
      'Built Holy Cross Campus Navigator (40+ buildings, 88+ paths, A* pathfinding, PWA) and Smart Silence Zone (Kotlin, Jetpack Compose, Room + SQLCipher).',
      'Shipped PlantPulse IoT (PHP 8 REST API, MySQL, Docker, Android Kotlin WebView) and Gen-E Dashboard (React, Express, WebSockets).',
    ],
  },
  {
    id: 'android-task-builds',
    title: 'Native Android Java & JUnit Application Series',
    context: 'Oasis Infobyte Task Series & Personal Android Builds',
    period: 'Aug 2026',
    description:
      'Implemented multiple Android applications in Java and XML with SQLite persistence, salted SHA-256 hashing, and JUnit test coverage.',
    highlights: [
      'Built Smart Stopwatch (centisecond precision, lap tracking, JUnit — Oasis Infobyte Task 5) and Secure Task Manager (SQLite + salted SHA-256 auth).',
      'Created Smart Quiz, Smart Calculator, and Smart Unit Converter Android applications with automated unit tests.',
    ],
  },
  {
    id: 'ai-testing-research',
    title: 'AI-Assisted Software Testing Research',
    context: 'ASRT Academic Project (KRCT)',
    period: 'Academic Research',
    description:
      'Explored automated test-case prioritization combining natural-language feature extraction with supervised machine learning.',
    highlights: [
      'Implemented a Python + FastAPI backend and testing dashboard backed by SQLite.',
      'Evaluated TF-IDF + Random Forest prioritization, recording an academic research metric of 0.842 APFD.',
    ],
  },
];
