import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle, 
  Award, 
  Briefcase, 
  Building2, 
  Info,
  SlidersHorizontal
} from 'lucide-react';
import type { ResumeData, ThemeType } from '../types/types';
import { calculateCompanyRecommendations } from '../utils/analysis/companyAnalysis';
import type { CompanyMatchResult } from '../utils/analysis/companyAnalysis';

interface CompanyRecommendationProps {
  resumeData: ResumeData;
  atsScore: number;
  readinessScore: number;
  onNavigateToBuilder: () => void;
  theme: ThemeType;
}

export const CompanyRecommendation: React.FC<CompanyRecommendationProps> = ({ 
  resumeData, 
  atsScore, 
  readinessScore,
  onNavigateToBuilder,
  theme
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | 'tier1' | 'tier2'>('all');

  // Compute recommendations in real-time
  const recommendations = calculateCompanyRecommendations(resumeData, atsScore, readinessScore);

  // Filter based on selected tier
  const filteredRecommendations = recommendations.filter(result => {
    if (tierFilter === 'tier1') return result.company.tier === 1;
    if (tierFilter === 'tier2') return result.company.tier === 2;
    return true;
  });

  // Separate into "Recommended" (Eligible >= 70%) and "Target Next" (Ineligible < 70%)
  const recommendedCompanies = filteredRecommendations.filter(r => r.isEligible);
  const targetNextCompanies = filteredRecommendations.filter(r => !r.isEligible);

  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10b981'; // Emerald
    if (score >= 70) return '#6366f1'; // Indigo
    if (score >= 50) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 85) return '#d1fae5';
    if (score >= 70) return '#e0e7ff';
    if (score >= 50) return '#fef3c7';
    return '#fee2e2';
  };

  // Helper to render a company card
  const renderCompanyCard = (result: CompanyMatchResult) => {
    const { company, eligibilityScore, skillMatch, atsMatch, readinessMatch, missingRequiredSkills, missingPreferredSkills, suggestions } = result;
    const activeColor = getScoreColor(eligibilityScore);
    const activeBg = getScoreBgColor(eligibilityScore);

    return (
      <div 
        key={company.name}
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01), 0 2px 4px -1px rgba(0,0,0,0.01)',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.05), 0 4px 6px -2px rgba(0,0,0,0.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.01), 0 2px 4px -1px rgba(0,0,0,0.01)';
        }}
      >
        {/* Top Header: Company Name, Tier, and Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: company.tier === 2 ? 'rgba(99, 102, 241, 0.08)' : 'rgba(16, 185, 129, 0.08)',
              color: company.tier === 2 ? 'var(--theme-accent, #6366f1)' : '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.1rem',
              border: `1px solid ${company.tier === 2 ? 'rgba(99, 102, 241, 0.15)' : 'rgba(16, 185, 129, 0.15)'}`
            }}>
              {company.name.charAt(0)}
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {company.name}
              </h3>
              <span style={{ 
                fontSize: '0.65rem', 
                fontWeight: 700, 
                color: company.tier === 2 ? '#6366f1' : '#10b981',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {company.tier === 2 ? 'Tier 2 • Consulting' : 'Tier 1 • Tech Services'}
              </span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '0.25rem'
          }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: activeColor,
              backgroundColor: activeBg,
              padding: '0.2rem 0.5rem',
              borderRadius: '6px',
              border: `1px solid ${activeColor}`
            }}>
              {eligibilityScore}% Eligible
            </span>
          </div>
        </div>

        {/* Progress Gauges Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.75rem',
          backgroundColor: '#f8fafc',
          padding: '0.75rem',
          borderRadius: '8px',
          border: '1px solid #f1f5f9'
        }}>
          <div>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>
              Skill Match
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px', flex: 1, overflow: 'hidden' }}>
                <div style={{ height: '100%', backgroundColor: getProgressColor(skillMatch), width: `${skillMatch}%` }}></div>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#334155' }}>{skillMatch}%</span>
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>
              ATS Match
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px', flex: 1, overflow: 'hidden' }}>
                <div style={{ height: '100%', backgroundColor: getProgressColor(atsMatch), width: `${atsMatch}%` }}></div>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#334155' }}>{atsMatch}%</span>
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>
              Readiness
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{ height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px', flex: 1, overflow: 'hidden' }}>
                <div style={{ height: '100%', backgroundColor: getProgressColor(readinessMatch), width: `${readinessMatch}%` }}></div>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#334155' }}>{readinessMatch}%</span>
            </div>
          </div>
        </div>

        {/* Skills breakdown section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
          {/* Required Gaps */}
          {missingRequiredSkills.length > 0 && (
            <div>
              <span style={{ color: '#ef4444', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
                <AlertCircle size={12} /> Missing Required Skills:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {missingRequiredSkills.map(skill => (
                  <span key={skill} style={{ fontSize: '0.7rem', backgroundColor: '#fee2e2', color: '#ef4444', padding: '0.15rem 0.4rem', borderRadius: '4px', fontWeight: 600 }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Preferred Gaps */}
          {missingPreferredSkills.length > 0 && (
            <div>
              <span style={{ color: '#b45309', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
                <Info size={12} /> Missing Preferred Skills:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {missingPreferredSkills.map(skill => (
                  <span key={skill} style={{ fontSize: '0.7rem', backgroundColor: '#fef3c7', color: '#b45309', padding: '0.15rem 0.4rem', borderRadius: '4px', fontWeight: 600 }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* All Met indicator */}
          {missingRequiredSkills.length === 0 && missingPreferredSkills.length === 0 && (
            <div style={{ color: '#166534', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#f0fdf4', padding: '0.5rem', borderRadius: '6px' }}>
              <CheckCircle size={14} style={{ color: '#10b981' }} />
              <span>All target tech skills fully match your resume!</span>
            </div>
          )}
        </div>

        {/* Dynamic Action Plan Checklist */}
        {suggestions.length > 0 && (
          <div style={{
            borderTop: '1px solid #f1f5f9',
            paddingTop: '0.75rem',
            marginTop: 'auto'
          }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>
              Suggestions to get Hired:
            </span>
            <ul style={{ paddingLeft: '1rem', color: '#475569', fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', lineHeight: 1.35 }}>
              {suggestions.slice(0, 3).map((s, idx) => (
                <li key={idx} style={{ color: s.includes('required') ? '#dc2626' : '#475569' }}>{s}</li>
              ))}
              {suggestions.length > 3 && (
                <li style={{ color: '#64748b', fontStyle: 'italic', listStyle: 'none' }}>+ {suggestions.length - 3} more tips</li>
              )}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const getProgressColor = (val: number) => {
    if (val === 100) return '#10b981';
    if (val >= 70) return '#6366f1';
    if (val >= 50) return '#f59e0b';
    return '#ef4444';
  };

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

        {/* Page title header */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--theme-accent, #6366f1)' }}>
            <Building2 size={20} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Placement & Company Recommendation
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0.5rem 0', letterSpacing: '-0.03em' }}>
            Company Compatibility Match
          </h1>
          <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: 1.5, maxWidth: '750px' }}>
            Evaluate your placement readiness index across 10 top technology organizations. Compatibility incorporates Skill Gaps ($40\%$), ATS parser compatibility ($30\%$), and Job Readiness ($30\%$).
          </p>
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
            <span>Filter by Placement Tier:</span>
          </div>

          <div style={{ display: 'flex', gap: '0.35rem', backgroundColor: '#e2e8f0', padding: '0.2rem', borderRadius: '8px' }}>
            <button
              type="button"
              onClick={() => setTierFilter('all')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: tierFilter === 'all' ? '#ffffff' : 'transparent',
                color: tierFilter === 'all' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              All Companies
            </button>
            <button
              type="button"
              onClick={() => setTierFilter('tier1')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: tierFilter === 'tier1' ? '#ffffff' : 'transparent',
                color: tierFilter === 'tier1' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              Tier 1 (Services)
            </button>
            <button
              type="button"
              onClick={() => setTierFilter('tier2')}
              style={{
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: tierFilter === 'tier2' ? '#ffffff' : 'transparent',
                color: tierFilter === 'tier2' ? '#0f172a' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              Tier 2 (Consulting)
            </button>
          </div>
        </div>

        {/* Section 1: Recommended Placements (Eligible >= 70%) */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 800, 
            color: '#10b981', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            marginBottom: '1.25rem', 
            borderBottom: '2px solid #d1fae5', 
            paddingBottom: '0.5rem' 
          }}>
            <Award size={18} /> Recommended Placements ({recommendedCompanies.length})
          </h2>

          {recommendedCompanies.length === 0 ? (
            <div style={{
              backgroundColor: '#fffbeb',
              border: '1px solid #fde68a',
              borderRadius: '10px',
              padding: '1.5rem',
              textAlign: 'center',
              color: '#92400e'
            }}>
              <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>⚠</span>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.25rem' }}>No Eligible recommendations Found</h4>
              <p style={{ fontSize: '0.85rem', color: '#b45309', margin: 0, lineHeight: 1.4 }}>
                Your current scores and technical skills do not meet the minimum eligibility threshold ($70\%$) for any company in the database. Close missing gaps listed under <strong>"Companies to Target Next"</strong> below to get recommended.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {recommendedCompanies.map(renderCompanyCard)}
            </div>
          )}
        </div>

        {/* Section 2: Companies to Target Next (Ineligible < 70%) */}
        <div>
          <h2 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 800, 
            color: '#f59e0b', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            marginBottom: '1.25rem', 
            borderBottom: '2px solid #fef3c7', 
            paddingBottom: '0.5rem' 
          }}>
            <Briefcase size={18} /> Companies to Target Next ({targetNextCompanies.length})
          </h2>

          {targetNextCompanies.length === 0 ? (
            <div style={{
              backgroundColor: '#f0fdf4',
              border: '1px solid #d1fae5',
              borderRadius: '10px',
              padding: '1.5rem',
              textAlign: 'center',
              color: '#166534',
              fontWeight: 600
            }}>
              🎉 Congratulations! You have unlocked eligibility ($70\%+$) for all companies in the database!
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {targetNextCompanies.map(renderCompanyCard)}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default CompanyRecommendation;
