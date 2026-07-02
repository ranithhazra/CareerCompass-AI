import type { ResumeData } from '../../types/types';

export const template4: ResumeData = {
  personalInfo: {
    fullName: 'Aria Patel',
    email: 'aria.patel@cloudscale.net',
    phone: '+1 (555) 678-9012',
    location: 'Seattle, WA',
    linkedin: 'linkedin.com/in/aria-patel-cloud',
    github: 'github.com/ariapatel-cloud',
    summary: 'Solutions-driven Cloud Architect with 8+ years of expertise designing secure, fault-tolerant multi-cloud environments, automating massive infrastructure deployments, and reducing hosting spend.'
  },
  education: [
    {
      id: 't4-edu-1',
      degree: 'M.S. in Software Engineering',
      college: 'University of Washington',
      cgpa: '3.89',
      graduationYear: '2018'
    },
    {
      id: 't4-edu-2',
      degree: 'B.S. in Computer Science',
      college: 'Georgia Institute of Technology',
      cgpa: '3.82',
      graduationYear: '2015'
    }
  ],
  skills: {
    technical: ['AWS', 'Microsoft Azure', 'Terraform', 'Kubernetes', 'Docker', 'Go', 'Python', 'Prometheus', 'Grafana', 'CI/CD (GitHub Actions)', 'Ansible'],
    soft: ['Cloud Governance', 'Technical Advisory', 'Problem Management', 'Cross-team Training', 'Cost Analysis']
  },
  projects: [
    {
      id: 't4-proj-1',
      title: 'Kubernetes Multi-Region Migration',
      description: 'Architected and executed the zero-downtime migration of a legacy retail catalog to a federated, multi-region EKS cluster. Improved uptime SLA from 99.9% to 99.99%.',
      technologies: 'Terraform, Kubernetes, Go, AWS, Helm'
    },
    {
      id: 't4-proj-2',
      title: 'GitOps Continuous Deployment Pipeline',
      description: 'Built a declarative continuous deployment pipeline triggering deployments automatically based on Git commits, reducing integration errors by 50%.',
      technologies: 'ArgoCD, GitHub Actions, Docker, Shell Scripting'
    }
  ],
  experience: [
    {
      id: 't4-exp-1',
      company: 'CloudScale Consulting',
      role: 'Principal Cloud Architect',
      duration: 'Jan 2022 - Present',
      description: 'Design cloud native migration pathways for Fortune 500 customers. Reduced customer infrastructure spend by an average of 25% through smart autoscale policies and serverless designs.'
    },
    {
      id: 't4-exp-2',
      company: 'AppDynamics Systems',
      role: 'Senior DevOps Engineer',
      duration: 'Sep 2018 - Dec 2021',
      description: 'Maintained cloud infrastructure environments across 5 regions. Implemented monitoring dashboards and automated warning thresholds that decreased system incident response times by 30%.'
    }
  ],
  certifications: [
    'AWS Certified Solutions Architect – Professional',
    'HashiCorp Certified: Terraform Associate',
    'Certified Kubernetes Administrator (CKA)'
  ],
  achievements: [
    'Speaker at AWS re:Invent 2023 on "Multi-Region Cluster Federation"',
    'Recognized as Employee of the Year 2020 at AppDynamics Systems'
  ],
  languages: ['English (Native)', 'Hindi (Fluent)', 'Gujarati (Conversational)'],
  interests: ['DevOps Community Mentoring', 'IoT Systems', 'Photography']
};
