export interface ProfileData {
  name: string;
  initials: string;
  roleLabel: string;
  headline: string;
  location: string;
  institutionShort: string;
  graduationYear: number;
  cgpa: string;
  academicStanding: string;
  /** Optional path or URL to a real portrait photo. Leave undefined to render the initials avatar. */
  avatarUrl?: string;
  /** Optional contact email address. Leave undefined until provided by Yasar. */
  email?: string;
  /** Optional contact phone number. Leave undefined until provided by Yasar. */
  phone?: string;
  /** Optional path to a real resume PDF (e.g. '/resume.pdf' or imported asset). Leave undefined until provided. */
  resumePdfUrl?: string;
  aboutParagraphs: string[];
}

export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  handle: string;
  url: string;
}

export type SkillTierId = 'core' | 'working' | 'learning';

export interface SkillGroup {
  id: SkillTierId;
  title: string;
  subtitle: string;
  skills: string[];
}

export type ExpertiseIconName =
  | 'layers'
  | 'smartphone'
  | 'brain'
  | 'server'
  | 'database'
  | 'shield';

export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  iconName: ExpertiseIconName;
  relatedSkills: string[];
}

export type ProjectCategory = 'Web & Full-Stack' | 'AI & ML' | 'Mobile / PWA' | 'Research';
export type ProjectStatus = 'documented' | 'pending-details';

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  approach: string;
  architectureFlow: ArchitectureStep[];
  researchNote?: string;
  screenshots?: ProjectScreenshot[];
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  technologies: string[];
  features: string[];
  /** Leave undefined until a verified public GitHub repository URL is supplied. */
  repoUrl?: string;
  /** Leave undefined until a verified live deployment URL is supplied. */
  liveUrl?: string;
  caseStudy?: CaseStudy;
  pendingNote?: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  context: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  cgpa: string;
  standing: string;
  notes: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  date: string;
  description: string;
  referenceUrl?: string;
}
