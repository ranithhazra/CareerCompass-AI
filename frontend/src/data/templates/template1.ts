import type { ResumeData } from '../../types/types';

export const template1: ResumeData = {
  personalInfo: {
    fullName: 'Liam Vance',
    email: 'liam.vance@creativecode.io',
    phone: '+1 (555) 321-7890',
    location: 'Austin, TX',
    linkedin: 'linkedin.com/in/liam-vance-dev',
    github: 'github.com/liamvance',
    summary: 'Innovative UI/UX Developer and Frontend Engineer with 4+ years of experience crafting immersive web experiences. Specializes in React, motion design, and high-fidelity interaction design.'
  },
  education: [
    {
      id: 't1-edu-1',
      degree: 'B.F.A. in Emerging Media Technology',
      college: 'University of Texas at Austin',
      cgpa: '3.90',
      graduationYear: '2022'
    }
  ],
  skills: {
    technical: ['React', 'TypeScript', 'Framer Motion', 'WebGL', 'Three.js', 'CSS/SASS', 'TailwindCSS', 'Figma', 'Node.js'],
    soft: ['Creative Thinking', 'User Empathy', 'Collaborative Design', 'Detail Oriented', 'Visual Storytelling']
  },
  projects: [
    {
      id: 't1-proj-1',
      title: 'Interactive 3D Portfolio Showcase',
      description: 'Designed and built a WebGL-based portfolio hub rendering fluid animations and shaders. Reduced initial load times by 40% using assets chunking and lazy-loading textures.',
      technologies: 'React, Three.js, WebGL, Vite, GSAP'
    },
    {
      id: 't1-proj-2',
      title: 'Glassmorphic Design System',
      description: 'Created an open-source visual component library utilizing modern CSS backdrop-filters and Tailwind configurations, generating 5k+ GitHub stars.',
      technologies: 'React, TypeScript, CSS Modules, Storybook'
    }
  ],
  experience: [
    {
      id: 't1-exp-1',
      company: 'PixelForge Studios',
      role: 'Creative Developer',
      duration: 'Jun 2023 - Present',
      description: 'Partnered with design teams to translate branding guidelines into complex interactive features. Directed frontend codebase refactoring for client websites, elevating responsiveness and accessibility scores.'
    },
    {
      id: 't1-exp-2',
      company: 'VividWeb Agencies',
      role: 'Junior Frontend Developer',
      duration: 'Jul 2022 - May 2023',
      description: 'Developed and optimized custom React components for e-commerce layouts. Implemented fluid micro-interactions and hover effects that increased checkout page click-through rate by 18%.'
    }
  ],
  certifications: [
    'Certified UX Professional (NN/g)',
    'Advanced React Architecture (Frontend Masters)'
  ],
  achievements: [
    'Best Visual Design Award - Austin Digital Creatives 2024',
    'Featured Speaker at CreativeDev Meetup (WebGL & Animation)'
  ],
  languages: ['English (Native)', 'French (Conversational)'],
  interests: ['Generative Art', 'Mechanical Keyboards', 'Digital Photography']
};
