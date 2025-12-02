export interface Project {
  id: number;
  title: string;
  description: string;
  category: 'copywriting' | 'graphic' | 'video'; // Added video
  tags: string[];
  image: string;
  link?: string; // Made optional
  content?: string; // New field for long-form content (Markdown/Text)
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  highlight?: boolean; // Added to mark key experiences
}

export interface EducationItem {
  id: number;
  degree: string;
  school: string;
  period: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
  text?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}