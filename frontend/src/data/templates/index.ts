import { template1 } from './template1';
import { template2 } from './template2';
import { template3 } from './template3';
import { template4 } from './template4';
import { template5 } from './template5';
import type { ResumeData, ThemeType } from '../../types/types';

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  badge: 'Modern' | 'Professional';
  atsFriendly: boolean;
  theme: ThemeType;
  thumbnail: string;
  data: ResumeData;
}

export const templates: ResumeTemplate[] = [
  {
    id: 'template-1',
    name: 'Apex Modern',
    description: 'A visually striking, modern layout with bold typography, colorful tag pills, and clean indigo accents. Ideal for creative developers and designers.',
    badge: 'Modern',
    atsFriendly: true,
    theme: 'modern',
    thumbnail: '/templates/template1.png',
    data: template1
  },
  {
    id: 'template-2',
    name: 'Beacon Corporate',
    description: 'A prestigious, elegant template featuring serif headers, clean horizontal divider lines, and a centered professional layout. Tailored for executives and managers.',
    badge: 'Professional',
    atsFriendly: true,
    theme: 'corporate',
    thumbnail: '/templates/template2.png',
    data: template2
  },
  {
    id: 'template-3',
    name: 'Cascade Professional',
    description: 'A minimal, clinical design featuring left-border emerald accents, structured details, and excellent readability. Ideal for research and engineering fields.',
    badge: 'Professional',
    atsFriendly: true,
    theme: 'professional',
    thumbnail: '/templates/template3.png',
    data: template3
  },
  {
    id: 'template-4',
    name: 'Delta Cloud Tech',
    description: 'An asymmetrical tech-centric blueprint emphasizing strong technical competency, clean layouts, and quick-scan project highlights.',
    badge: 'Modern',
    atsFriendly: true,
    theme: 'modern',
    thumbnail: '/templates/template4.png',
    data: template4
  },
  {
    id: 'template-5',
    name: 'Ember Executive',
    description: 'An authoritative classical template styled for strategic leaders. Combines structural clarity with traditional elegance.',
    badge: 'Professional',
    atsFriendly: true,
    theme: 'corporate',
    thumbnail: '/templates/template5.png',
    data: template5
  }
];
