import type { ResumeData } from '../../types/types';

export const template3: ResumeData = {
  personalInfo: {
    fullName: 'Marcus Chen',
    email: 'marcus.chen@cognitivesystems.ai',
    phone: '+1 (555) 789-0123',
    location: 'San Jose, CA',
    linkedin: 'linkedin.com/in/marcus-chen-ai',
    github: 'github.com/marcuschen-ai',
    summary: 'A dedicated Machine Learning Researcher and System Architect with 5+ years of experience training large-scale deep neural networks, publishing peer-reviewed research, and deploying real-time vision pipelines.'
  },
  education: [
    {
      id: 't3-edu-1',
      degree: 'Ph.D. in Computer Science (Specialization in Deep Learning)',
      college: 'UC Berkeley',
      cgpa: '3.96',
      graduationYear: '2021'
    },
    {
      id: 't3-edu-2',
      degree: 'B.S. in Computer Science & Mathematics',
      college: 'Carnegie Mellon University',
      cgpa: '3.91',
      graduationYear: '2016'
    }
  ],
  skills: {
    technical: ['Python', 'PyTorch', 'TensorFlow', 'C++', 'CUDA', 'Docker', 'Kubernetes', 'Hugging Face', 'AWS (SageMaker)', 'Git'],
    soft: ['Research Methodology', 'Technical Mentorship', 'Scientific Writing', 'Mathematical Modeling', 'Agile Collaboration']
  },
  projects: [
    {
      id: 't3-proj-1',
      title: 'Ultra-Fast Latency Object Detector',
      description: 'Developed a custom YOLO-variant convolutional architecture optimized for edge devices. Achieved a inference speed increase of 2.5x with less than a 1.2% drop in mAP score.',
      technologies: 'PyTorch, TensorRT, C++, CUDA, Python'
    },
    {
      id: 't3-proj-2',
      title: 'Decoupled Contextual Transformer',
      description: 'Authored and trained an attention-based encoder architecture for multi-turn semantic dialogues, improving factual consistency by 19% in benchmark reviews.',
      technologies: 'PyTorch, Transformers, Hugging Face, Ray Tune'
    }
  ],
  experience: [
    {
      id: 't3-exp-1',
      company: 'Cognitive Systems Lab',
      role: 'Senior AI Research Scientist',
      duration: 'Nov 2022 - Present',
      description: 'Lead research initiatives in generative computer vision frameworks. Supervise 4 junior ML engineers and coordinate cloud cluster GPU training resources (budgeted at $1.5M/year).'
    },
    {
      id: 't3-exp-2',
      company: 'NeuralFlow Technology',
      role: 'Machine Learning Engineer',
      duration: 'Oct 2021 - Oct 2022',
      description: 'Optimized cloud deployment endpoints for NLP models. Designed real-time batching strategies for GPU server clusters that decreased query latency bottlenecks by 35%.'
    }
  ],
  certifications: [
    'NVIDIA DLI Certificate in CUDA C/C++',
    'AWS Certified Machine Learning – Specialty'
  ],
  achievements: [
    'First Author Paper accepted at NeurIPS 2023 ("Sparse Attention Architectures")',
    'Winner of ACM Intercollegiate Programming Contest (Regional Division) 2015'
  ],
  languages: ['English (Native)', 'Mandarin (Bilingual)'],
  interests: ['High-Performance Computing', 'Chess Theory', 'Backpacking']
};
