import type { ResumeData } from '../../types/types';

export interface ATSAnalysisResult {
  totalScore: number;
  classification: 'Excellent' | 'Good' | 'Average' | 'Needs Improvement';
  categoryScores: {
    personalInfo: number;
    education: number;
    experience: number;
    projects: number;
    technicalSkills: number;
    softSkills: number;
    certifications: number;
    achievements: number;
  };
  maxCategoryScores: {
    personalInfo: number;
    education: number;
    experience: number;
    projects: number;
    technicalSkills: number;
    softSkills: number;
    certifications: number;
    achievements: number;
  };
  strengths: string[];
  suggestions: string[];
}

/**
 * Evaluates the ResumeData and calculates a detailed ATS scorecard out of 100.
 * Returns the final score, category breakdowns, strengths, and recommendations.
 */
export const calculateATSScore = (data: ResumeData): ATSAnalysisResult => {
  const strengths: string[] = [];
  const suggestions: string[] = [];

  const maxCategoryScores = {
    personalInfo: 15,
    education: 15,
    experience: 20,
    projects: 15,
    technicalSkills: 15,
    softSkills: 10,
    certifications: 5,
    achievements: 5,
  };

  // 1. Personal Info Evaluation (15 points max)
  let personalInfoScore = 0;
  if (data.personalInfo.fullName.trim()) personalInfoScore += 3;
  if (data.personalInfo.email.trim() && data.personalInfo.email.includes('@')) personalInfoScore += 3;
  if (data.personalInfo.phone.trim()) personalInfoScore += 3;
  if (data.personalInfo.location.trim()) personalInfoScore += 2;
  if (data.personalInfo.linkedin.trim().toLowerCase().includes('linkedin')) personalInfoScore += 2;
  if (data.personalInfo.github.trim().toLowerCase().includes('github')) personalInfoScore += 2;

  if (personalInfoScore === 15) {
    strengths.push('Contact Information: Completed all essential contacts, LinkedIn profile, and GitHub developer details.');
  } else {
    if (!data.personalInfo.linkedin.trim() || !data.personalInfo.linkedin.toLowerCase().includes('linkedin')) {
      suggestions.push('Contact Information: Add your professional LinkedIn profile URL to improve professional outreach.');
    }
    if (!data.personalInfo.github.trim() || !data.personalInfo.github.toLowerCase().includes('github')) {
      suggestions.push('Contact Information: Add your GitHub profile URL to showcase your developer code footprint.');
    }
    if (personalInfoScore < 10) {
      suggestions.push('Contact Information: Ensure your full name, phone number, and location are fully specified.');
    }
  }

  // 2. Education Evaluation (15 points max)
  let educationScore = 0;
  const edCount = data.education.length;
  if (edCount > 0) {
    educationScore += 10;
    if (edCount >= 2) educationScore += 5; // Multi-degree check
    
    // Check for empty fields
    const missingEdFields = data.education.some(edu => !edu.degree.trim() || !edu.college.trim() || !edu.graduationYear.trim());
    if (missingEdFields) {
      educationScore = Math.max(5, educationScore - 5);
      suggestions.push('Education Section: Complete degree titles, university names, or graduation years on educational listings.');
    } else {
      strengths.push('Education Section: Specified accredited degree accomplishments and university records.');
    }
  } else {
    suggestions.push('Education Section: Add your academic history (undergraduate degree, bootcamps, or secondary schooling).');
  }

  // 3. Work Experience Evaluation (20 points max)
  let experienceScore = 0;
  const expCount = data.experience.length;
  if (expCount > 0) {
    experienceScore += 12;
    if (expCount >= 2) experienceScore += 8;

    // Check for short descriptions or empty roles
    const shortExpDescriptions = data.experience.some(exp => exp.description.trim().length < 80);
    const emptyJobFields = data.experience.some(exp => !exp.company.trim() || !exp.role.trim() || !exp.duration.trim());

    if (emptyJobFields) {
      experienceScore = Math.max(5, experienceScore - 7);
      suggestions.push('Work History: Ensure company name, job role, and duration dates are completed on all listings.');
    }
    if (shortExpDescriptions) {
      experienceScore = Math.max(5, experienceScore - 5);
      suggestions.push('Work History: Expand role descriptions to at least 80 characters. Detail key projects, tools, and impacts.');
    }

    if (!emptyJobFields && !shortExpDescriptions) {
      strengths.push('Work History: Multiple professional or freelance roles detailed with rich descriptions.');
    }
  } else {
    suggestions.push('Work History: Add developer internships, freelance contracts, or technical employment history.');
  }

  // 4. Projects Evaluation (15 points max)
  let projectsScore = 0;
  const projCount = data.projects.length;
  if (projCount > 0) {
    projectsScore += 10;
    if (projCount >= 2) projectsScore += 5;

    const emptyProjFields = data.projects.some(proj => !proj.title.trim() || !proj.description.trim());
    const shortProjDesc = data.projects.some(proj => proj.description.trim().length < 60);
    const missingProjTech = data.projects.some(proj => !proj.technologies.trim());

    if (emptyProjFields) {
      projectsScore = Math.max(3, projectsScore - 5);
      suggestions.push('Projects: Provide titles and descriptions for all software portfolio projects.');
    }
    if (shortProjDesc) {
      projectsScore = Math.max(3, projectsScore - 3);
      suggestions.push('Projects: Expand project descriptions to at least 60 characters explaining what you built.');
    }
    if (missingProjTech) {
      projectsScore = Math.max(3, projectsScore - 3);
      suggestions.push('Projects: List the exact technology stack tags (e.g. React, Node.js) used on all projects.');
    }

    if (!emptyProjFields && !shortProjDesc && !missingProjTech) {
      strengths.push('Projects: Detailed software portfolios documented with technologies and summaries.');
    }
  } else {
    suggestions.push('Projects: List 1-2 major software build projects demonstrating coding and architecture skills.');
  }

  // 5. Technical Skills (15 points max)
  let technicalSkillsScore = 0;
  const techCount = data.skills.technical.length;
  if (techCount > 0) {
    if (techCount >= 8) {
      technicalSkillsScore = 15;
      strengths.push('Technical Skills: High keyword density with 8+ key programming tools, databases, or frameworks.');
    } else if (techCount >= 4) {
      technicalSkillsScore = 10;
      strengths.push('Technical Skills: Moderate keyword density with 4-7 primary technical skills.');
      suggestions.push('Technical Skills: Add more core libraries or frameworks you study to increase indexing potential.');
    } else {
      technicalSkillsScore = 5;
      suggestions.push('Technical Skills: Add at least 4-5 programming language or developer tools tags.');
    }
  } else {
    suggestions.push('Technical Skills: List technical skills (e.g., JavaScript, Python, PostgreSQL, Git).');
  }

  // 6. Soft Skills (10 points max)
  let softSkillsScore = 0;
  const softCount = data.skills.soft.length;
  if (softCount > 0) {
    if (softCount >= 3) {
      softSkillsScore = 10;
      strengths.push('Soft Skills: Included 3+ collaborative communication or agile team skills.');
    } else {
      softSkillsScore = 5;
      suggestions.push('Soft Skills: Add 2-3 interpersonal or management skills (e.g. Agile, Teamwork, Leadership).');
    }
  } else {
    suggestions.push('Soft Skills: List soft skills to demonstrate team compatibility.');
  }

  // 7. Certifications (5 points max)
  const certificationsScore = data.certifications.length > 0 ? 5 : 0;
  if (certificationsScore > 0) {
    strengths.push('Certifications: Listed professional credentials to validate study focus.');
  } else {
    suggestions.push('Certifications: Add developer credentials (e.g. AWS, Scrum Master, freeCodeCamp) to verify skills.');
  }

  // 8. Achievements (5 points max)
  const achievementsScore = data.achievements.length > 0 ? 5 : 0;
  if (achievementsScore > 0) {
    strengths.push('Achievements: Included honors, awards, or hackathon standings.');
  } else {
    suggestions.push('Achievements: List competitive coding awards, scholarship honors, or academic accomplishments.');
  }

  // Combine Scores
  const totalScore = Math.max(0, Math.min(100, Math.round(
    personalInfoScore +
    educationScore +
    experienceScore +
    projectsScore +
    technicalSkillsScore +
    softSkillsScore +
    certificationsScore +
    achievementsScore
  )));

  let classification: 'Excellent' | 'Good' | 'Average' | 'Needs Improvement';
  if (totalScore >= 90) {
    classification = 'Excellent';
  } else if (totalScore >= 75) {
    classification = 'Good';
  } else if (totalScore >= 60) {
    classification = 'Average';
  } else {
    classification = 'Needs Improvement';
  }

  return {
    totalScore,
    classification,
    categoryScores: {
      personalInfo: personalInfoScore,
      education: educationScore,
      experience: experienceScore,
      projects: projectsScore,
      technicalSkills: technicalSkillsScore,
      softSkills: softSkillsScore,
      certifications: certificationsScore,
      achievements: achievementsScore,
    },
    maxCategoryScores,
    strengths,
    suggestions,
  };
};
