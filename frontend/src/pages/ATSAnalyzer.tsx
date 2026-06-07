import React from 'react';
import { 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Cpu, 
  Award, 
  Briefcase, 
  Code, 
  GraduationCap, 
  User, 
  Trophy 
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { calculateATSScore } from '../utils/analysis/atsAnalysis';

interface ATSAnalyzerProps {
  resumeData: ResumeData;
  onNavigateToBuilder: () => void;
  theme: ThemeType;
}

export const ATSAnalyzer: React.FC<ATSAnalyzerProps> = ({ 
  resumeData, 
  onNavigateToBuilder,
  theme
}) => {
  const result = calculateATSScore(resumeData);
  const { totalScore, classification, categoryScores, maxCategoryScores, strengths, suggestions } = result;

  // Circle path calculation
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (totalScore / 100) * circumference;

  // Determine color matching classification
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10b981'; // Emerald
    if (score >= 75) return '#6366f1'; // Indigo
    if (score >= 60) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  const scoreColor = getScoreColor(totalScore);

  const categoryDetails = [
    { key: 'personalInfo', label: 'Personal Information', score: categoryScores.personalInfo, max: maxCategoryScores.personalInfo, icon: User },
    { key: 'experience', label: 'Work Experience', score: categoryScores.experience, max: maxCategoryScores.experience, icon: Briefcase },
    { key: 'projects', label: 'Projects', score: categoryScores.projects, max: maxCategoryScores.projects, icon: Code },
    { key: 'education', label: 'Education', score: categoryScores.education, max: maxCategoryScores.education, icon: GraduationCap },
    { key: 'technicalSkills', label: 'Technical Skills', score: categoryScores.technicalSkills, max: maxCategoryScores.technicalSkills, icon: Cpu },
    { key: 'softSkills', label: 'Soft Skills', score: categoryScores.softSkills, max: maxCategoryScores.softSkills, icon: User },
    { key: 'certifications', label: 'Certifications', score: categoryScores.certifications, max: maxCategoryScores.certifications, icon: Award },
    { key: 'achievements', label: 'Achievements', score: categoryScores.achievements, max: maxCategoryScores.achievements, icon: Trophy },
  ];

  return (
    <div className="main-content" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      
      {/* Theme wrapper for the ATS dashboard */}
      <div className={`resume-paper theme-${theme}`} style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        padding: '2rem', 
        borderRadius: '16px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        backgroundColor: '#ffffff',
        color: '#1e293b'
      }}>
        
        {/* Back Button */}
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

        {/* ATS Score Header Card */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Circular Score Indicator */}
          <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
            <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: 'rotate(-90deg)' }}>
              {/* Background circle */}
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="transparent"
                stroke="#e2e8f0"
                strokeWidth="10"
              />
              {/* Foreground animated progress circle */}
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="transparent"
                stroke={scoreColor}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1 }}>
                {totalScore}
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ATS Score
              </span>
            </div>
          </div>

          {/* Classification details */}
          <div style={{ flex: '1', minWidth: '250px', textAlign: 'left' }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#64748b',
              letterSpacing: '0.05em'
            }}>
              Resume Analysis Scorecard
            </span>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              Your Resume is <span style={{ color: scoreColor }}>{classification}</span>
            </h1>
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.4 }}>
              This scorecard matches your resume content structure against standard applicant tracking system algorithms. Fix the missing areas below to push your score to the green "Excellent" zone (90+).
            </p>
            
            {/* Visual Classification Scale */}
            <div style={{ display: 'flex', gap: '4px', height: '6px', borderRadius: '3px', overflow: 'hidden', marginTop: '1rem' }}>
              <div style={{ flex: '59', backgroundColor: totalScore <= 59 ? '#ef4444' : '#fee2e2' }} title="Needs Improvement (0-59)"></div>
              <div style={{ flex: '15', backgroundColor: (totalScore >= 60 && totalScore <= 74) ? '#f59e0b' : '#fef3c7' }} title="Average (60-74)"></div>
              <div style={{ flex: '15', backgroundColor: (totalScore >= 75 && totalScore <= 89) ? '#6366f1' : '#e0e7ff' }} title="Good (75-89)"></div>
              <div style={{ flex: '11', backgroundColor: totalScore >= 90 ? '#10b981' : '#d1fae5' }} title="Excellent (90-100)"></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#64748b', fontWeight: 500, marginTop: '0.25rem' }}>
              <span>Needs Imp.</span>
              <span>Average (60)</span>
              <span>Good (75)</span>
              <span>Excellent (90)</span>
            </div>
          </div>
        </div>

        {/* Categories Breakdown */}
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
          Category Score Breakdown
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          {categoryDetails.map((cat) => {
            const IconComponent = cat.icon;
            const pct = (cat.score / cat.max) * 100;
            return (
              <div key={cat.key} style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569' }}>
                    <IconComponent size={16} style={{ color: 'var(--theme-accent, #6366f1)' }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{cat.label}</span>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                    {cat.score}/{cat.max}
                  </span>
                </div>
                {/* Progress Bar */}
                <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    backgroundColor: pct >= 80 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444',
                    width: `${pct}%`,
                    borderRadius: '3px',
                    transition: 'width 0.3s'
                  }}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Strengths and Suggestions Split Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          {/* Strengths */}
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
              <CheckCircle size={18} /> Identified Strengths ({strengths.length})
            </h3>
            {strengths.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>No major strengths identified yet. Start filling in your resume details!</p>
            ) : (
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {strengths.map((str, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #d1fae5',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    fontSize: '0.875rem',
                    color: '#166534',
                    lineHeight: 1.4
                  }}>
                    <span style={{ color: '#10b981', marginTop: '2px', display: 'inline-flex' }}>✔</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Suggestions */}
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
              <AlertCircle size={18} /> Suggestions to Improve ({suggestions.length})
            </h3>
            {suggestions.length === 0 ? (
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                backgroundColor: '#f0fdf4',
                border: '1px solid #d1fae5',
                borderRadius: '8px',
                padding: '0.75rem',
                fontSize: '0.875rem',
                color: '#166534',
                lineHeight: 1.4
              }}>
                <span style={{ color: '#10b981', marginTop: '2px', display: 'inline-flex' }}>✔</span>
                <span>Incredible job! Your resume hits all ATS criteria and has no suggested improvements.</span>
              </div>
            ) : (
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {suggestions.map((sug, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fef3c7',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    fontSize: '0.875rem',
                    color: '#92400e',
                    lineHeight: 1.4
                  }}>
                    <span style={{ color: '#f59e0b', marginTop: '2px', display: 'inline-flex' }}>⚠</span>
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default ATSAnalyzer;
