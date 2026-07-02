export interface Education {
  id: string;
  degree: string;
  college: string;
  cgpa: string;
  graduationYear: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  skills: {
    technical: string[];
    soft: string[];
  };
  projects: Project[];
  experience: Experience[];
  certifications: string[];
  achievements: string[];
  languages: string[];
  interests?: string[];
}

export type ThemeType = 'modern' | 'corporate' | 'professional';
