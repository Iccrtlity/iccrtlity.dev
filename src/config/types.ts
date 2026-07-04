export interface BentoCard {
  color: string;
  title: string;
  description: string;
  label: string;
}

export interface RichBentoCard extends BentoCard {
  accent: string;
  gradient: string;
  graphicId: string;
  tags: string[];
  proficiency: number;
  detail?: string;
  stats?: { label: string; value: string }[];
}

export interface Project {
  id: number;
  title: string;
  color: string;
  border: string;
  tag: string;
  desc: string;
  image?: string;
  url?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: 'top' | 'center';
}

export interface NavLink {
  label: string;
  href: string;
  id: string;
  tone: 'work' | 'knowledge' | 'contact';
}

export type SocialPlatform = 'GitHub' | 'Twitter' | 'Discord';

export interface SocialLink {
  name: SocialPlatform;
  url: string;
}

export interface StatItem {
  value: string;
  label: string;
}
