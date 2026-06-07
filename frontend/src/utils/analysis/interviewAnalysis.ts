import type { ResumeData } from '../../types/types';
import { ROLE_LIBRARY } from '../../data/roleLibrary';
import { TECHNICAL_QUESTIONS_LIBRARY } from '../../data/questionBank';

export interface InterviewQuestion {
  question: string;
  category: 'hr' | 'technical' | 'project';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  answerGuidelines: string;
  tips: string;
}

export interface InterviewPrepResult {
  roleName: string;
  readinessScore: number;
  classification: 'Interview Ready' | 'Strong Candidate' | 'Needs Practice' | 'Beginner';
  questions: InterviewQuestion[];
}

/**
 * Compiles a personalized, resume-aware bank of interview questions (HR, Tech, Project)
 * and calculates the Interview Readiness Score out of 100 with classifications.
 */
export const generateInterviewPrep = (
  data: ResumeData,
  selectedRole: string,
  atsScore: number,
  jobReadinessScore: number
): InterviewPrepResult => {
  const fullName = data.personalInfo.fullName.trim() || 'Candidate';
  const college = data.education.length > 0 ? data.education[0].college : 'your university';
  const majorProject = data.projects.length > 0 ? data.projects[0].title : 'your technical project';
  const majorProjectTech = data.projects.length > 0 ? data.projects[0].technologies : 'core tech stacks';

  // 1. Compile HR questions (Behavioral, personalized with resume details)
  const hrQuestions: InterviewQuestion[] = [
    {
      question: `Tell me about yourself, ${fullName}. Can you summarize your background, your education at ${college}, and what motivated you to pursue a career as a ${selectedRole}?`,
      category: 'hr',
      difficulty: 'Easy',
      answerGuidelines: 'Structure your response in three parts: Present (who you are, what you currently do), Past (what education and projects you gained), and Future (why you are passionate about this role and company). Keep it under 2 minutes.',
      tips: 'Do not repeat your resume line-by-line; tell a story. Connect your education directly to the needs of the selected career path.'
    },
    {
      question: `In your resume, you documented the project '${majorProject}' using ${majorProjectTech}. Can you describe a major conflict, challenge, or design decision you faced during its implementation and how you resolved it?`,
      category: 'hr',
      difficulty: 'Medium',
      answerGuidelines: 'Use the STAR method: Situation (describe the goal of the project), Task (what challenge or error occurred), Action (what specific technical actions you took to fix it), and Result (the successful outcome, quantified if possible).',
      tips: 'Focus on your personal contribution. Avoid saying "we did"; highlight your design decisions and problem-solving skills.'
    },
    {
      question: `How do you stay up-to-date with emerging technical skills? Your resume lists tools like ${data.skills.technical.slice(0, 3).join(', ') || 'modern libraries'}; how do you decide what technology to learn next?`,
      category: 'hr',
      difficulty: 'Easy',
      answerGuidelines: 'Discuss reading engineering blogs, building side projects, contributing to open-source, or completing online tutorials. Explain why you chose the latest tool (e.g., studying TypeScript to ensure compile-time code safety).',
      tips: 'Show passion and self-learning initiative. Hiring managers value curiosity and continuous learning over memorizing syntax.'
    },
    {
      question: `Why do you want to join our organization as a ${selectedRole}, and how does your development background align with our team's engineering culture?`,
      category: 'hr',
      difficulty: 'Medium',
      answerGuidelines: 'Link the company\'s products, values, or tech stack directly to your skills. Reference a project or work history item from your resume that shows you can deliver what they need.',
      tips: 'Do research on the company before the interview. Highlight that you can write clean, testable code and collaborate effectively.'
    }
  ];

  // 2. Fetch technical questions matching the chosen career path
  const rawTech = TECHNICAL_QUESTIONS_LIBRARY[selectedRole] || [];
  const techQuestions: InterviewQuestion[] = rawTech.map(q => ({
    ...q,
    category: 'technical' as const
  }));

  // 3. Compile Project-based questions dynamically from resume
  const projectQuestions: InterviewQuestion[] = [];
  if (data.projects.length > 0) {
    data.projects.slice(0, 3).forEach(project => {
      projectQuestions.push({
        question: `In your project '${project.title}', you chose to implement '${project.technologies}'. Explain your structural architecture design decisions, what state/data layer tradeoffs you navigated, and what you would improve in version 2.0.`,
        category: 'project',
        difficulty: 'Medium',
        answerGuidelines: `Explain the system design of '${project.title}'. Justify why you chose '${project.technologies}' over alternatives. Discuss data schemas, API routes, or component hierarchies. Mention what challenges you faced and how you overcame them.`,
        tips: 'Be prepared to defend your technology choices. Focus on scalability, security, page load speeds, or code cleanliness.'
      });
    });
  } else {
    // Fallback if no projects exist in resume
    projectQuestions.push({
      question: 'Can you describe a software project you built? What was the technical stack, how did you integrate components, and what did you learn from the deployment?',
      category: 'project',
      difficulty: 'Medium',
      answerGuidelines: 'Describe a project from coursework, a hackathon, or a self-study course. Explain the problem, your stack, your design tradeoffs, and the final result using the STAR method.',
      tips: 'Focus on database schemas, state management libraries, and what tradeoffs you made under constraints.'
    });
  }

  // 4. Calculate Interview Readiness Score
  // - ATS Score: 30%
  // - Job Readiness: 30%
  // - Technical Skill coverage against selected path: 30%
  // - Online Profile links: 10%
  const targetSkillsList = ROLE_LIBRARY[selectedRole] || [];
  let metSkillsCount = 0;
  if (targetSkillsList.length > 0) {
    const normalizedResume = data.skills.technical.map(s => s.toLowerCase().trim());
    targetSkillsList.forEach(skill => {
      const normSkill = skill.toLowerCase().trim();
      const hasSkill = normalizedResume.some(userSkill => 
        userSkill === normSkill || 
        userSkill.includes(normSkill) || 
        normSkill.includes(userSkill)
      );
      if (hasSkill) metSkillsCount++;
    });
  }

  const skillCoverage = targetSkillsList.length > 0 ? (metSkillsCount / targetSkillsList.length) * 100 : 100;

  const hasLinkedIn = data.personalInfo.linkedin.trim().toLowerCase().includes('linkedin') ? 100 : 0;
  const hasGitHub = data.personalInfo.github.trim().toLowerCase().includes('github') ? 100 : 0;

  const readinessScore = Math.max(0, Math.min(100, Math.round(
    atsScore * 0.3 + 
    jobReadinessScore * 0.3 + 
    skillCoverage * 0.3 + 
    (hasLinkedIn * 0.05 + hasGitHub * 0.05)
  )));

  let classification: 'Interview Ready' | 'Strong Candidate' | 'Needs Practice' | 'Beginner';
  if (readinessScore >= 90) {
    classification = 'Interview Ready';
  } else if (readinessScore >= 75) {
    classification = 'Strong Candidate';
  } else if (readinessScore >= 60) {
    classification = 'Needs Practice';
  } else {
    classification = 'Beginner';
  }

  return {
    roleName: selectedRole,
    readinessScore,
    classification,
    questions: [...hrQuestions, ...techQuestions, ...projectQuestions]
  };
};
