
export interface HomeData {
  name: string;
  title: string;
  subtitle: string;
  resumeUrl: string;
}

export interface AboutInfo {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface AboutData {
  imageUrl: string;
  description: string;
  info: AboutInfo[];
}

export interface Skill {
  id: string;
  name: string;
  isLearning?: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  isFeatured?: boolean;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface ContactData {
  email: string;
  socials: SocialLink[];
}

export interface PortfolioData {
  home: HomeData;
  about: AboutData;
  skills: SkillCategory[];
  projects: Project[];
  timeline: TimelineEvent[];
  contact: ContactData;
}

export type Section = 'Home' | 'About' | 'Skills' | 'Projects' | 'Timeline' | 'Contact';
