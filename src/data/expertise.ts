import type { ExpertiseArea } from './types';

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Development',
    description:
      'Building responsive React and HTML/CSS/JavaScript frontends connected to structured backend endpoints and persistent databases.',
    iconName: 'layers',
    relatedSkills: ['React fundamentals', 'HTML/CSS/JavaScript', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'android-apps',
    title: 'Android App Development',
    description:
      'Developing mobile experiences using Kotlin and Android Studio alongside cross-platform Capacitor and PWA delivery.',
    iconName: 'smartphone',
    relatedSkills: ['Kotlin', 'Android Studio', 'Capacitor', 'PWA'],
  },
  {
    id: 'ai-ml-prototyping',
    title: 'AI / ML Prototyping',
    description:
      'Applying Generative AI, Computer Vision, and classic ML models such as Random Forest and TF-IDF to practical academic and utility workflows.',
    iconName: 'brain',
    relatedSkills: ['Gemini Vision', 'Random Forest', 'TF-IDF', 'Python'],
  },
  {
    id: 'rest-backend',
    title: 'REST API & Backend Fundamentals',
    description:
      'Designing clean HTTP endpoints and server-side logic in Java, Python (FastAPI), and JDBC while verifying payloads with Postman.',
    iconName: 'server',
    relatedSkills: ['Java', 'FastAPI', 'REST API Development', 'Postman'],
  },
  {
    id: 'database-design',
    title: 'Database Design (SQL + NoSQL)',
    description:
      'Modeling application schemas and queries across PostgreSQL, MySQL, SQLite, and MongoDB based on project data needs.',
    iconName: 'database',
    relatedSkills: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'security-awareness',
    title: 'Cybersecurity & Secure Coding Awareness',
    description:
      'Practicing web application security basics, careful data-access patterns, and ethical hacking training fundamentals.',
    iconName: 'shield',
    relatedSkills: ['Web application security', 'Cybersecurity fundamentals', 'Security awareness'],
  },
];
