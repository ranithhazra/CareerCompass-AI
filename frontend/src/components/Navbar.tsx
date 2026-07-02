import React from 'react';
import { Compass, FileText, BarChart3, LayoutDashboard, GitFork, Briefcase, Trophy, LayoutTemplate } from 'lucide-react';

interface NavbarProps {
  activeTab: 'templates' | 'builder' | 'ats' | 'dashboard' | 'gap' | 'roadmap' | 'company' | 'interview';
  onTabChange: (tab: 'templates' | 'builder' | 'ats' | 'dashboard' | 'gap' | 'roadmap' | 'company' | 'interview') => void;
  atsScore: number;
  readinessScore: number;
  gapPercentage: number;
  roadmapProgress: number;
  eligibleCompaniesCount: number;
  interviewQuestionsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  onTabChange, 
  atsScore, 
  readinessScore,
  gapPercentage,
  roadmapProgress,
  eligibleCompaniesCount,
  interviewQuestionsCount
}) => {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">
          <Compass size={20} />
        </div>
        <span className="brand-text">CareerCompass AI</span>
        <span className="brand-tag">Professional Suite</span>
      </div>
      
      <nav style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'templates' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'templates' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'templates' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('templates')}
        >
          <LayoutTemplate size={14} />
          <span className="nav-label">Templates</span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'builder' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'builder' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'builder' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('builder')}
        >
          <FileText size={14} />
          <span className="nav-label">Builder</span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'ats' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'ats' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'ats' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('ats')}
        >
          <BarChart3 size={14} />
          <span className="nav-label">ATS</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: atsScore >= 75 ? 'rgba(16, 185, 129, 0.2)' : atsScore >= 60 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: atsScore >= 75 ? '#34d399' : atsScore >= 60 ? '#fbbf24' : '#f87171',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {atsScore}%
          </span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'dashboard' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'dashboard' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('dashboard')}
        >
          <LayoutDashboard size={14} />
          <span className="nav-label">Dashboard</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: readinessScore >= 90 ? 'rgba(16, 185, 129, 0.2)' : readinessScore >= 75 ? 'rgba(99, 102, 241, 0.2)' : readinessScore >= 60 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: readinessScore >= 90 ? '#34d399' : readinessScore >= 75 ? '#a5b4fc' : readinessScore >= 60 ? '#fbbf24' : '#f87171',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {readinessScore}%
          </span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'gap' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'gap' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'gap' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('gap')}
        >
          <GitFork size={14} />
          <span className="nav-label">Skill Gap</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: gapPercentage >= 75 ? 'rgba(16, 185, 129, 0.2)' : gapPercentage >= 50 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: gapPercentage >= 75 ? '#34d399' : gapPercentage >= 50 ? '#fbbf24' : '#f87171',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {gapPercentage}%
          </span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'roadmap' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'roadmap' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('roadmap')}
        >
          <Compass size={14} />
          <span className="nav-label">Roadmap</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: roadmapProgress >= 75 ? 'rgba(16, 185, 129, 0.2)' : roadmapProgress >= 50 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: roadmapProgress >= 75 ? '#34d399' : roadmapProgress >= 50 ? '#fbbf24' : '#f87171',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {roadmapProgress}%
          </span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'company' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'company' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'company' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('company')}
        >
          <Briefcase size={14} />
          <span className="nav-label">Companies</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: eligibleCompaniesCount >= 5 ? 'rgba(16, 185, 129, 0.2)' : eligibleCompaniesCount >= 1 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: eligibleCompaniesCount >= 5 ? '#34d399' : eligibleCompaniesCount >= 1 ? '#fbbf24' : '#f87171',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {eligibleCompaniesCount}
          </span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'interview' ? 'active' : ''}`}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            background: activeTab === 'interview' ? 'var(--primary)' : 'transparent',
            border: 'none',
            color: activeTab === 'interview' ? 'white' : 'var(--text-secondary)',
            padding: '0.5rem 0.6rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.8rem',
            transition: 'all 0.2s'
          }}
          onClick={() => onTabChange('interview')}
        >
          <Trophy size={14} />
          <span className="nav-label">Interview Prep</span>
          <span 
            style={{ 
              fontSize: '0.6rem', 
              backgroundColor: interviewQuestionsCount >= 7 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
              color: interviewQuestionsCount >= 7 ? '#34d399' : '#fbbf24',
              padding: '0.1rem 0.2rem',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            {interviewQuestionsCount}
          </span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
