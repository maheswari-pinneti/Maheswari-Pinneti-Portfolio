/**
 * Type definitions for Maheswari Pinneti 3D Portfolio
 * Covers Frontend, WordPress, Salesforce, AI/ML, and Power BI
 */

export type SkillCategory = 
  | 'all' 
  | 'frontend' 
  | 'wordpress' 
  | 'salesforce' 
  | 'aiml' 
  | 'powerbi' 
  | 'backend';

export interface SkillItem {
  id: string;
  name: string;
  category: 'frontend' | 'wordpress' | 'salesforce' | 'aiml' | 'powerbi' | 'backend';
  icon: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'powerbi' | 'aiml' | 'salesforce' | 'frontend' | 'wordpress' | 'backend';
  description: string;
  tags: string[];
  icon: string;
  githubUrl: string;
  demoUrl?: string;
}

export interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isHovered: boolean;
}

export interface VolunteerExperience {
  role: string;
  organization: string;
  period: string;
  domain: string;
  responsibilities: string[];
  skills: string[];
  linkedinUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  id?: string;
  skills?: string[];
  url: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  details?: string;
  skills?: string[];
  linkedinUrl?: string;
}

export interface PublicationItem {
  title: string;
  journal: string;
  date: string;
  url: string;
  metric?: string;
  description: string;
  tags: string[];
}

export interface WordPressProfilePayload {
  name: string;
  title: string;
  status: string;
  location: string;
  bio: string;
  skills: SkillItem[];
  projects: ProjectItem[];
  education?: EducationItem[];
  volunteering?: VolunteerExperience[];
  publications?: PublicationItem[];
  certifications?: CertificationItem[];
  stats: {
    rbacTiers: number;
    specialty: string;
    responsive: string;
    repos?: string;
    certifications?: string;
    papers?: string;
    degree?: string;
  };
}
