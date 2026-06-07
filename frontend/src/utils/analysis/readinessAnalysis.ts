import type { ResumeData } from '../../types/types';

export interface JobReadinessResult {
  totalScore: number;
  classification: 'Job Ready' | 'Nearly Ready' | 'Developing' | 'Beginner';
  categoryScores: {
    atsScore: number;
    technicalSkills: number;
    projects: number;
    experience: number;
    certifications: number;
  };
  maxCategoryScores: {
    atsScore: number;
    technicalSkills: number;
    projects: number;
    experience: number;
    certifications: number;
  };
  strengths: string[];
  missingAreas: string[];
  recommendations: string[];
}

/**
 * Computes the Job Readiness Scorecard out of 100 based on weighted metrics:
 * - ATS Score: 40%
 * - Technical Skills: 20%
 * - Projects: 15%
 * - Experience: 15%
 * - Certifications: 10%
 */
export const calculateJobReadiness = (data: ResumeData, atsScore: number): JobReadinessResult => {
  const strengths: string[] = [];
  const missingAreas: string[] = [];
  const recommendations: string[] = [];

  const maxCategoryScores = {
    atsScore: 40,
    technicalSkills: 20,
    projects: 15,
    experience: 15,
    certifications: 10,
  };

  // 1. ATS Score Contribution (40%)
  const atsContribution = Math.round((atsScore / 100) * 40);
  if (atsScore >= 80) {
    strengths.push('ATS Compliance: Your resume formats and parses exceptionally well for recruiters.');
  } else if (atsScore >= 60) {
    strengths.push('ATS Compliance: Standard layouts detected, but keyword densities can be optimized.');
    recommendations.push('Improve your ATS score to at least 75 points to boost formatting compliance.');
  } else {
    missingAreas.push('Low ATS Parsing Rating.');
    recommendations.push('Refactor resume sections, contacts, and descriptors in the Resume Builder to improve ATS score.');
  }

  // 2. Technical Skills Contribution (20%)
  let techSkillsScore = 0;
  const techSkillsCount = data.skills.technical.length;
  if (techSkillsCount >= 8) {
    techSkillsScore = 20;
    strengths.push('Developer Stack: Robust technical skills inventory with 8+ key tools.');
  } else if (techSkillsCount >= 4) {
    techSkillsScore = 12;
    strengths.push('Developer Stack: Healthy skills baseline with 4-7 tools.');
    recommendations.push('Add 2-3 more technical tools or libraries you are studying under Skills.');
  } else if (techSkillsCount > 0) {
    techSkillsScore = 6;
    missingAreas.push('Insufficient technical skill tags.');
    recommendations.push('Expand your Skills section by adding at least 4 primary programming languages or developer tools.');
  } else {
    techSkillsScore = 0;
    missingAreas.push('No technical skills listed.');
    recommendations.push('Define your technical stack in the Skills section of the Resume Builder.');
  }

  // 3. Projects Contribution (15%)
  let projectsScore = 0;
  const projectCount = data.projects.length;
  if (projectCount >= 2) {
    projectsScore = 15;
    strengths.push('Code Execution: Multiple portfolio projects demonstrate hands-on construction abilities.');
  } else if (projectCount === 1) {
    projectsScore = 10;
    strengths.push('Code Execution: Foundational project portfolio started with 1 item.');
    recommendations.push('Add another major project to demonstrate full-stack or system versatility.');
  } else {
    projectsScore = 0;
    missingAreas.push('No projects listed.');
    recommendations.push('List 1-2 major software projects demonstrating your hands-on coding ability.');
  }

  // 4. Experience Contribution (15%)
  let experienceScore = 0;
  const expCount = data.experience.length;
  if (expCount >= 2) {
    experienceScore = 15;
    strengths.push('Solid workplace exposure with multiple professional experiences.');
  } else if (expCount === 1) {
    experienceScore = 10;
    strengths.push('Professional work history started with 1 role listed.');
    recommendations.push('Add internships, tutoring, freelance, or assistant roles to expand work experience.');
  } else {
    experienceScore = 0;
    missingAreas.push('No professional work history listed.');
    recommendations.push('Add internships or developer roles under Work Experience to demonstrate professional readiness.');
  }

  // 5. Certifications Contribution (10%)
  let certsScore = 0;
  const certCount = data.certifications.length;
  if (certCount >= 2) {
    certsScore = 10;
    strengths.push('Multiple credentials listed, validating industry knowledge.');
  } else if (certCount === 1) {
    certsScore = 7;
    strengths.push('One professional certification listed.');
    recommendations.push('Gain another industry credential to boost your profile verification.');
  } else {
    certsScore = 0;
    missingAreas.push('No certifications listed.');
    recommendations.push('Earn industry credentials (AWS, Scrum, CKA) to validate your expertise.');
  }

  // Calculate Total Score
  const totalScore = Math.max(0, Math.min(100, Math.round(
    atsContribution +
    techSkillsScore +
    projectsScore +
    experienceScore +
    certsScore
  )));

  // Classification logic
  let classification: 'Job Ready' | 'Nearly Ready' | 'Developing' | 'Beginner';
  if (totalScore >= 90) {
    classification = 'Job Ready';
  } else if (totalScore >= 75) {
    classification = 'Nearly Ready';
  } else if (totalScore >= 60) {
    classification = 'Developing';
  } else {
    classification = 'Beginner';
  }

  return {
    totalScore,
    classification,
    categoryScores: {
      atsScore: atsContribution,
      technicalSkills: techSkillsScore,
      projects: projectsScore,
      experience: experienceScore,
      certifications: certsScore,
    },
    maxCategoryScores,
    strengths,
    missingAreas,
    recommendations,
  };
};
