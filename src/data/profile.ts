import type { ProfileData } from './types';

export const profile: ProfileData = {
  name: 'Yasar Arafath S',
  initials: 'YA',
  roleLabel: 'B.Tech IT Student (Class of 2027)',
  headline:
    'Final-year B.Tech Information Technology student building practical software across web, Android, and AI.',
  location: 'Trichy, Tamil Nadu, India',
  institutionShort: 'KRCT, Trichy',
  graduationYear: 2027,
  // Editable field — update after each semester result
  cgpa: '7.59',
  academicStanding: 'No active arrears / backlogs',
  // TODO: Replace undefined with an imported photo or /avatar.webp once Yasar supplies a portrait
  avatarUrl: undefined,
  // TODO: Add Yasar's confirmed contact email address when provided
  email: undefined,
  // TODO: Add Yasar's optional phone number if he wishes to display one
  phone: undefined,
  // TODO: Drop resume.pdf into src/assets/ or public/ and assign its URL here when finalized
  resumePdfUrl: undefined,
  aboutParagraphs: [
    'I am a final-year B.Tech Information Technology student at K. Ramakrishnan College of Technology (KRCT), Trichy, graduating in 2027 with a latest CGPA of 7.59 and no active arrears or backlogs.',
    'My work focuses on turning coursework and real campus or organizational problems into functional applications — spanning full-stack web interfaces, cross-platform Android builds with Capacitor and Kotlin, SQL and NoSQL data layers, and applied AI/ML prototypes.',
    'Rather than staying confined to one layer of the stack, I enjoy learning how backend APIs, database schemas, client UIs, and security fundamentals fit together in practical software.'
  ],
};
