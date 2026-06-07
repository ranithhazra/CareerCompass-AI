import type { ResumeData } from '../types/types';

export const INITIAL_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe'
  },
  education: [
    {
      id: 'edu-1',
      degree: 'M.S. in Computer Science',
      college: 'Stanford University',
      cgpa: '3.92',
      graduationYear: '2025'
    },
    {
      id: 'edu-2',
      degree: 'B.S. in Software Engineering',
      college: 'UC Berkeley',
      cgpa: '3.85',
      graduationYear: '2023'
    }
  ],
  skills: {
    technical: ['React', 'TypeScript', 'Node.js', 'Python', 'Go', 'Docker', 'Kubernetes', 'GraphQL', 'PostgreSQL'],
    soft: ['Leadership', 'Problem Solving', 'Public Speaking', 'Cross-functional Collaboration', 'Mentorship']
  },
  projects: [
    {
      id: 'proj-1',
      title: 'AI Portfolio Optimizer',
      description: 'Built a real-time portfolio rebalancer using Python and React. Integrated machine learning algorithms to predict asset weight optimizations, reducing risk metrics by 12% in backtests.',
      technologies: 'Python, React, FastAPI, scikit-learn, TailwindCSS'
    },
    {
      id: 'proj-2',
      title: 'Distributed Chat Engine',
      description: 'Engineered a highly available real-time chat application handling over 10k concurrent WebSockets connections. Utilized Go, Redis Pub/Sub, and Docker cluster deployments.',
      technologies: 'Go, WebSockets, Redis, Docker, PostgreSQL'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'InnovateTech Solutions',
      role: 'Senior Software Engineer Intern',
      duration: 'May 2024 - Present',
      description: 'Led a team of 3 interns to design and launch an internal developer portal, boosting deployment speed by 25%. Refactored legacy monolithic API components into decoupled Node.js microservices.'
    },
    {
      id: 'exp-2',
      company: 'CloudScale Corp',
      role: 'Full Stack Engineer Intern',
      duration: 'Jun 2023 - Sep 2023',
      description: 'Implemented serverless AWS Lambda backend handlers for data ingestion pipelines. Optimized client-side React rendering performance, improving Lighthouse score from 68 to 94.'
    }
  ],
  certifications: [
    'AWS Certified Solutions Architect – Associate',
    'Certified Kubernetes Administrator (CKA)'
  ],
  achievements: [
    '1st Place Winner - Stanford Hackathon 2024 (Out of 120 teams)',
    'Recipient of Academic Excellence Scholarship, UC Berkeley'
  ],
  languages: ['English (Native)', 'Spanish (Conversational)']
};
