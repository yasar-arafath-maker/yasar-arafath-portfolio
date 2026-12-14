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
  // Optimized portrait saved in public/avatar.jpg
  avatarUrl: '/avatar.jpg',
  // Public contact email listed on Yasar's GitHub profile (github.com/yasar-arafath-maker)
  email: 'yasararafath.tech@gmail.com',
  // TODO: Add optional phone number if Yasar wants it published
  phone: undefined,
  // TODO: Drop resume.pdf into public/resume.pdf and set '/resume.pdf' when finalized
  resumePdfUrl: undefined,
  aboutParagraphs: [
    'I am a final-year B.Tech Information Technology student at K. Ramakrishnan College of Technology (KRCT), Trichy, graduating in 2027 with a latest CGPA of 7.59 and no active arrears or backlogs.',
    'Across 30+ public GitHub repositories, I have built hands-on software spanning full-stack web applications, native Android apps in Java and Kotlin, SQL and NoSQL data layers, IoT telemetry systems, and applied AI/ML prototypes.',
    'I focus on practical engineering fundamentals — clean REST APIs, database design, security awareness, and end-to-end delivery from prototype to tested build.',
  ],
};
