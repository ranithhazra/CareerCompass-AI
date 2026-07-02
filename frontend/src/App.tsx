import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import ResumeBuilder from './pages/ResumeBuilder';
import Dashboard from './pages/Dashboard';
import ResumeTemplates from './pages/ResumeTemplates';
import type { ResumeTemplate } from './data/templates/index';

const ATSAnalyzer = lazy(() => import('./pages/ATSAnalyzer'));
const SkillGapAnalyzer = lazy(() => import('./pages/SkillGapAnalyzer'));
const CareerRoadmap = lazy(() => import('./pages/CareerRoadmap'));
const CompanyRecommendation = lazy(() => import('./pages/CompanyRecommendation'));
const InterviewPreparation = lazy(() => import('./pages/InterviewPreparation'));
import { INITIAL_DATA } from './data/appData';
import { calculateATSScore } from './utils/analysis/atsAnalysis';
import { calculateJobReadiness } from './utils/analysis/readinessAnalysis';
import { runCareerMatchAndSkillGap } from './utils/analysis/gapAnalysis';
import { generateCareerRoadmap } from './utils/analysis/roadmapAnalysis';
import { calculateCompanyRecommendations } from './utils/analysis/companyAnalysis';
import { generateInterviewPrep } from './utils/analysis/interviewAnalysis';
import type { ResumeData, ThemeType } from './types/types';

// Helper to safely load initial resume data from localStorage with corrupted data handling
const getInitialResumeData = (): ResumeData => {
  try {
    const saved = localStorage.getItem('careercompass-resume-data');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object' && parsed.personalInfo && parsed.skills) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to parse resume data from localStorage. Restoring default template.", error);
    try {
      localStorage.removeItem('careercompass-resume-data');
    } catch (_) {}
  }
  return INITIAL_DATA;
};

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(getInitialResumeData);
  const [theme, setTheme] = useState<ThemeType>(() => {
    try {
      const saved = localStorage.getItem('resume-theme');
      return (saved as ThemeType) || 'modern';
    } catch (e) {
      console.error("Failed to read theme from localStorage", e);
      return 'modern';
    }
  });

  const [selectedRole, setSelectedRole] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('careercompass-selected-role');
      if (saved) return saved;
    } catch (e) {
      console.error("Failed to read selected career path from localStorage", e);
    }
    // Fallback to best matching role computed in real-time based on startup resumeData
    const initialResult = runCareerMatchAndSkillGap(
      resumeData.skills.technical, 
      'Frontend Developer', 
      '', 
      'role'
    );
    return initialResult.bestMatchingRole !== 'N/A' ? initialResult.bestMatchingRole : 'Frontend Developer';
  });

  const [activeTab, setActiveTab] = useState<'templates' | 'builder' | 'ats' | 'dashboard' | 'gap' | 'roadmap' | 'company' | 'interview'>('builder');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Auto-save effects with error resilience
  useEffect(() => {
    try {
      localStorage.setItem('careercompass-resume-data', JSON.stringify(resumeData));
    } catch (error) {
      console.error("Failed to save resume data to localStorage", error);
    }
  }, [resumeData]);

  useEffect(() => {
    try {
      localStorage.setItem('resume-theme', theme);
    } catch (error) {
      console.error("Failed to save theme to localStorage", error);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('careercompass-selected-role', selectedRole);
    } catch (error) {
      console.error("Failed to save selected career path to localStorage", error);
    }
  }, [selectedRole]);

  const handleTabChange = (newTab: typeof activeTab) => {
    setIsAnalyzing(true);
    setActiveTab(newTab);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 400);
  };

  const handleResetResume = () => {
    try {
      localStorage.removeItem('careercompass-resume-data');
      localStorage.removeItem('careercompass-selected-role');
    } catch (e) {
      console.error("Failed to clear localStorage on reset", e);
    }
    setResumeData(INITIAL_DATA);
    
    // Recalculate default role based on INITIAL_DATA
    const initialResult = runCareerMatchAndSkillGap(
      INITIAL_DATA.skills.technical, 
      'Frontend Developer', 
      '', 
      'role'
    );
    setSelectedRole(initialResult.bestMatchingRole !== 'N/A' ? initialResult.bestMatchingRole : 'Frontend Developer');
  };

  // Compute metrics in real-time
  const atsResult = calculateATSScore(resumeData);
  const atsScore = atsResult.totalScore;

  const readinessResult = calculateJobReadiness(resumeData, atsScore);
  const readinessScore = readinessResult.totalScore;

  // Evaluate career matching details using the selected career path
  const careerMatchResult = runCareerMatchAndSkillGap(
    resumeData.skills.technical, 
    selectedRole, 
    '', 
    'role'
  );
  const gapPercentage = careerMatchResult.selectedCompatibility.score;

  // Compute roadmap overall progress in real-time for the selected role
  const roadmapResult = generateCareerRoadmap(resumeData, selectedRole);
  const roadmapProgress = roadmapResult.overallProgress;

  // Compute company recommendations in real-time
  const companyRecommendations = calculateCompanyRecommendations(resumeData, atsScore, readinessScore);
  const eligibleCompaniesCount = companyRecommendations.filter(c => c.isEligible).length;

  // Compute interview preparation metrics in real-time for the selected role
  const interviewResult = generateInterviewPrep(resumeData, selectedRole, atsScore, readinessScore);
  const interviewQuestionsCount = interviewResult.questions.length;

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme);
  };

  const handleUseTemplate = (template: ResumeTemplate) => {
    setResumeData(template.data);
    setTheme(template.theme);
    handleTabChange('builder');
  };

  return (
    <div className="app-container">
      <Navbar 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        atsScore={atsScore}
        readinessScore={readinessScore}
        gapPercentage={gapPercentage}
        roadmapProgress={roadmapProgress}
        eligibleCompaniesCount={eligibleCompaniesCount}
        interviewQuestionsCount={interviewQuestionsCount}
      />

      <Suspense fallback={
        <div className="main-content" style={{ animation: 'fadeIn 0.25s ease-in-out' }}>
          <div className={`resume-paper theme-${theme}`} style={{ 
            maxWidth: '1000px', 
            margin: '0 auto', 
            padding: '2.5rem 2rem', 
            borderRadius: '16px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}>
            <div className="shimmer-effect" style={{ height: '40px', width: '40%', borderRadius: '6px' }} />
            <div className="shimmer-effect" style={{ height: '220px', width: '100%', borderRadius: '10px' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="shimmer-effect" style={{ height: '140px', borderRadius: '10px' }} />
              <div className="shimmer-effect" style={{ height: '140px', borderRadius: '10px' }} />
            </div>
          </div>
        </div>
      }>
        {activeTab === 'templates' && (
          <ResumeTemplates onUseTemplate={handleUseTemplate} />
        )}

        {activeTab === 'builder' && (
          <ResumeBuilder 
            resumeData={resumeData}
            setResumeData={setResumeData}
            theme={theme}
            setTheme={handleThemeChange}
            onResetResume={handleResetResume}
          />
        )}

        {activeTab === 'ats' && (
          <ATSAnalyzer 
            resumeData={resumeData}
            onNavigateToBuilder={() => handleTabChange('builder')}
            theme={theme}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard 
            resumeData={resumeData}
            atsScore={atsScore}
            onNavigateToTab={handleTabChange}
            theme={theme}
          />
        )}

        {activeTab === 'gap' && (
          <SkillGapAnalyzer 
            resumeData={resumeData}
            onNavigateToBuilder={() => handleTabChange('builder')}
            theme={theme}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        )}

        {activeTab === 'roadmap' && (
          <CareerRoadmap 
            resumeData={resumeData}
            onNavigateToBuilder={() => handleTabChange('builder')}
            theme={theme}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        )}

        {activeTab === 'company' && (
          <CompanyRecommendation 
            resumeData={resumeData}
            atsScore={atsScore}
            readinessScore={readinessScore}
            onNavigateToBuilder={() => handleTabChange('builder')}
            theme={theme}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewPreparation 
            resumeData={resumeData}
            atsScore={atsScore}
            readinessScore={readinessScore}
            onNavigateToBuilder={() => handleTabChange('builder')}
            theme={theme}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        )}
      </Suspense>

      <footer style={{ 
        textAlign: 'center', 
        padding: '1.5rem 1rem', 
        borderTop: '1px solid var(--border-color)', 
        marginTop: 'auto',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        backgroundColor: 'rgba(9, 13, 22, 0.9)'
      }}>
        © {new Date().getFullYear()} CareerCompass AI. Designed for modern recruitment. All data resides locally in browser state.
      </footer>

      {/* Real-time Loader Overlay */}
      {isAnalyzing && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(9, 13, 22, 0.82)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: '3px solid rgba(99, 102, 241, 0.08)',
            borderTop: '3px solid var(--theme-accent, #6366f1)',
            animation: 'spin 0.75s linear infinite',
            marginBottom: '1.25rem'
          }} />
          <h3 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            margin: '0 0 0.35rem 0'
          }}>
            Analyzing Resume Stack
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: 0, fontWeight: 500 }}>
            Running local parser audit engine...
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
