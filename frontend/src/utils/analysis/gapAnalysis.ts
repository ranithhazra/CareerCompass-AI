import { ROLE_LIBRARY, TECH_KEYWORD_DICTIONARY } from '../../data/roleLibrary';

export interface RoleCompatibility {
  roleName: string;
  score: number;
  matching: string[];
  missing: string[];
}

export interface SkillGapAnalysisResult {
  bestMatchingRole: string;
  bestMatchingScore: number;
  roleCompatibilities: RoleCompatibility[];
  selectedCompatibility: {
    score: number;
    matching: string[];
    missing: string[];
  };
  recommendedSkills: string[];
  learningPath: {
    step: number;
    title: string;
    description: string;
    skills: string[];
  }[];
}

/**
 * Parses raw text and extracts standard technical keywords locally.
 */
export const extractKeywordsFromText = (text: string): string[] => {
  const lowercaseText = text.toLowerCase();
  const foundKeywords: string[] = [];

  TECH_KEYWORD_DICTIONARY.forEach(kw => {
    const escapedKw = kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    let regex: RegExp;
    
    if (kw.includes('.') || kw.includes('/') || kw.includes('-') || kw.includes(' ')) {
      regex = new RegExp(escapedKw, 'g');
    } else {
      regex = new RegExp('\\b' + escapedKw + '\\b', 'g');
    }
    
    if (regex.test(lowercaseText)) {
      // Map it back to its formatted version
      const matchedName = Object.values(ROLE_LIBRARY)
        .flat()
        .find(s => s.toLowerCase() === kw) || (kw.charAt(0).toUpperCase() + kw.slice(1));
      
      if (!foundKeywords.includes(matchedName)) {
        foundKeywords.push(matchedName);
      }
    }
  });

  return foundKeywords;
};

/**
 * Intersects resume skills and target skills to calculate matching and missing skills.
 */
export const analyzeSkillGap = (
  resumeSkills: string[], 
  targetSkills: string[]
): { score: number; matching: string[]; missing: string[] } => {
  if (targetSkills.length === 0) {
    return { score: 0, matching: [], missing: [] };
  }

  const normalizedResume = resumeSkills.map(s => s.toLowerCase().trim());
  const matching: string[] = [];
  const missing: string[] = [];

  targetSkills.forEach(skill => {
    const normSkill = skill.toLowerCase().trim();
    // Generate generous containment matching (e.g. "React" matches "ReactJS" or "React.js")
    const hasSkill = normalizedResume.some(userSkill => 
      userSkill === normSkill || 
      userSkill.includes(normSkill) || 
      normSkill.includes(userSkill)
    );

    if (hasSkill) {
      matching.push(skill);
    } else {
      missing.push(skill);
    }
  });

  const score = Math.round((matching.length / targetSkills.length) * 100);

  return {
    score,
    matching,
    missing
  };
};

/**
 * Builds the timeline steps for missing skills.
 */
export const generateLearningPath = (
  missingSkills: string[]
): { step: number; title: string; description: string; skills: string[] }[] => {
  if (missingSkills.length === 0) {
    return [
      {
        step: 1,
        title: 'Advanced Skill Enhancement',
        description: 'You already possess all required skills for this profile. We recommend diving into System Architecture, scaling patterns, and mentoring others.',
        skills: ['System Design', 'Performance Optimization', 'Leadership']
      }
    ];
  }

  const path: { step: number; title: string; description: string; skills: string[] }[] = [];
  const chunkSize = Math.ceil(missingSkills.length / 3);
  
  const core = missingSkills.slice(0, chunkSize);
  const intermediate = missingSkills.slice(chunkSize, chunkSize * 2);
  const advanced = missingSkills.slice(chunkSize * 2);

  if (core.length > 0) {
    path.push({
      step: 1,
      title: 'Phase 1: Core Fundamentals',
      description: 'Acquire foundational languages, primary platforms, and core concepts essential for this career track.',
      skills: core
    });
  }

  if (intermediate.length > 0) {
    path.push({
      step: 2,
      title: 'Phase 2: Practical Application & Project Building',
      description: 'Solidify your learning by building mini-projects, writing integration scripts, and mastering intermediate tools.',
      skills: intermediate
    });
  }

  if (advanced.length > 0) {
    path.push({
      step: 3,
      title: 'Phase 3: Production Readiness & Advanced Tooling',
      description: 'Master CI/CD pipelines, automated testing, cloud deployments, and production-level system optimizations.',
      skills: advanced
    });
  }

  return path;
};

/**
 * Executes a full Career Matching audit, scoring the user's resume against all 9 career paths,
 * identifying the best matching role, and compiling recommendations.
 */
export const runCareerMatchAndSkillGap = (
  resumeSkills: string[],
  selectedTargetRole: string,
  customJobDescriptionText: string,
  mode: 'role' | 'text'
): SkillGapAnalysisResult => {
  
  // Calculate compatibility for all 9 roles to determine the best match
  const roleCompatibilities: RoleCompatibility[] = Object.keys(ROLE_LIBRARY).map(roleName => {
    const targetSkills = ROLE_LIBRARY[roleName];
    const gap = analyzeSkillGap(resumeSkills, targetSkills);
    return {
      roleName,
      score: gap.score,
      matching: gap.matching,
      missing: gap.missing
    };
  });

  // Sort to find the highest match
  const sortedCompat = [...roleCompatibilities].sort((a, b) => b.score - a.score);
  const bestMatchingRole = sortedCompat[0]?.roleName || 'N/A';
  const bestMatchingScore = sortedCompat[0]?.score || 0;

  // Evaluate the active selection details
  let selectedCompatibility = { score: 0, matching: [] as string[], missing: [] as string[] };
  let targetSkillsToCompare: string[] = [];

  if (mode === 'role') {
    targetSkillsToCompare = ROLE_LIBRARY[selectedTargetRole] || [];
    const gap = analyzeSkillGap(resumeSkills, targetSkillsToCompare);
    selectedCompatibility = {
      score: gap.score,
      matching: gap.matching,
      missing: gap.missing
    };
  } else {
    // Mode B: Paste Job Description
    targetSkillsToCompare = extractKeywordsFromText(customJobDescriptionText);
    const gap = analyzeSkillGap(resumeSkills, targetSkillsToCompare);
    selectedCompatibility = {
      score: gap.score,
      matching: gap.matching,
      missing: gap.missing
    };
  }

  const recommendedSkills = selectedCompatibility.missing.slice(0, 4);
  const learningPath = generateLearningPath(selectedCompatibility.missing);

  return {
    bestMatchingRole,
    bestMatchingScore,
    roleCompatibilities,
    selectedCompatibility,
    recommendedSkills,
    learningPath
  };
};
