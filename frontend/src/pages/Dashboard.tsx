import React from 'react';
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  Trophy, 
  GitFork, 
  Compass, 
  Briefcase, 
  Award, 
  ChevronRight, 
  ShieldAlert, 
  Sparkles,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { calculateATSScore } from '../utils/analysis/atsAnalysis';
import { calculateJobReadiness } from '../utils/analysis/readinessAnalysis';
import { runCareerMatchAndSkillGap } from '../utils/analysis/gapAnalysis';
import { generateCareerRoadmap } from '../utils/analysis/roadmapAnalysis';
import { calculateCompanyRecommendations } from '../utils/analysis/companyAnalysis';
import { generateInterviewPrep } from '../utils/analysis/interviewAnalysis';

interface DashboardProps {
  resumeData: ResumeData;
  atsScore: number;
  onNavigateToTab: (tab: 'builder' | 'ats' | 'dashboard' | 'gap' | 'roadmap' | 'company' | 'interview') => void;
  theme: ThemeType;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  resumeData, 
  atsScore, 
  onNavigateToTab,
  theme
}) => {
  // 1. Calculate ATS Score & Classification
  const atsResult = calculateATSScore(resumeData);
  const finalAtsScore = atsScore;
  const atsClass = atsResult.classification;

  // 2. Calculate Job Readiness Score & Classification
  const readinessResult = calculateJobReadiness(resumeData, finalAtsScore);
  const readinessScore = readinessResult.totalScore;
  const readinessClass = readinessResult.classification;

  // 3. Determine best matching career path & compatibility
  const careerMatchResult = runCareerMatchAndSkillGap(
    resumeData.skills.technical, 
    'Frontend Developer', 
    '', 
    'role'
  );
  const bestRole = careerMatchResult.bestMatchingRole !== 'N/A' ? careerMatchResult.bestMatchingRole : 'Frontend Developer';
  const compatibilityScore = careerMatchResult.bestMatchingScore;

  // 4. Calculate Career Roadmap details
  const roadmapResult = generateCareerRoadmap(resumeData, bestRole);
  const roadmapProgress = roadmapResult.overallProgress;
  const nextMilestone = roadmapResult.nextBestAction.milestone;
  const highestImpactImprovement = roadmapResult.nextBestAction.description;
  const improvementImpacts = roadmapResult.nextBestAction.impact;

  // 5. Calculate Company Recommendations (Top 5)
  const companyRecommendations = calculateCompanyRecommendations(resumeData, finalAtsScore, readinessScore);
  const topCompanies = companyRecommendations.slice(0, 5);

  // 6. Calculate Interview Readiness Score & Classification
  const interviewResult = generateInterviewPrep(resumeData, bestRole, finalAtsScore, readinessScore);
  const interviewReadiness = interviewResult.readinessScore;
  const interviewClass = interviewResult.classification;

  // 7. Get Missing Skills for the best matching path
  const bestRoleCompat = careerMatchResult.roleCompatibilities.find(r => r.roleName === bestRole) || {
    matching: [] as string[],
    missing: [] as string[]
  };
  const topMissingSkills = bestRoleCompat.missing.slice(0, 6);

  // SVG Gauge helper logic
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  // Color functions based on ratings
  const getScoreColor = (val: number) => {
    if (val >= 90) return '#10b981'; // Emerald
    if (val >= 75) return '#6366f1'; // Indigo
    if (val >= 60) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  return (
    <div className="main-content" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      
      {/* Theme wrapper for layout consistency */}
      <div className={`resume-paper theme-${theme}`} style={{ 
        maxWidth: '1150px', 
        margin: '0 auto', 
        padding: '2.5rem 2rem', 
        borderRadius: '16px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        backgroundColor: '#ffffff',
        color: '#1e293b'
      }}>
        
        {/* Back button */}
        <button
          type="button"
          onClick={() => onNavigateToTab('builder')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: 'none',
            background: 'none',
            color: 'var(--theme-accent, #6366f1)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: '1.5rem',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.08)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
        >
          <ArrowLeft size={16} /> Back to Resume Builder
        </button>

        {/* Dashboard Header */}
        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--theme-accent, #6366f1)' }}>
            <Sparkles size={18} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Unified Career Analytics Control Center
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.03em' }}>
            Career Performance Dashboard
          </h1>
          <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: 1.5, maxWidth: '800px' }}>
            An aggregated, real-time snapshot of your professional profiles. Monitor keyword optimization compliance, overall employability readiness, skill alignment indexes, roadmap progress, and interview qualifications.
          </p>
        </div>

        {/* SECTION A: Primary Evaluation Dimension Gauges (Top Row) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          
          {/* 1. ATS Score Card */}
          <div 
            className="premium-card animate-fade-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '1.5rem',
              position: 'relative',
              cursor: 'pointer'
            }}
            onClick={() => onNavigateToTab('ats')}
          >
            <div style={{ position: 'relative', width: '110px', height: '110px', marginRight: '1.25rem', flexShrink: 0 }}>
              <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="55" cy="55" r={radius} fill="transparent" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  fill="transparent"
                  stroke={getScoreColor(finalAtsScore)}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - (finalAtsScore / 100) * circumference}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1 }}>
                  {finalAtsScore}
                </span>
                <span style={{ fontSize: '0.55rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>PTS</span>
              </div>
            </div>
            <div style={{ flexGrow: 1, minWidth: 0, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', marginBottom: '0.25rem' }}>
                <BarChart3 size={14} style={{ color: 'var(--theme-accent, #6366f1)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>ATS Score Card</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                {atsClass}
              </h3>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--theme-accent, #6366f1)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}>
                Optimize Keywords <ChevronRight size={12} />
              </span>
            </div>
          </div>

          {/* 2. Job Readiness Card */}
          <div 
            className="premium-card animate-fade-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '1.5rem',
              position: 'relative',
              cursor: 'pointer'
            }}
            onClick={() => onNavigateToTab('builder')}
          >
            <div style={{ position: 'relative', width: '110px', height: '110px', marginRight: '1.25rem', flexShrink: 0 }}>
              <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="55" cy="55" r={radius} fill="transparent" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  fill="transparent"
                  stroke={getScoreColor(readinessScore)}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - (readinessScore / 100) * circumference}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1 }}>
                  {readinessScore}%
                </span>
                <span style={{ fontSize: '0.55rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>INDEX</span>
              </div>
            </div>
            <div style={{ flexGrow: 1, minWidth: 0, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', marginBottom: '0.25rem' }}>
                <TrendingUp size={14} style={{ color: 'var(--theme-accent, #6366f1)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Readiness</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                {readinessClass}
              </h3>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--theme-accent, #6366f1)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}>
                Edit Profile stack <ChevronRight size={12} />
              </span>
            </div>
          </div>

          {/* 3. Interview Readiness Card */}
          <div 
            className="premium-card animate-fade-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '1.5rem',
              position: 'relative',
              cursor: 'pointer'
            }}
            onClick={() => onNavigateToTab('interview')}
          >
            <div style={{ position: 'relative', width: '110px', height: '110px', marginRight: '1.25rem', flexShrink: 0 }}>
              <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="55" cy="55" r={radius} fill="transparent" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  fill="transparent"
                  stroke={getScoreColor(interviewReadiness)}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - (interviewReadiness / 100) * circumference}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1 }}>
                  {interviewReadiness}%
                </span>
                <span style={{ fontSize: '0.55rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>READY</span>
              </div>
            </div>
            <div style={{ flexGrow: 1, minWidth: 0, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', marginBottom: '0.25rem' }}>
                <Trophy size={14} style={{ color: 'var(--theme-accent, #6366f1)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Interview Prep</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                {interviewClass}
              </h3>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--theme-accent, #6366f1)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}>
                Review Q&A Prep <ChevronRight size={12} />
              </span>
            </div>
          </div>

        </div>

        {/* SECTION B: Career Match & Roadmap Analytics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          
          {/* 4. Career Match Card */}
          <div 
            className="premium-card animate-fade-in"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '1.5rem',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', marginBottom: '1rem' }}>
              <GitFork size={18} style={{ color: 'var(--theme-accent, #6366f1)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Career Match Analysis
              </span>
            </div>
            
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
              Target / Best Fit Career Path
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0.15rem 0 0.75rem 0' }}>
              {bestRole}
            </h3>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ color: '#475569', fontWeight: 500 }}>Technical Stack Fit</span>
              <strong style={{ color: getScoreColor(compatibilityScore) }}>{compatibilityScore}%</strong>
            </div>

            <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.25rem' }}>
              <div style={{
                height: '100%',
                backgroundColor: getScoreColor(compatibilityScore),
                width: `${compatibilityScore}%`,
                borderRadius: '4px',
                transition: 'width 0.4s'
              }}></div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
              <span>Matched: <strong>{bestRoleCompat.matching.length}</strong> skills</span>
              <span>Missing: <strong style={{ color: '#ef4444' }}>{bestRoleCompat.missing.length}</strong> skills</span>
            </div>

            <button
              type="button"
              onClick={() => onNavigateToTab('gap')}
              style={{
                width: '100%',
                marginTop: '1.25rem',
                padding: '0.5rem',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = 'var(--theme-accent, #6366f1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
            >
              Analyze Skill Gaps <ChevronRight size={14} />
            </button>
          </div>

          {/* 5. Roadmap Progress Card */}
          <div 
            className="premium-card animate-fade-in"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '1.5rem',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', marginBottom: '1rem' }}>
              <Compass size={18} style={{ color: 'var(--theme-accent, #6366f1)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Career Roadmap Progress
              </span>
            </div>

            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
              Roadmap Completion
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0.15rem 0 0.75rem 0' }}>
              {roadmapProgress}% Completed
            </h3>

            <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
              <div style={{
                height: '100%',
                backgroundColor: getScoreColor(roadmapProgress),
                width: `${roadmapProgress}%`,
                borderRadius: '4px',
                transition: 'width 0.4s'
              }}></div>
            </div>

            <div style={{ 
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '0.75rem',
              fontSize: '0.8rem',
              lineHeight: 1.4,
              color: '#475569',
              minHeight: '62px'
            }}>
              <span style={{ fontWeight: 700, color: '#0f172a', display: 'block', marginBottom: '0.15rem' }}>
                Next Phase Milestone:
              </span>
              📌 {nextMilestone}
            </div>

            <button
              type="button"
              onClick={() => onNavigateToTab('roadmap')}
              style={{
                width: '100%',
                marginTop: '1.25rem',
                padding: '0.5rem',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = 'var(--theme-accent, #6366f1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
            >
              Open Full Roadmap <ChevronRight size={14} />
            </button>
          </div>

        </div>

        {/* SECTION C: Next Best Action Callout Card */}
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fef3c7',
          borderRadius: '12px',
          padding: '1.75rem',
          textAlign: 'left',
          marginBottom: '2rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b45309' }}>
              <Award size={20} style={{ color: '#d97706' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Next Best Action Checklist
              </span>
            </div>
            
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              backgroundColor: '#fef3c7',
              color: '#d97706',
              padding: '0.2rem 0.6rem',
              borderRadius: '20px',
              border: '1px solid #fcd34d',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}>
              <AlertTriangle size={10} /> High Impact Recommendation
            </span>
          </div>

          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#92400e', margin: '0 0 0.35rem 0' }}>
              {nextMilestone}
            </h4>
            <p style={{ fontSize: '0.925rem', color: '#78350f', lineHeight: 1.45, margin: 0 }}>
              {highestImpactImprovement}
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '0.75rem',
            borderTop: '1px solid #fde68a',
            paddingTop: '0.85rem'
          }}>
            <div style={{ fontSize: '0.8rem', color: '#78350f' }}>
              📈 <strong>ATS Score Impact:</strong> {improvementImpacts.atsScore}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#78350f' }}>
              💼 <strong>Readiness Impact:</strong> {improvementImpacts.jobReadiness}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#78350f' }}>
              🎯 <strong>Career Fit Impact:</strong> {improvementImpacts.careerMatch}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateToTab('builder')}
            style={{
              alignSelf: 'flex-start',
              padding: '0.6rem 1.2rem',
              backgroundColor: '#d97706',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'background 0.2s',
              boxShadow: '0 2px 4px rgba(217, 119, 6, 0.2)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b45309'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#d97706'}
          >
            Go to Resume Builder <ChevronRight size={14} />
          </button>
        </div>

        {/* SECTION D: Recommended Placement Tiers & Top Gaps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          
          {/* 6. Recommended Companies Card */}
          <div style={{ textAlign: 'left' }}>
            <h3 style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '1rem',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Briefcase size={18} style={{ color: 'var(--theme-accent, #6366f1)' }} />
              Top Recommended Placements
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {topCompanies.map((result, idx) => {
                const comp = result.company;
                const isElig = result.isEligible;
                
                return (
                  <div key={idx} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    transition: 'border-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--theme-accent, #6366f1)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                  >
                    <div>
                      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', display: 'block' }}>
                        {comp.name}
                      </span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
                        Tier {comp.tier} • Min ATS: {comp.minATS}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', display: 'block' }}>
                          {result.eligibilityScore}%
                        </span>
                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                          MATCH
                        </span>
                      </div>

                      <span style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        backgroundColor: isElig ? '#d1fae5' : '#fef3c7',
                        color: isElig ? '#065f46' : '#92400e',
                        border: `1px solid ${isElig ? '#a7f3d0' : '#fde68a'}`
                      }}>
                        {isElig ? 'Eligible' : 'Target Next'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigateToTab('company')}
              style={{
                width: '100%',
                marginTop: '1rem',
                padding: '0.5rem',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = 'var(--theme-accent, #6366f1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
            >
              Analyze Company Gaps <ChevronRight size={14} />
            </button>
          </div>

          {/* 7. Missing Skills Card */}
          <div style={{ textAlign: 'left' }}>
            <h3 style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: '#ef4444',
              marginBottom: '1rem',
              borderBottom: '1px solid #fee2e2',
              paddingBottom: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <ShieldAlert size={18} style={{ color: '#ef4444' }} />
              Top Priority Skill Gaps
            </h3>

            {topMissingSkills.length === 0 ? (
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                backgroundColor: '#f0fdf4',
                border: '1px solid #d1fae5',
                borderRadius: '8px',
                padding: '1rem',
                fontSize: '0.875rem',
                color: '#166534',
                lineHeight: 1.45
              }}>
                <CheckCircle size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
                <span>You have acquired all skills listed for the best matching path! Continue expanding your knowledge or review other paths.</span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.4, margin: 0 }}>
                  Hiring managers for <strong>{bestRole}</strong> roles require these keywords. Closing these gaps will boost your overall compatibility and eligibility.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {topMissingSkills.map((skill, idx) => (
                    <span key={idx} style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#b91c1c',
                      backgroundColor: '#fee2e2',
                      border: '1px solid #fecaca',
                      borderRadius: '6px',
                      padding: '0.3rem 0.6rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      ⚠️ {skill}
                    </span>
                  ))}
                </div>

                <div style={{
                  fontSize: '0.8rem',
                  lineHeight: 1.4,
                  color: '#92400e',
                  backgroundColor: '#fffbeb',
                  border: '1px solid #fef3c7',
                  borderRadius: '8px',
                  padding: '0.85rem'
                }}>
                  💡 <strong>Study Recommendation:</strong> Build mini-projects focusing on <strong>{topMissingSkills.slice(0, 2).join(' & ')}</strong>. Document them under the Projects section to trigger ATS keyword matching.
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigateToTab('gap')}
              style={{
                width: '100%',
                marginTop: '1.25rem',
                padding: '0.5rem',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = 'var(--theme-accent, #6366f1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
            >
              Study Gaps & timeline <ChevronRight size={14} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
