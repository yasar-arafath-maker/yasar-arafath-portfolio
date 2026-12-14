import type { CertificationItem } from './types';

/**
 * Certifications and formal training records confirmed by Yasar.
 * Framed accurately to reflect coursework, training tracks, and platform certifications
 * without inventing credential IDs or unverified completion dates.
 */
export const certifications: CertificationItem[] = [
  {
    id: 'nptel-java',
    title: 'NPTEL — Programming in Java',
    issuer: 'NPTEL',
    date: 'Coursework & Certification',
    skills: ['Java', 'Object-Oriented Programming', 'Core Java'],
  },
  {
    id: 'nptel-python',
    title: 'NPTEL — Python Programming',
    issuer: 'NPTEL',
    date: 'Coursework & Certification',
    skills: ['Python', 'Problem Solving'],
  },
  {
    id: 'cybersecurity-training',
    title: 'Cybersecurity & Ethical Hacking Training (CEH, CompTIA, CISSP Domains)',
    issuer: 'Cybersecurity Training Track',
    date: 'Training Coursework',
    skills: [
      'Ethical Hacking training',
      'Cybersecurity fundamentals',
      'Web application security',
      'Security awareness',
    ],
  },
  {
    id: 'codegalatta',
    title: 'CodeGalatta — Coding Practice & Technical Training',
    issuer: 'CodeGalatta',
    date: 'Training & Practice',
    skills: ['Programming', 'DSA Fundamentals'],
  },
  {
    id: 'great-learning',
    title: 'Great Learning — Technical Coursework',
    issuer: 'Great Learning',
    date: 'Coursework & Certificate',
    skills: ['Software Fundamentals'],
  },
];
