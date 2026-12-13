import type { SkillGroup } from './types';

/**
 * First-draft proficiency tiers grouped by recurrence across projects and hands-on coursework.
 * TODO: Confirm or adjust tier placement directly with Yasar before final sign-off.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'core',
    title: 'Core / Most Proficient',
    subtitle: 'Foundational languages and workflows applied across multiple projects.',
    skills: [
      'Java',
      'Python',
      'SQL',
      'HTML/CSS/JavaScript',
      'Full Stack Development',
      'REST API Development',
      'Git & GitHub',
    ],
  },
  {
    id: 'working',
    title: 'Working Proficiency',
    subtitle: 'Technologies, databases, and tooling used in real project implementations.',
    skills: [
      'Kotlin',
      'Android Development',
      'React fundamentals',
      'JDBC',
      'MySQL',
      'MongoDB',
      'SQLite',
      'PostgreSQL',
      'C',
      'C++',
      'Postman',
      'VS Code',
      'Android Studio',
      'Eclipse',
    ],
  },
  {
    id: 'learning',
    title: 'Familiar / Currently Building',
    subtitle: 'Areas of active study, academic research, and foundational exposure.',
    skills: [
      'Spring Boot',
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Data Analytics',
      'Random Forest',
      'TF-IDF',
      'Computer Vision',
      'Docker',
      'Maven',
      'GitHub Actions',
      'JUnit',
      'Cybersecurity fundamentals',
      'Web application security',
      'Ethical Hacking training',
      'Security awareness',
    ],
  },
];
