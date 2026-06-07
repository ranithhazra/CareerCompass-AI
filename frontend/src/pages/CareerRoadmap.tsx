import React from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle, 
  Lock, 
  Play, 
  Sparkles,
  TrendingUp,
  FileCheck,
  Cpu,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { generateCareerRoadmap } from '../utils/analysis/roadmapAnalysis';
import { runCareerMatchAndSkillGap } from '../utils/analysis/gapAnalysis';
import { ROLE_LIBRARY } from '../data/roleLibrary';

interface CareerRoadmapProps {
  resumeData: ResumeData;
  onNavigateToBuilder: () => void;
  theme: ThemeType;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
}

export const CareerRoadmap: React.FC<CareerRoadmapProps> = ({ 
  resumeData, 
  onNavigateToBuilder,
  theme,
  selectedRole,
  setSelectedRole
}) => {
  const initialMatch = runCareerMatchAndSkillGap(
    resumeData.skills.technical, 
    'Frontend Developer', 
    '', 
    'role'
  );

  // Calculate dynamic 6-phase roadmap
  const roadmap = generateCareerRoadmap(resumeData, selectedRole);
  const { overallProgress, phases, nextBestAction } = roadmap;

  const getProgressColor = (value: number) => {
    if (value === 100) return '#10b981'; // Emerald
    if (value >= 75) return '#6366f1'; // Indigo
    if (value >= 40) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  const overallColor = getProgressColor(overallProgress);

  return (
    <div className="main-content" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      
      {/* Theme wrapper for visual layout consistency */}
      <div className={`resume-paper theme-${theme}`} style={{ 
        maxWidth: '1000px', 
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
          onClick={onNavigateToBuilder}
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

        {/* Dashboard Title & Introduction */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--theme-accent, #6366f1)' }}>
            <TrendingUp size={20} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Career Roadmap
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.03em' }}>
            Milestone Journey Roadmap
          </h1>
          <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: 1.5, maxWidth: '750px' }}>
            Track your milestone progress from foundational languages up to application readiness. Closing milestones unlocks career credentials, enriches ATS scorecards, and prepares you for employment.
          </p>
        </div>

        {/* Path Selector & Overall Progress Gauge */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem'
        }}>
          
          {/* Left: Path Selector Dropdown */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '2rem'
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
              Target Career Path
            </span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: '#0f172a',
                backgroundColor: '#ffffff',
                outline: 'none',
                cursor: 'pointer',
                marginBottom: '1.25rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}
            >
              {Object.keys(ROLE_LIBRARY).map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontSize: '0.85rem' }}>
              <Sparkles size={14} style={{ color: 'var(--theme-accent, #6366f1)' }} />
              <span>
                Best Fit recommendation: <strong>{initialMatch.bestMatchingRole}</strong>
              </span>
            </div>
          </div>

          {/* Right: Overall Progress Bar */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                Overall Roadmap Progress
              </span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: overallColor }}>
                {overallProgress}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden', marginBottom: '0.75rem' }}>
              <div style={{
                height: '100%',
                backgroundColor: overallColor,
                width: `${overallProgress}%`,
                borderRadius: '6px',
                transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
              }}></div>
            </div>

            <span style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.4 }}>
              Completed checkpoints represent technical skills, portfolio projects, workplace experiences, and profile optimizations currently documented.
            </span>
          </div>

        </div>

        {/* Next Best Action Milestone Card */}
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '16px',
          padding: '1.75rem',
          marginBottom: '3rem',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b45309', marginBottom: '0.75rem' }}>
            <ArrowRight size={18} />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Next Best Action Recommendation
            </span>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#78350f', marginBottom: '0.5rem' }}>
            {nextBestAction.milestone}
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#92400e', lineHeight: 1.5, marginBottom: '1.25rem' }}>
            {nextBestAction.description}
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            borderTop: '1px solid #fcd34d',
            paddingTop: '1.25rem'
          }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <FileCheck size={16} style={{ color: '#b45309', marginTop: '2px', flexShrink: 0 }} />
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#92400e', textTransform: 'uppercase', display: 'block' }}>
                  ATS Score Impact
                </span>
                <span style={{ fontSize: '0.8rem', color: '#78350f', fontWeight: 500 }}>
                  {nextBestAction.impact.atsScore}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <Cpu size={16} style={{ color: '#b45309', marginTop: '2px', flexShrink: 0 }} />
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#92400e', textTransform: 'uppercase', display: 'block' }}>
                  Job Readiness Impact
                </span>
                <span style={{ fontSize: '0.8rem', color: '#78350f', fontWeight: 500 }}>
                  {nextBestAction.impact.jobReadiness}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <TrendingUp size={16} style={{ color: '#b45309', marginTop: '2px', flexShrink: 0 }} />
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#92400e', textTransform: 'uppercase', display: 'block' }}>
                  Career Match Impact
                </span>
                <span style={{ fontSize: '0.8rem', color: '#78350f', fontWeight: 500 }}>
                  {nextBestAction.impact.careerMatch}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Timeline Container */}
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
            Milestone Timeline Steps
          </h2>

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Center/Left Vertical Timeline Connector Line */}
            <div style={{
              position: 'absolute',
              left: '19px',
              top: '16px',
              bottom: '16px',
              width: '2px',
              backgroundColor: '#e2e8f0',
              zIndex: 1
            }}></div>

            {/* Loop through phases */}
            {phases.map((phase) => {
              const statusColor = 
                phase.status === 'completed' ? '#10b981' : 
                phase.status === 'in_progress' ? 'var(--theme-accent, #6366f1)' : 
                '#94a3b8';

              const statusBg = 
                phase.status === 'completed' ? '#d1fae5' : 
                phase.status === 'in_progress' ? 'rgba(99, 102, 241, 0.08)' : 
                '#f1f5f9';

              const statusText = 
                phase.status === 'completed' ? 'Completed' : 
                phase.status === 'in_progress' ? 'In Progress' : 
                'Locked';

              return (
                <div key={phase.phaseId} style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
                  
                  {/* Timeline bubble icon */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: statusBg,
                    border: `2px solid ${statusColor}`,
                    color: statusColor,
                    zIndex: 2,
                    flexShrink: 0,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                  }}>
                    {phase.status === 'completed' && <CheckCircle size={18} />}
                    {phase.status === 'in_progress' && <Play size={16} fill="currentColor" />}
                    {phase.status === 'locked' && <Lock size={15} />}
                  </div>

                  {/* Phase Details Card */}
                  <div style={{
                    flex: 1,
                    backgroundColor: phase.status === 'locked' ? '#f8fafc' : '#ffffff',
                    border: `1px solid ${phase.status === 'locked' ? '#e2e8f0' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    padding: '1.5rem',
                    textAlign: 'left',
                    boxShadow: phase.status === 'locked' ? 'none' : '0 2px 8px rgba(0,0,0,0.01)',
                    opacity: phase.status === 'locked' ? 0.75 : 1
                  }}>
                    
                    {/* Header: Title and Status Badge */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: phase.status === 'locked' ? '#64748b' : '#0f172a' }}>
                        {phase.title}
                      </h3>
                      
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: statusColor,
                        backgroundColor: statusBg,
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        border: `1px solid ${statusColor}`
                      }}>
                        {statusText}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem', lineHeight: 1.45 }}>
                      {phase.description}
                    </p>

                    {/* Progress percentage bar inside phase card */}
                    {phase.status !== 'locked' && (
                      <div style={{ marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: '0.25rem' }}>
                          <span>Phase Checklist Completion</span>
                          <span>{phase.progress}%</span>
                        </div>
                        <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%',
                            backgroundColor: statusColor,
                            width: `${phase.progress}%`,
                            borderRadius: '3px',
                            transition: 'width 0.4s'
                          }}></div>
                        </div>
                      </div>
                    )}

                    {/* Checkpoints list */}
                    {phase.status !== 'locked' && (
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '1rem',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        padding: '1rem'
                      }}>
                        
                        {/* Completed Checkpoints */}
                        <div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#166534', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                            ✓ Met Checkpoints ({phase.completed.length})
                          </span>
                          {phase.completed.length === 0 ? (
                            <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic' }}>None completed yet</span>
                          ) : (
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                              {phase.completed.map((item) => (
                                <li key={item} style={{ fontSize: '0.8rem', color: '#166534', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 500 }}>
                                  <ChevronRight size={10} /> {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Missing Checkpoints */}
                        <div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: phase.progress === 100 ? '#166534' : '#b45309', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                            {phase.progress === 100 ? '✓ No Gaps Left' : `⚠ Gaps Remaining (${phase.missing.length})`}
                          </span>
                          {phase.missing.length === 0 ? (
                            <span style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 500 }}>All requirements closed in this milestone!</span>
                          ) : (
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                              {phase.missing.map((item) => (
                                <li key={item} style={{ fontSize: '0.8rem', color: '#b45309', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 500 }}>
                                  <AlertCircle size={10} style={{ flexShrink: 0 }} /> {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                      </div>
                    )}

                    {/* Locked placeholder */}
                    {phase.status === 'locked' && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#94a3b8',
                        fontSize: '0.8rem',
                        fontStyle: 'italic',
                        backgroundColor: '#f1f5f9',
                        padding: '0.75rem',
                        borderRadius: '6px',
                        border: '1px dashed #cbd5e1'
                      }}>
                        <Lock size={12} />
                        Complete the preceding phases in order to unlock this milestone checklist.
                      </div>
                    )}

                  </div>

                </div>
              );
            })}

          </div>
        </div>

      </div>
    </div>
  );
};

export default CareerRoadmap;
