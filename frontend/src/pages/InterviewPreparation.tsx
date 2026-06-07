import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  SlidersHorizontal,
  Bookmark
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { generateInterviewPrep } from '../utils/analysis/interviewAnalysis';
import { ROLE_LIBRARY } from '../data/roleLibrary';

interface InterviewPreparationProps {
  resumeData: ResumeData;
  atsScore: number;
  readinessScore: number;
  onNavigateToBuilder: () => void;
  theme: ThemeType;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
}

export const InterviewPreparation: React.FC<InterviewPreparationProps> = ({ 
  resumeData, 
  atsScore, 
  readinessScore,
  onNavigateToBuilder,
  theme,
  selectedRole,
  setSelectedRole
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'hr' | 'technical' | 'project'>('all');
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({});

  // Calculate dynamic interview preparation questions and readiness score
  const prepResult = generateInterviewPrep(resumeData, selectedRole, atsScore, readinessScore);
  const { readinessScore: interviewReadiness, classification, questions } = prepResult;

  // Filter questions based on selected category
  const filteredQuestions = questions.filter(q => {
    if (categoryFilter === 'all') return true;
    return q.category === categoryFilter;
  });

  const getDifficultyColor = (diff: 'Easy' | 'Medium' | 'Hard') => {
    if (diff === 'Easy') return '#10b981'; // Green
    if (diff === 'Medium') return '#6366f1'; // Indigo
    return '#ef4444'; // Rose
  };

  const getDifficultyBgColor = (diff: 'Easy' | 'Medium' | 'Hard') => {
    if (diff === 'Easy') return '#d1fae5';
    if (diff === 'Medium') return '#e0e7ff';
    return '#fee2e2';
  };

  const getReadinessColor = (val: number) => {
    if (val >= 90) return '#10b981'; // Interview Ready
    if (val >= 75) return '#6366f1'; // Strong Candidate
    if (val >= 60) return '#f59e0b'; // Needs Practice
    return '#ef4444'; // Beginner
  };

  const getReadinessBgColor = (val: number) => {
    if (val >= 90) return '#d1fae5';
    if (val >= 75) return '#e0e7ff';
    if (val >= 60) return '#fef3c7';
    return '#fee2e2';
  };

  const toggleExpand = (idx: number) => {
    setExpandedIndices(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const activeReadinessColor = getReadinessColor(interviewReadiness);
  const activeReadinessBg = getReadinessBgColor(interviewReadiness);

  // SVG Gauge calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (interviewReadiness / 100) * circumference;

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

        {/* Header section */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--theme-accent, #6366f1)' }}>
            <HelpCircle size={20} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Interview Preparation Dashboard
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.03em' }}>
            Resume-Aware Interview Prep
          </h1>
          <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: 1.5, maxWidth: '750px' }}>
            Access personalized interview questions generated dynamically using your resume technical projects, skills, and target path. Study expert answer templates and tips.
          </p>
        </div>

        {/* Top: Readiness gauge and Target Path Selector */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem'
        }}>
          
          {/* Circular Interview Readiness Scorecard */}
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
              Interview Readiness Rating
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
                  stroke={activeReadinessColor}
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
                  {interviewReadiness}%
                </span>
                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  READY
                </span>
              </div>
            </div>

            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: activeReadinessColor,
              backgroundColor: activeReadinessBg,
              padding: '0.25rem 0.75rem',
              borderRadius: '20px',
              border: `1px solid ${activeReadinessColor}`
            }}>
              {classification}
            </span>
          </div>

          {/* Path Selector & Weightings Info */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '2rem'
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
              Selected Career Path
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

            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
              Index Weighting Formula
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>ATS Parsing Score Weight</span>
                <strong>30%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Job Readiness Index Weight</span>
                <strong>30%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Selected Path Skills Coverage</span>
                <strong>30%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Professional Profile links</span>
                <strong>10%</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Filter Controls Toolbar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontSize: '0.85rem', fontWeight: 600 }}>
            <SlidersHorizontal size={14} style={{ color: 'var(--theme-accent, #6366f1)' }} />
            <span>Category Filters:</span>
          </div>

          <div style={{ display: 'flex', gap: '0.35rem', backgroundColor: '#e2e8f0', padding: '0.2rem', borderRadius: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: categoryFilter === 'all' ? '#ffffff' : 'transparent',
                color: categoryFilter === 'all' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              All Questions ({questions.length})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('hr')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: categoryFilter === 'hr' ? '#ffffff' : 'transparent',
                color: categoryFilter === 'hr' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              HR / Behavioral (4)
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('technical')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: categoryFilter === 'technical' ? '#ffffff' : 'transparent',
                color: categoryFilter === 'technical' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              Technical Questions (3)
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('project')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: categoryFilter === 'project' ? '#ffffff' : 'transparent',
                color: categoryFilter === 'project' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              Project-Based ({questions.filter(q => q.category === 'project').length})
            </button>
          </div>
        </div>

        {/* Questions Display Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredQuestions.map((q, idx) => {
            const isExpanded = !!expandedIndices[idx];
            const diffColor = getDifficultyColor(q.difficulty);
            const diffBg = getDifficultyBgColor(q.difficulty);

            const categoryText = 
              q.category === 'hr' ? 'HR / Behavioral' : 
              q.category === 'technical' ? 'Technical Focus' : 
              'Project Focus';

            return (
              <div 
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
                  transition: 'border-color 0.2s'
                }}
              >
                {/* Top badges and details */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--theme-accent, #6366f1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.06)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    border: '1px solid rgba(99, 102, 241, 0.12)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <Bookmark size={10} /> {categoryText}
                  </span>

                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    color: diffColor,
                    backgroundColor: diffBg,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px',
                    border: `1px solid ${diffColor}`
                  }}>
                    {q.difficulty}
                  </span>
                </div>

                {/* Question text */}
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.45, textAlign: 'left' }}>
                  {q.question}
                </h3>

                {/* Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleExpand(idx)}
                  style={{
                    alignSelf: 'flex-start',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    border: 'none',
                    background: 'none',
                    color: 'var(--theme-accent, #6366f1)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.06)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                >
                  {isExpanded ? (
                    <>
                      Hide Answer Template <ChevronUp size={14} />
                    </>
                  ) : (
                    <>
                      Reveal Answer Template & Tips <ChevronDown size={14} />
                    </>
                  )}
                </button>

                {/* Collapsible Guidelines & Tips */}
                {isExpanded && (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '1.25rem',
                    textAlign: 'left',
                    animation: 'slideDown 0.2s ease-out'
                  }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Sample Answer Guidelines
                      </span>
                      <p style={{ fontSize: '0.85rem', color: '#1e293b', lineHeight: 1.5, margin: 0 }}>
                        {q.answerGuidelines}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Expert Interview Tip
                      </span>
                      <div style={{
                        fontSize: '0.85rem',
                        color: '#15803d',
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #d1fae5',
                        borderRadius: '6px',
                        padding: '0.75rem',
                        lineHeight: 1.45
                      }}>
                        💡 {q.tips}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default InterviewPreparation;
