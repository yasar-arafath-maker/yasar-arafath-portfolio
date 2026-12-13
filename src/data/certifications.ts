import type { CertificationItem } from './types';

/**
 * Certifications and formal training records.
 * Intentionally empty until Yasar supplies verified certificate details;
 * the Certifications section automatically stays hidden while this array is empty.
 *
 * Example entry:
 * {
 *   id: 'cert-example',
 *   title: 'Java Programming Fundamentals',
 *   issuer: 'Platform / Institution',
 *   date: '2025',
 *   credentialUrl: 'https://...',
 *   skills: ['Java'],
 * }
 */
export const certifications: CertificationItem[] = [];
