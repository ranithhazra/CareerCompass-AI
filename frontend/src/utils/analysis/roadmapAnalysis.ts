import type { ResumeData } from '../../types/types';
import { ROLE_PHASE_SKILLS } from '../../data/roleLibrary';
import { calculateATSScore } from './atsAnalysis';

export interface RoadmapPhase {
  phaseId: number;
  title: string;
  description: string;
  skills: string[];
  completed: string[];
  missing: string[];
  progress: number;
  status: 'completed' | 'in_progress' | 'locked';
}

export interface CareerRoadmapResult {
  roleName: string;
  overallProgress: number;
  phases: RoadmapPhase[];
  nextBestAction: {
    milestone: string;
    description: string;
    impact: {
      atsScore: string;
      jobReadiness: string;
      careerMatch: string;
    };
  };
}

/**
 * Generates a comprehensive, 6-phase Career Roadmap based on the user's
 * current ResumeData, ATS score, Job Readiness, and Technical Skill matching.
 */
export const generateCareerRoadmap = (
  data: ResumeData,
  selectedRole: string
): CareerRoadmapResult => {
  const roleSkills = ROLE_PHASE_SKILLS[selectedRole] || { fundamentals: [], core: [], advanced: [] };
  const userTechnicalSkills = data.skills.technical;

  // Helper function to check skill inclusion (lenient containment match)
  const evaluateSkillsList = (target: string[]) => {
    const completed: string[] = [];
    const missing: string[] = [];
    const normalizedResume = userTechnicalSkills.map(s => s.toLowerCase().trim());

    target.forEach(skill => {
      const normSkill = skill.toLowerCase().trim();
      const hasSkill = normalizedResume.some(userSkill => 
        userSkill === normSkill || 
        userSkill.includes(normSkill) || 
        normSkill.includes(userSkill)
      );
      if (hasSkill) {
        completed.push(skill);
      } else {
        missing.push(skill);
      }
    });

    return { completed, missing };
  };

  // Phase 1: Fundamentals
  const p1Skills = evaluateSkillsList(roleSkills.fundamentals);
  const p1Progress = roleSkills.fundamentals.length > 0 
    ? Math.round((p1Skills.completed.length / roleSkills.fundamentals.length) * 100) 
    : 100;
  
  // Phase 2: Core Skills
  const p2Skills = evaluateSkillsList(roleSkills.core);
  const p2Progress = roleSkills.core.length > 0 
    ? Math.round((p2Skills.completed.length / roleSkills.core.length) * 100) 
    : 100;

  // Phase 3: Advanced Skills
  const p3Skills = evaluateSkillsList(roleSkills.advanced);
  const p3Progress = roleSkills.advanced.length > 0 
    ? Math.round((p3Skills.completed.length / roleSkills.advanced.length) * 100) 
    : 100;

  // Phase 4: Projects Check
  const p4Target = ['Include at least 2 portfolio projects', 'Specify technologies used for projects'];
  const p4Completed: string[] = [];
  const p4Missing: string[] = [];
  
  if (data.projects.length >= 2) {
    p4Completed.push(p4Target[0]);
  } else {
    p4Missing.push(p4Target[0]);
  }

  const allProjectsHaveTech = data.projects.length > 0 && data.projects.every(p => p.technologies.trim().length > 0);
  if (allProjectsHaveTech) {
    p4Completed.push(p4Target[1]);
  } else {
    p4Missing.push(p4Target[1]);
  }
  const p4Progress = Math.round((p4Completed.length / p4Target.length) * 100);

  // Phase 5: Internship / Experience Check
  const p5Target = ['Include at least 1 professional or freelance role', 'Write detailed role descriptions (80+ chars)'];
  const p5Completed: string[] = [];
  const p5Missing: string[] = [];

  if (data.experience.length >= 1) {
    p5Completed.push(p5Target[0]);
  } else {
    p5Missing.push(p5Target[0]);
  }

  const hasDetailedDesc = data.experience.length > 0 && data.experience.every(e => e.description.trim().length >= 80);
  if (hasDetailedDesc) {
    p5Completed.push(p5Target[1]);
  } else {
    p5Missing.push(p5Target[1]);
  }
  const p5Progress = Math.round((p5Completed.length / p5Target.length) * 100);

  // Phase 6: Job Preparation Check
  const atsResult = calculateATSScore(data);
  const atsScore = atsResult.totalScore;

  const p6Target = [
    'Achieve profile ATS Score of 75+ points',
    'Include LinkedIn contact profile link',
    'Include GitHub developer profile link'
  ];
  const p6Completed: string[] = [];
  const p6Missing: string[] = [];

  if (atsScore >= 75) {
    p6Completed.push(p6Target[0]);
  } else {
    p6Missing.push(p6Target[0]);
  }

  if (data.personalInfo.linkedin.trim().toLowerCase().includes('linkedin')) {
    p6Completed.push(p6Target[1]);
  } else {
    p6Missing.push(p6Target[1]);
  }

  if (data.personalInfo.github.trim().toLowerCase().includes('github')) {
    p6Completed.push(p6Target[2]);
  } else {
    p6Missing.push(p6Target[2]);
  }
  const p6Progress = Math.round((p6Completed.length / p6Target.length) * 100);

  // Roadmap timeline phase statuses: locked, in_progress, completed
  const getPhaseStatus = (prog: number, prevProg: number): 'completed' | 'in_progress' | 'locked' => {
    if (prog === 100) return 'completed';
    if (prevProg === 100) return 'in_progress';
    return 'locked';
  };

  const status1 = p1Progress === 100 ? 'completed' : 'in_progress';
  const status2 = getPhaseStatus(p2Progress, p1Progress);
  const status3 = getPhaseStatus(p3Progress, p2Progress);
  const status4 = getPhaseStatus(p4Progress, p3Progress);
  const status5 = getPhaseStatus(p5Progress, p4Progress);
  const status6 = getPhaseStatus(p6Progress, p5Progress);

  const phases: RoadmapPhase[] = [
    {
      phaseId: 1,
      title: 'Phase 1: Fundamentals',
      description: 'Acquire foundational languages, CLI basics, and version control tools.',
      skills: roleSkills.fundamentals,
      completed: p1Skills.completed,
      missing: p1Skills.missing,
      progress: p1Progress,
      status: status1
    },
    {
      phaseId: 2,
      title: 'Phase 2: Core Skills',
      description: 'Master the primary component framework and key integration APIs.',
      skills: roleSkills.core,
      completed: p2Skills.completed,
      missing: p2Skills.missing,
      progress: p2Progress,
      status: status2
    },
    {
      phaseId: 3,
      title: 'Phase 3: Advanced Skills',
      description: 'Learn optimizations, container structures, and meta-frameworks.',
      skills: roleSkills.advanced,
      completed: p3Skills.completed,
      missing: p3Skills.missing,
      progress: p3Progress,
      status: status3
    },
    {
      phaseId: 4,
      title: 'Phase 4: Projects',
      description: 'Create a minimum of 2 robust portfolios detailing key technologies.',
      skills: p4Target,
      completed: p4Completed,
      missing: p4Missing,
      progress: p4Progress,
      status: status4
    },
    {
      phaseId: 5,
      title: 'Phase 5: Internship / Experience',
      description: 'Document professional workplace exposure or freelance client roles.',
      skills: p5Target,
      completed: p5Completed,
      missing: p5Missing,
      progress: p5Progress,
      status: status5
    },
    {
      phaseId: 6,
      title: 'Phase 6: Job Preparation',
      description: 'Ensure profile parses correctly, verify links, and audit ATS ratings.',
      skills: p6Target,
      completed: p6Completed,
      missing: p6Missing,
      progress: p6Progress,
      status: status6
    }
  ];

  // Overall calculations across all targets
  const totalTarget = 
    roleSkills.fundamentals.length + 
    roleSkills.core.length + 
    roleSkills.advanced.length + 
    p4Target.length + 
    p5Target.length + 
    p6Target.length;
  
  const totalCompleted = 
    p1Skills.completed.length + 
    p2Skills.completed.length + 
    p3Skills.completed.length + 
    p4Completed.length + 
    p5Completed.length + 
    p6Completed.length;

  const overallProgress = totalTarget > 0 ? Math.round((totalCompleted / totalTarget) * 100) : 100;

  // Next Best Action Calculation
  let nextBestAction = {
    milestone: 'Apply to Jobs! 🚀',
    description: 'Congratulations! You have completed every single phase and closed all skill gaps. Your resume is fully optimized.',
    impact: {
      atsScore: 'Maximized score (Excellent)',
      jobReadiness: 'Ready (Job Ready status reached)',
      careerMatch: '100% Match on target profile'
    }
  };

  if (p1Skills.missing.length > 0) {
    const nextSkill = p1Skills.missing[0];
    nextBestAction = {
      milestone: `Learn Foundational Skill: ${nextSkill}`,
      description: `Closing this baseline gap is your highest priority. Foundational proficiency in ${nextSkill} is expected by recruiters before interviewing.`,
      impact: {
        atsScore: '+3 to +5 Points (Adds critical basic tech index keywords)',
        jobReadiness: 'Strengthens technical index baseline',
        careerMatch: `Increases Career Match for ${selectedRole} by completing basic requirements`
      }
    };
  } else if (p2Skills.missing.length > 0) {
    const nextSkill = p2Skills.missing[0];
    nextBestAction = {
      milestone: `Master Core Framework: ${nextSkill}`,
      description: `Daily operations as a ${selectedRole} rely heavily on ${nextSkill}. Focus on building simple projects using this framework to build practical skills.`,
      impact: {
        atsScore: '+4 to +5 Points (Highly indexed core technical tag)',
        jobReadiness: 'Fills primary technical framework requirement',
        careerMatch: `Dramatically increases matching score for core profile`
      }
    };
  } else if (p3Skills.missing.length > 0) {
    const nextSkill = p3Skills.missing[0];
    nextBestAction = {
      milestone: `Adopt Advanced Tooling: ${nextSkill}`,
      description: `Demonstrate capability with production-level deployments and advanced features by learning ${nextSkill}.`,
      impact: {
        atsScore: '+2 to +3 Points (Demonstrates advanced/modern stack knowledge)',
        jobReadiness: 'Increases readiness by covering advanced engineering concepts',
        careerMatch: `Enables qualification matching for senior or mid-level roles`
      }
    };
  } else if (p4Missing.length > 0) {
    nextBestAction = {
      milestone: 'Build Portfolio Projects',
      description: 'ATS parsers look for concrete proof of execution. Add at least 2 robust portfolio projects showing your skills in action, specifying the exact technologies used.',
      impact: {
        atsScore: '+10 to +15 Points (Enhances Project section and details)',
        jobReadiness: 'Fulfills project density contribution weight (15% total readiness score)',
        careerMatch: 'Provides recruiters with verifiable proof of hands-on building'
      }
    };
  } else if (p5Missing.length > 0) {
    nextBestAction = {
      milestone: 'Gain Workplace Experience',
      description: 'Document professional exposure. Include developer internships, freelance jobs, open-source organization contributions, or student assistant roles under Work Experience.',
      impact: {
        atsScore: '+12 to +20 Points (Experience is the highest-weight category)',
        jobReadiness: 'Completes employment history weight (15% total readiness score)',
        careerMatch: 'Validates workspace readiness and client delivery collaboration'
      }
    };
  } else if (p6Missing.length > 0) {
    const nextPrep = p6Missing[0];
    nextBestAction = {
      milestone: `Complete Profile Prep: ${nextPrep}`,
      description: `Your technical skills are solid! Complete final details: check links for LinkedIn and GitHub profiles, and refine formatting to pass ATS checks.`,
      impact: {
        atsScore: '+5 to +10 Points (Fixes parsing contacts or scoring recommendations)',
        jobReadiness: 'Secures final job readiness credentialing points',
        careerMatch: 'Polishes presentation for hiring managers'
      }
    };
  }

  return {
    roleName: selectedRole,
    overallProgress,
    phases,
    nextBestAction
  };
};
