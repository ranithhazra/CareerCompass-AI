import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle, 
  Award, 
  Briefcase, 
  FileText, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { runCareerMatchAndSkillGap } from '../utils/analysis/gapAnalysis';
import { ROLE_LIBRARY } from '../data/roleLibrary';

interface SkillGapAnalyzerProps {
  resumeData: ResumeData;
  onNavigateToBuilder: () => void;
  theme: ThemeType;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
}

export const SkillGapAnalyzer: React.FC<SkillGapAnalyzerProps> = ({ 
  resumeData, 
  onNavigateToBuilder,
  theme,
  selectedRole,
  setSelectedRole
}) => {
  const [mode, setMode] = useState<'role' | 'text'>('role');
  const [customJobDescriptionText, setCustomJobDescriptionText] = useState<string>('');

  // Calculate full real-time career match and skill gap data
  const result = runCareerMatchAndSkillGap(
    resumeData.skills.technical,
    selectedRole,
    customJobDescriptionText,
    mode
  );

  const { 
    bestMatchingRole, 
    bestMatchingScore, 
    roleCompatibilities, 
    selectedCompatibility, 
    recommendedSkills, 
    learningPath 
  } = result;

  const { score, matching, missing } = selectedCompatibility;

  // Circle path gauge setup
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Dynamically color score values
  const getScoreColor = (value: number) => {
    if (value >= 90) return '#10b981'; // Emerald
    if (value >= 75) return '#6366f1'; // Indigo
    if (value >= 50) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  const getScoreBgColor = (value: number) => {
    if (value >= 90) return '#d1fae5';
    if (value >= 75) return '#e0e7ff';
    if (value >= 50) return '#fef3c7';
    return '#fee2e2';
  };

  const activeColor = getScoreColor(score);

  const handleRoleCardClick = (roleName: string) => {
    setMode('role');
    setSelectedRole(roleName);
  };

  const handleCustomJobAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    // Re-evaluates based on pasted text
  };

  return (
    <div className="main-content" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      
      {/* Theme wrapper for page layout consistency */}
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
            <Sparkles size={20} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Career Match Analyzer
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.03em' }}>
            Skill Gap & Career Fit
          </h1>
          <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: 1.5, maxWidth: '750px' }}>
            Evaluate your technical skills against industry standard career profiles or copy and paste specific job listings. Identify missing gaps and unlock customized learning roadmaps.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div style={{
          display: 'flex',
          backgroundColor: '#f1f5f9',
          padding: '0.25rem',
          borderRadius: '10px',
          marginBottom: '2rem',
          width: 'fit-content'
        }}>
          <button
            type="button"
            onClick={() => setMode('role')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: 'none',
              padding: '0.625rem 1.25rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              backgroundColor: mode === 'role' ? '#ffffff' : 'transparent',
              color: mode === 'role' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'role' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <Briefcase size={14} />
            Predefined Careers
          </button>
          <button
            type="button"
            onClick={() => setMode('text')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: 'none',
              padding: '0.625rem 1.25rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              backgroundColor: mode === 'text' ? '#ffffff' : 'transparent',
              color: mode === 'text' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'text' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <FileText size={14} />
            Analyze Job Description
          </button>
        </div>

        {/* Top Feature Layout: Gauge and Selector */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem'
        }}>
          
          {/* Circular Gauge Card */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '2.5rem 2rem',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Compatibility Score
            </span>
            
            {/* SVG Circular Ring */}
            <div style={{ position: 'relative', width: '150px', height: '150px', marginBottom: '1.25rem' }}>
              <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke="#e2e8f0"
                  strokeWidth="10"
                />
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke={activeColor}
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
              </svg>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '2.75rem', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1 }}>
                  {score}%
                </span>
                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  MATCH
                </span>
              </div>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.25rem' }}>
              {mode === 'role' ? selectedRole : 'Custom Job Description'}
            </h3>
            
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: activeColor,
              backgroundColor: getScoreBgColor(score),
              padding: '0.25rem 0.75rem',
              borderRadius: '20px',
              border: `1px solid ${activeColor}`
            }}>
              {score >= 90 ? 'Excellent Match' : score >= 75 ? 'Good Match' : score >= 50 ? 'Average Match' : 'Gap Identified'}
            </span>
          </div>

          {/* Interactive Form/Selector Details */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '2rem'
          }}>
            {mode === 'role' ? (
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
                  Target Career Role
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
                    marginBottom: '1.5rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                  }}
                >
                  {Object.keys(ROLE_LIBRARY).map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>

                {bestMatchingRole !== 'N/A' && (
                  <div style={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #d1fae5',
                    borderRadius: '10px',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      backgroundColor: '#10b981',
                      color: 'white',
                      borderRadius: '50%',
                      padding: '0.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Award size={16} />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#15803d', display: 'block', textTransform: 'uppercase' }}>
                        Ideal Recommendation
                      </span>
                      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#14532d' }}>
                        Best Fit: {bestMatchingRole} ({bestMatchingScore}%)
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleCustomJobAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                  Paste Job Listing Text
                </span>
                <textarea
                  value={customJobDescriptionText}
                  onChange={(e) => setCustomJobDescriptionText(e.target.value)}
                  placeholder="Paste details of a job listing here. We will search for standard technical keywords and calculate your resume match..."
                  style={{
                    flex: 1,
                    minHeight: '120px',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.875rem',
                    color: '#334155',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
                
                {customJobDescriptionText.trim().length > 0 && (
                  <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Extracted: <strong>{matching.length + missing.length}</strong> keywords</span>
                    <button
                      type="button"
                      onClick={() => setCustomJobDescriptionText('')}
                      style={{ border: 'none', background: 'none', color: '#ef4444', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Clear
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>

        </div>

        {/* Predefined Career Match Grid (Visible for comparison in both modes) */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
            Built-in Roles Match Grid
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {roleCompatibilities.map((roleComp) => {
              const isActive = mode === 'role' && selectedRole === roleComp.roleName;
              const isBest = bestMatchingRole === roleComp.roleName && bestMatchingScore > 0;
              const compColor = getScoreColor(roleComp.score);

              return (
                <div
                  key={roleComp.roleName}
                  onClick={() => handleRoleCardClick(roleComp.roleName)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: `2px solid ${isActive ? 'var(--theme-accent, #6366f1)' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    padding: '1.25rem',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(99,102,241,0.08)' : '0 2px 4px rgba(0,0,0,0.02)',
                    transform: isActive ? 'translateY(-2px)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.borderColor = '#cbd5e1';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  {/* Best Match Badge */}
                  {isBest && (
                    <span style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '12px',
                      fontSize: '0.625rem',
                      fontWeight: 800,
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '10px',
                      boxShadow: '0 2px 6px rgba(16,185,129,0.3)',
                      letterSpacing: '0.05em'
                    }}>
                      BEST FIT
                    </span>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', paddingRight: '1rem' }}>
                      {roleComp.roleName}
                    </span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 800, color: compColor }}>
                      {roleComp.score}%
                    </span>
                  </div>

                  {/* Compatibility Mini Bar */}
                  <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden', marginBottom: '0.75rem' }}>
                    <div style={{
                      height: '100%',
                      backgroundColor: compColor,
                      width: `${roleComp.score}%`,
                      transition: 'width 0.4s'
                    }}></div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>
                    <span>{roleComp.matching.length} matching</span>
                    <span>{roleComp.missing.length} missing</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skill Gap breakdown lists */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem'
        }}>
          
          {/* Matching Skills */}
          <div style={{ minWidth: 0 }}>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
              borderBottom: '2px solid #d1fae5',
              paddingBottom: '0.5rem'
            }}>
              <CheckCircle size={18} /> Matching Skills ({matching.length})
            </h3>
            {matching.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '0.875rem', fontStyle: 'italic' }}>
                No matching skills found. Make sure technical skills are added to your resume builder.
              </p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {matching.map((skill) => (
                  <span key={skill} style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    backgroundColor: '#ecfdf5',
                    color: '#047857',
                    border: '1px solid #a7f3d0',
                    padding: '0.3rem 0.625rem',
                    borderRadius: '8px'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Missing Skills */}
          <div style={{ minWidth: 0 }}>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
              borderBottom: '2px solid #fef3c7',
              paddingBottom: '0.5rem'
            }}>
              <AlertCircle size={18} /> Missing Skills ({missing.length})
            </h3>
            {missing.length === 0 ? (
              <div style={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #d1fae5',
                borderRadius: '8px',
                padding: '0.75rem',
                fontSize: '0.875rem',
                color: '#166534',
                fontWeight: 500
              }}>
                ✓ Perfect! You have all the matching skills required.
              </div>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {missing.map((skill) => (
                  <span key={skill} style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    backgroundColor: '#fffbeb',
                    color: '#b45309',
                    border: '1px solid #fde68a',
                    padding: '0.3rem 0.625rem',
                    borderRadius: '8px'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Recommended Additions Action Box */}
        {recommendedSkills.length > 0 && (
          <div style={{
            backgroundColor: '#fffbeb',
            border: '1px solid #fde68a',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '2.5rem',
            textAlign: 'left'
          }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#b45309', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              💡 Recommended Skills To Add
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#78350f', lineHeight: 1.4, marginBottom: '0.75rem' }}>
              Closing these skill gaps should be your top priority. Adding these keywords to your resume profile once acquired will significantly boost ATS matches for this track:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {recommendedSkills.map(skill => (
                <span key={skill} style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backgroundColor: '#ffffff',
                  color: '#b45309',
                  border: '1px solid #fcd34d',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Learning Path Timeline */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
            Personalized Skill-Closing Roadmap
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {learningPath.map((phase) => (
              <div 
                key={phase.step} 
                style={{ 
                  display: 'flex', 
                  gap: '1.25rem',
                  position: 'relative'
                }}
              >
                {/* Visual Step bubble with timeline divider */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '32px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--theme-accent, #6366f1)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    zIndex: 2,
                    boxShadow: '0 2px 8px rgba(99,102,241,0.3)'
                  }}>
                    {phase.step}
                  </div>
                  {/* Timeline connector line */}
                  <div style={{
                    width: '2px',
                    flex: 1,
                    backgroundColor: '#e2e8f0',
                    margin: '0.25rem 0',
                    minHeight: '40px'
                  }}></div>
                </div>

                {/* Road Map Card Details */}
                <div style={{
                  flex: 1,
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  textAlign: 'left',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
                  marginBottom: '0.5rem'
                }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {phase.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.45 }}>
                    {phase.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {phase.skills.map((skill) => (
                      <span key={skill} style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(99, 102, 241, 0.06)',
                        color: 'var(--theme-accent, #4f46e5)',
                        border: '1px solid rgba(99, 102, 241, 0.12)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}>
                        <ChevronRight size={10} /> {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SkillGapAnalyzer;
