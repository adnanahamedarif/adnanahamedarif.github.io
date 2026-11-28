export type Theme = 'dark' | 'light';

export interface Skill {
  name: string;
  category: string;
  level: number;
  color: string;
  description: string;
  svgPath?: string;
  svgViewBox?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  projectUrl: string;
  githubUrl?: string;
  role?: string;
  date?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
