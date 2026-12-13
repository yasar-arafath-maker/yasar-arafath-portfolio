import type { ExperienceEntry } from './types';

/**
 * Framed strictly as academic and project-based engineering experience —
 * no fabricated corporate employment or job titles.
 */
export const technicalExperiences: ExperienceEntry[] = [
  {
    id: 'project-based-engineering',
    title: 'Project-Based Full-Stack & Cross-Platform Development',
    context: 'Academic & Personal Software Projects',
    period: '2023 – Present',
    description:
      'Hands-on software building across React, JavaScript, Capacitor, Java, Python, and relational/NoSQL databases.',
    highlights: [
      'Built FindBack AI Enterprise integrating React, Vite, Tailwind CSS, Capacitor, Gemini Vision, and Supabase/PostgreSQL.',
      'Engineered Holy Cross Campus Navigator with Leaflet mapping, JavaScript A* pathfinding across 40+ buildings and 88+ paths, PWA support, and voice guidance.',
      'Applied SQL (PostgreSQL, MySQL, SQLite) and MongoDB across coursework and personal builds.',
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
