// Predefined role dictionary mapping standard roles to target technical skills
export const ROLE_LIBRARY: Record<string, string[]> = {
  'Frontend Developer': [
    'React', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Next.js', 'TailwindCSS', 'Redux', 'Vite', 'Sass', 'REST APIs', 'Git'
  ],
  'Backend Developer': [
    'Node.js', 'Express', 'Python', 'Go', 'PostgreSQL', 'MongoDB', 'SQL', 'GraphQL', 'REST APIs', 'Docker', 'Git', 'Redis'
  ],
  'Full Stack Developer': [
    'React', 'Node.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL', 'MongoDB', 'Docker', 'Git', 'REST APIs'
  ],
  'Data Analyst': [
    'SQL', 'Python', 'Tableau', 'Power BI', 'Excel', 'Pandas', 'NumPy', 'Statistics', 'Data Visualization', 'Data Cleaning'
  ],
  'Data Scientist': [
    'Python', 'Machine Learning', 'Deep Learning', 'SQL', 'scikit-learn', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Statistics'
  ],
  'UI/UX Designer': [
    'Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'UI Design', 'Interaction Design', 'Visual Design', 'HTML', 'CSS'
  ],
  'Cybersecurity Analyst': [
    'Network Security', 'Cryptography', 'Firewall', 'Linux', 'Wireshark', 'Penetration Testing', 'IAM', 'OWASP', 'Threat Analysis'
  ],
  'Cloud Engineer': [
    'AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes', 'Docker', 'Cloud Security', 'IAM', 'S3', 'EC2'
  ],
  'DevOps Engineer': [
    'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Terraform', 'Linux', 'Bash', 'Prometheus', 'Grafana', 'AWS'
  ]
};

// All lower-cased keywords for regex dictionary matching inside pasted job descriptions
export const TECH_KEYWORD_DICTIONARY = [
  'react', 'vue', 'angular', 'next.js', 'typescript', 'javascript', 'html', 'css', 'tailwind', 'sass', 'redux', 'vite',
  'node.js', 'express', 'python', 'go', 'golang', 'java', 'rust', 'ruby', 'php', 'django', 'fastapi', 'spring boot',
  'postgresql', 'mongodb', 'mysql', 'sqlite', 'redis', 'graphql', 'rest', 'api', 'apis', 'rest apis',
  'docker', 'kubernetes', 'aws', 'gcp', 'azure', 'terraform', 'ansible', 'jenkins', 'ci/cd', 'github actions',
  'git', 'linux', 'bash', 'prometheus', 'grafana', 'figma', 'sketch', 'wireframing', 'prototyping',
  'tableau', 'power bi', 'excel', 'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'machine learning',
  'deep learning', 'statistics', 'wireshark', 'firewall', 'cryptography', 'cybersecurity', 'penetration testing',
  'user research', 'ui design', 'interaction design', 'visual design', 'network security', 'threat analysis',
  'iam', 'owasp', 'cloud security', 's3', 'ec2'
];

// Career Roadmap Phase Skill Mapping
export const ROLE_PHASE_SKILLS: Record<string, { fundamentals: string[]; core: string[]; advanced: string[] }> = {
  'Frontend Developer': {
    fundamentals: ['HTML', 'CSS', 'JavaScript', 'Git'],
    core: ['React', 'TypeScript', 'Vite', 'REST APIs'],
    advanced: ['Next.js', 'TailwindCSS', 'Redux', 'Sass']
  },
  'Backend Developer': {
    fundamentals: ['Python', 'SQL', 'Git'],
    core: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    advanced: ['Go', 'MongoDB', 'GraphQL', 'Docker', 'Redis']
  },
  'Full Stack Developer': {
    fundamentals: ['HTML', 'CSS', 'JavaScript', 'Git'],
    core: ['React', 'Node.js', 'TypeScript', 'REST APIs'],
    advanced: ['PostgreSQL', 'MongoDB', 'Docker']
  },
  'Data Analyst': {
    fundamentals: ['Excel', 'SQL', 'Statistics'],
    core: ['Python', 'Pandas', 'NumPy'],
    advanced: ['Tableau', 'Power BI', 'Data Visualization', 'Data Cleaning']
  },
  'Data Scientist': {
    fundamentals: ['Python', 'SQL', 'Statistics', 'Pandas', 'NumPy'],
    core: ['Machine Learning', 'scikit-learn', 'Data Visualization'],
    advanced: ['Deep Learning', 'TensorFlow', 'PyTorch']
  },
  'UI/UX Designer': {
    fundamentals: ['HTML', 'CSS', 'Visual Design'],
    core: ['Figma', 'Adobe XD', 'UI Design'],
    advanced: ['Wireframing', 'Prototyping', 'User Research', 'Interaction Design']
  },
  'Cybersecurity Analyst': {
    fundamentals: ['Linux', 'Network Security', 'Cryptography'],
    core: ['Firewall', 'Wireshark', 'IAM'],
    advanced: ['Penetration Testing', 'OWASP', 'Threat Analysis']
  },
  'Cloud Engineer': {
    fundamentals: ['Docker', 'Linux', 'Cloud Security'],
    core: ['AWS', 'Azure', 'GCP', 'S3', 'EC2'],
    advanced: ['Terraform', 'Kubernetes', 'IAM']
  },
  'DevOps Engineer': {
    fundamentals: ['Linux', 'Bash', 'Git'],
    core: ['Docker', 'CI/CD', 'GitHub Actions', 'Jenkins'],
    advanced: ['Kubernetes', 'Terraform', 'Prometheus', 'Grafana', 'AWS']
  }
};
