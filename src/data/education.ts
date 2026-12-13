import type { EducationEntry } from './types';

export const educationList: EducationEntry[] = [
  {
    id: 'krct-btech-it',
    institution: 'K. Ramakrishnan College of Technology (KRCT)',
    location: 'Trichy, Tamil Nadu',
    degree: 'B.Tech Information Technology',
    // TODO: confirm exact start year (2023) with Yasar
    period: '2023 – 2027 (Expected)',
    // Editable field — update after each semester result
    cgpa: '7.59',
    standing: 'No active arrears / backlogs',
    notes: [
      'Final-year undergraduate coursework across software engineering, databases, algorithms, web technologies, and security fundamentals.',
    ],
  },
];
