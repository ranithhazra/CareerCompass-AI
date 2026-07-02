import type { ResumeData } from '../../types/types';

export const template2: ResumeData = {
  personalInfo: {
    fullName: 'Sarah Jenkins',
    email: 'sjenkins.ops@corpglobal.com',
    phone: '+1 (555) 901-2345',
    location: 'Chicago, IL',
    linkedin: 'linkedin.com/in/sarah-jenkins-ops',
    github: 'github.com/sjenkins-ops',
    summary: 'Results-driven Operations Director with 10+ years of leadership in orchestrating workflow optimization, scaling enterprise logistics, and leading multi-million dollar capital expenditure projects.'
  },
  education: [
    {
      id: 't2-edu-1',
      degree: 'M.B.A. in Operations & Strategy',
      college: 'Northwestern University (Kellogg)',
      cgpa: '3.88',
      graduationYear: '2016'
    },
    {
      id: 't2-edu-2',
      degree: 'B.S. in Industrial Engineering',
      college: 'Purdue University',
      cgpa: '3.75',
      graduationYear: '2013'
    }
  ],
  skills: {
    technical: ['Six Sigma Black Belt', 'SAP ERP', 'Process Mapping', 'SQL', 'Microsoft Visio', 'Lean Operations', 'Financial Modeling', 'Tableau'],
    soft: ['Strategic Leadership', 'Stakeholder Management', 'Negotiation', 'Crisis Management', 'Executive Communication']
  },
  projects: [
    {
      id: 't2-proj-1',
      title: 'Global Supply Chain Overhaul',
      description: 'Headed the consolidation of 4 regional shipping hubs into a single unified logistics node. Implemented automated tracking workflows that reduced delivery cycle times by 32%.',
      technologies: 'Lean Methodology, SAP, Visio, Tableau'
    },
    {
      id: 't2-proj-2',
      title: 'Enterprise Cost Mitigation Initiative',
      description: 'Designed and executed a structural spending audit across operations departments, successfully eliminating $1.2M in annual operational redundancies.',
      technologies: 'Financial Auditing, SQL, Excel Modeling'
    }
  ],
  experience: [
    {
      id: 't2-exp-1',
      company: 'Apex Global Logistics',
      role: 'Director of Operations',
      duration: 'Mar 2021 - Present',
      description: 'Supervise a cross-functional department of 45+ employees across logistics, facilities, and procurement. Oversee a $12M operating budget and report directly to the Chief Operating Officer.'
    },
    {
      id: 't2-exp-2',
      company: 'Vanguard Enterprise Group',
      role: 'Senior Operations Manager',
      duration: 'Sep 2016 - Feb 2021',
      description: 'Managed warehouse automation integrations that boosted picking throughput by 22%. Led continuous improvement programs utilizing DMAIC methods, saving $450k in yearly rework costs.'
    }
  ],
  certifications: [
    'Lean Six Sigma Black Belt Certification (IASSC)',
    'Project Management Professional (PMP)'
  ],
  achievements: [
    'Excellence in Enterprise Leadership Award 2023 - Apex Global',
    'Published in Modern Logistics Journal: "Scaling Warehouse Throughput"'
  ],
  languages: ['English (Native)', 'German (Conversational)'],
  interests: ['Corporate Governance', 'Marathon Training', 'Sailing']
};
