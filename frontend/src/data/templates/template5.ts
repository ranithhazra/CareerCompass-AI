import type { ResumeData } from '../../types/types';

export const template5: ResumeData = {
  personalInfo: {
    fullName: 'Diana Prince',
    email: 'diana.prince@strategicgrowth.com',
    phone: '+1 (555) 890-1234',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/diana-prince-strategy',
    github: 'github.com/dianaprince-strategy',
    summary: 'A visionary Product Strategist and Manager with 7+ years of experience aligning user research, technical roadmaps, and commercial goals to ship high-impact B2B SaaS products.'
  },
  education: [
    {
      id: 't5-edu-1',
      degree: 'M.S. in Management & Technology',
      college: 'New York University',
      cgpa: '3.86',
      graduationYear: '2019'
    },
    {
      id: 't5-edu-2',
      degree: 'B.S. in Economics & Business Administration',
      college: 'Boston University',
      cgpa: '3.78',
      graduationYear: '2017'
    }
  ],
  skills: {
    technical: ['Product Roadmap', 'User Persona Research', 'A/B Testing', 'Amplitude', 'Jira', 'SQL', 'Market Analysis', 'Figma', 'Agile/Scrum'],
    soft: ['Strategic Vision', 'Cross-functional Alignment', 'Analytical Thinking', 'Storytelling', 'Mentorship']
  },
  projects: [
    {
      id: 't5-proj-1',
      title: 'Customer Analytics Portal Launch',
      description: 'Defined the end-to-end product requirements and GTM strategy for a customer self-serve metrics dashboard, achieving $2.4M in ARR within the first two quarters of launch.',
      technologies: 'Amplitude, Jira, Mixpanel, SQL'
    },
    {
      id: 't5-proj-2',
      title: 'Interactive Onboarding Flow redesign',
      description: 'Led cross-functional design sprints to rebuild the initial app onboarding funnel, resulting in a 45% increase in user activation rates.',
      technologies: 'Figma, User Testing, Hotjar'
    }
  ],
  experience: [
    {
      id: 't5-exp-1',
      company: 'GrowthForge Technologies',
      role: 'Lead Product Strategist',
      duration: 'Oct 2021 - Present',
      description: 'Direct a team of 4 product managers managing core SaaS features. Collaborated with VP of Engineering to prioritize a 12-month product feature roadmap.'
    },
    {
      id: 't5-exp-2',
      company: 'Innovate B2B Systems',
      role: 'Senior Product Manager',
      duration: 'Jul 2019 - Sep 2021',
      description: 'Owned the onboarding experience. Ran quarterly user interviews and defined epic specifications that decreased integration dropoff by 30%.'
    }
  ],
  certifications: [
    'Certified Scrum Product Owner (CSPO)',
    'Pragmatic Institute Certified (Product Management)'
  ],
  achievements: [
    'Best Product Innovation Award 2024 - GrowthForge',
    'Mentor at Women in Tech (NY Chapter)'
  ],
  languages: ['English (Native)', 'Spanish (Fluent)'],
  interests: ['Design Thinking Research', 'Ancient History', 'Tennis']
};
