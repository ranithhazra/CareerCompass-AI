export interface CompanyProfile {
  name: string;
  tier: 1 | 2;
  minATS: number;
  recommendedReadiness: number;
  requiredSkills: string[];
  preferredSkills: string[];
}

export const COMPANY_DATABASE: CompanyProfile[] = [
  {
    name: 'TCS',
    tier: 1,
    minATS: 60,
    recommendedReadiness: 60,
    requiredSkills: ['Java', 'Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    preferredSkills: ['Git', 'React', 'Node.js', 'Excel']
  },
  {
    name: 'Infosys',
    tier: 1,
    minATS: 60,
    recommendedReadiness: 60,
    requiredSkills: ['Java', 'Python', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    preferredSkills: ['Angular', 'Docker', 'REST APIs', 'Cloud']
  },
  {
    name: 'Wipro',
    tier: 1,
    minATS: 60,
    recommendedReadiness: 60,
    requiredSkills: ['Java', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    preferredSkills: ['Git', 'Vite', 'Excel', 'Cloud']
  },
  {
    name: 'Cognizant',
    tier: 1,
    minATS: 65,
    recommendedReadiness: 65,
    requiredSkills: ['Java', 'Python', 'SQL', 'JavaScript', 'React', 'HTML', 'CSS'],
    preferredSkills: ['Spring Boot', 'TypeScript', 'Git', 'REST APIs']
  },
  {
    name: 'Capgemini',
    tier: 1,
    minATS: 65,
    recommendedReadiness: 65,
    requiredSkills: ['Java', 'Python', 'SQL', 'JavaScript', 'React', 'Git'],
    preferredSkills: ['TypeScript', 'Angular', 'Docker', 'AWS']
  },
  {
    name: 'HCL',
    tier: 1,
    minATS: 60,
    recommendedReadiness: 60,
    requiredSkills: ['C++', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    preferredSkills: ['Linux', 'Bash', 'Git', 'Excel']
  },
  {
    name: 'Tech Mahindra',
    tier: 1,
    minATS: 60,
    recommendedReadiness: 60,
    requiredSkills: ['Java', 'Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    preferredSkills: ['Git', 'REST APIs', 'Excel', 'Docker']
  },
  {
    name: 'Accenture',
    tier: 2,
    minATS: 70,
    recommendedReadiness: 70,
    requiredSkills: ['Python', 'SQL', 'React', 'Node.js', 'Git', 'REST APIs'],
    preferredSkills: ['TypeScript', 'Docker', 'AWS', 'Kubernetes', 'CI/CD']
  },
  {
    name: 'Deloitte',
    tier: 2,
    minATS: 70,
    recommendedReadiness: 70,
    requiredSkills: ['SQL', 'Python', 'Excel', 'Tableau', 'Power BI', 'Statistics'],
    preferredSkills: ['Data Visualization', 'Data Cleaning', 'Pandas', 'Git']
  },
  {
    name: 'IBM',
    tier: 2,
    minATS: 75,
    recommendedReadiness: 75,
    requiredSkills: ['Python', 'SQL', 'Docker', 'Kubernetes', 'Git', 'Linux'],
    preferredSkills: ['Machine Learning', 'Go', 'AWS', 'Terraform', 'REST APIs']
  }
];
