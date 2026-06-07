import type { ResumeData } from '../../types/types';
import { COMPANY_DATABASE } from '../../data/companyDb';
import type { CompanyProfile } from '../../data/companyDb';

export interface CompanyMatchResult {
  company: CompanyProfile;
  eligibilityScore: number;
  skillMatch: number;
  atsMatch: number;
  readinessMatch: number;
  matchingRequiredSkills: string[];
  missingRequiredSkills: string[];
  matchingPreferredSkills: string[];
  missingPreferredSkills: string[];
  suggestions: string[];
  isEligible: boolean;
}

/**
 * Evaluates user's ResumeData, ATS Score, and Job Readiness against the COMPANY_DATABASE.
 * Returns match analytics, missing skills, suggestions, and ranks them by overall eligibility.
 */
export const calculateCompanyRecommendations = (
  data: ResumeData,
  atsScore: number,
  readinessScore: number
): CompanyMatchResult[] => {
  const userTechnicalSkills = data.skills.technical;
  const normalizedResume = userTechnicalSkills.map(s => s.toLowerCase().trim());

  // Helper check logic
  const checkMetAndMissing = (target: string[]) => {
    const met: string[] = [];
    const missing: string[] = [];
    target.forEach(skill => {
      const normSkill = skill.toLowerCase().trim();
      const hasSkill = normalizedResume.some(userSkill => 
        userSkill === normSkill || 
        userSkill.includes(normSkill) || 
        normSkill.includes(userSkill)
      );
      if (hasSkill) {
        met.push(skill);
      } else {
        missing.push(skill);
      }
    });
    return { met, missing };
  };

  const results: CompanyMatchResult[] = COMPANY_DATABASE.map(company => {
    // 1. Skill Match Calculations
    const reqEvaluation = checkMetAndMissing(company.requiredSkills);
    const prefEvaluation = checkMetAndMissing(company.preferredSkills);

    const reqWeight = reqEvaluation.met.length / company.requiredSkills.length;
    const prefWeight = company.preferredSkills.length > 0 
      ? prefEvaluation.met.length / company.preferredSkills.length 
      : 1;

    const skillMatch = company.preferredSkills.length > 0 
      ? Math.round(reqWeight * 70 + prefWeight * 30) 
      : Math.round(reqWeight * 100);

    // 2. ATS Match Score (capped at 100%)
    const atsMatch = atsScore >= company.minATS 
      ? 100 
      : Math.round((atsScore / company.minATS) * 100);

    // 3. Readiness Match Score (capped at 100%)
    const readinessMatch = readinessScore >= company.recommendedReadiness 
      ? 100 
      : Math.round((readinessScore / company.recommendedReadiness) * 100);

    // 4. Combined Eligibility Score (Skill = 40%, ATS = 30%, Readiness = 30%)
    const eligibilityScore = Math.max(0, Math.min(100, Math.round(
      skillMatch * 0.4 + atsMatch * 0.3 + readinessMatch * 0.3
    )));

    // 5. Suggestions compiler
    const suggestions: string[] = [];
    if (atsScore < company.minATS) {
      suggestions.push(`Optimize formatting and sections to boost ATS score by ${company.minATS - atsScore} points to meet target (${company.minATS}).`);
    }
    if (readinessScore < company.recommendedReadiness) {
      suggestions.push(`Increase overall Job Readiness rating by ${company.recommendedReadiness - readinessScore}% to meet target (${company.recommendedReadiness}%).`);
    }
    reqEvaluation.missing.forEach(skill => {
      suggestions.push(`Acquire required technical skill: ${skill}.`);
    });
    prefEvaluation.missing.forEach(skill => {
      suggestions.push(`Add value to your profile by studying preferred skill: ${skill}.`);
    });

    const isEligible = eligibilityScore >= 70;

    return {
      company,
      eligibilityScore,
      skillMatch,
      atsMatch,
      readinessMatch,
      matchingRequiredSkills: reqEvaluation.met,
      missingRequiredSkills: reqEvaluation.missing,
      matchingPreferredSkills: prefEvaluation.met,
      missingPreferredSkills: prefEvaluation.missing,
      suggestions,
      isEligible
    };
  });

  // Sort descending by eligibility score
  return results.sort((a, b) => b.eligibilityScore - a.eligibilityScore);
};
