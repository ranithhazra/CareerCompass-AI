import React, { useState, useEffect } from 'react';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Cpu, 
  Award, 
  Trophy, 
  Languages as LanguagesIcon, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Download,
  Printer,
  AlertCircle
} from 'lucide-react';
import type { 
  ResumeData, 
  PersonalInfo, 
  Education, 
  Project, 
  Experience, 
  ThemeType 
} from '../types/types';
import ThemeSwitcher from '../components/ThemeSwitcher';
import ResumePreview from '../components/ResumePreview';
import { exportPDF, printResume } from '../utils/resumeUtils';
import { INITIAL_DATA } from '../data/appData';

interface ResumeBuilderProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  onResetResume: () => void;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({
  resumeData,
  setResumeData,
  theme,
  setTheme,
  onResetResume
}) => {
  const [techSkillsText, setTechSkillsText] = useState(resumeData.skills.technical.join(', '));
  const [softSkillsText, setSoftSkillsText] = useState(resumeData.skills.soft.join(', '));

  useEffect(() => {
    setTechSkillsText(resumeData.skills.technical.join(', '));
    setSoftSkillsText(resumeData.skills.soft.join(', '));
  }, [resumeData.skills]);

  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview'>('edit');
  const [showResetModal, setShowResetModal] = useState(false);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    personal: true,
    experience: true,
    projects: false,
    education: false,
    skills: false,
    certifications: false,
    achievements: false,
    languages: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme);
    localStorage.setItem('resume-theme', newTheme);
  };

  const updatePersonalInfo = (field: keyof PersonalInfo, value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleSkillsChange = (type: 'technical' | 'soft', value: string) => {
    if (type === 'technical') {
      setTechSkillsText(value);
    } else {
      setSoftSkillsText(value);
    }
    const array = value.split(',').map(s => s.trim()).filter(Boolean);
    setResumeData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [type]: array
      }
    }));
  };

  const addExperience = () => {
    const newItem: Experience = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      duration: '',
      description: ''
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newItem]
    }));
    setOpenSections(prev => ({ ...prev, experience: true }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(item => item.id !== id)
    }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addProject = () => {
    const newItem: Project = {
      id: `proj-${Date.now()}`,
      title: '',
      description: '',
      technologies: ''
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newItem]
    }));
    setOpenSections(prev => ({ ...prev, projects: true }));
  };

  const removeProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id)
    }));
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addEducation = () => {
    const newItem: Education = {
      id: `edu-${Date.now()}`,
      degree: '',
      college: '',
      cgpa: '',
      graduationYear: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newItem]
    }));
    setOpenSections(prev => ({ ...prev, education: true }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(item => item.id !== id)
    }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addCertification = () => {
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, '']
    }));
    setOpenSections(prev => ({ ...prev, certifications: true }));
  };

  const removeCertification = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, idx) => idx !== index)
    }));
  };

  const updateCertification = (index: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map((item, idx) => idx === index ? value : item)
    }));
  };

  const addAchievement = () => {
    setResumeData(prev => ({
      ...prev,
      achievements: [...prev.achievements, '']
    }));
    setOpenSections(prev => ({ ...prev, achievements: true }));
  };

  const removeAchievement = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      achievements: prev.achievements.filter((_, idx) => idx !== index)
    }));
  };

  const updateAchievement = (index: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      achievements: prev.achievements.map((item, idx) => idx === index ? value : item)
    }));
  };

  const addLanguage = () => {
    setResumeData(prev => ({
      ...prev,
      languages: [...prev.languages, '']
    }));
    setOpenSections(prev => ({ ...prev, languages: true }));
  };

  const removeLanguage = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.filter((_, idx) => idx !== index)
    }));
  };

  const updateLanguage = (index: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map((item, idx) => idx === index ? value : item)
    }));
  };

  return (
    <div className="main-content">
      {/* Mobile Tab Switcher */}
      <div className="mobile-tabs">
        <button 
          className={`mobile-tab-btn ${activeMobileTab === 'edit' ? 'active' : ''}`}
          onClick={() => setActiveMobileTab('edit')}
        >
          Edit Resume Details
        </button>
        <button 
          className={`mobile-tab-btn ${activeMobileTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveMobileTab('preview')}
        >
          Live Preview
        </button>
      </div>

      <div className="builder-layout">
        
        {/* LEFT COLUMN: THE ACCORDION FORM */}
        <div className={`panel form-panel ${activeMobileTab === 'edit' ? 'show-mobile' : ''}`}>
          
          {/* SECTION: PERSONAL INFO */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('personal')}>
              <div className="accordion-header-left">
                <User size={18} className="accordion-icon" />
                <span>Personal Information</span>
              </div>
              {openSections.personal ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.personal && (
              <div className="accordion-content">
                <div className="form-row">
                  <div className="form-group half-width">
                    <label htmlFor="fullName">Full Name</label>
                    <input 
                      id="fullName" 
                      type="text" 
                      placeholder="e.g. Jane Doe"
                      value={resumeData.personalInfo.fullName} 
                      onChange={(e) => updatePersonalInfo('fullName', e.target.value)} 
                    />
                  </div>
                  <div className="form-group half-width">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      id="email" 
                      type="email" 
                      placeholder="e.g. jane.doe@example.com"
                      value={resumeData.personalInfo.email} 
                      onChange={(e) => updatePersonalInfo('email', e.target.value)} 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group half-width">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      id="phone" 
                      type="tel" 
                      placeholder="e.g. +1 (555) 019-2834"
                      value={resumeData.personalInfo.phone} 
                      onChange={(e) => updatePersonalInfo('phone', e.target.value)} 
                    />
                  </div>
                  <div className="form-group half-width">
                    <label htmlFor="location">Location</label>
                    <input 
                      id="location" 
                      type="text" 
                      placeholder="e.g. San Francisco, CA"
                      value={resumeData.personalInfo.location} 
                      onChange={(e) => updatePersonalInfo('location', e.target.value)} 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group half-width">
                    <label htmlFor="linkedin">LinkedIn URL</label>
                    <input 
                      id="linkedin" 
                      type="text" 
                      placeholder="e.g. linkedin.com/in/janedoe"
                      value={resumeData.personalInfo.linkedin} 
                      onChange={(e) => updatePersonalInfo('linkedin', e.target.value)} 
                    />
                  </div>
                  <div className="form-group half-width">
                    <label htmlFor="github">GitHub Profile</label>
                    <input 
                      id="github" 
                      type="text" 
                      placeholder="e.g. github.com/janedoe"
                      value={resumeData.personalInfo.github} 
                      onChange={(e) => updatePersonalInfo('github', e.target.value)} 
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION: EXPERIENCE */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('experience')}>
              <div className="accordion-header-left">
                <Briefcase size={18} className="accordion-icon" />
                <span>Work Experience</span>
              </div>
              {openSections.experience ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.experience && (
              <div className="accordion-content">
                {resumeData.experience.map((exp) => (
                  <div key={exp.id} className="dynamic-item-card">
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeExperience(exp.id)}
                      title="Remove experience"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="form-row">
                      <div className="form-group half-width">
                        <label>Company</label>
                        <input 
                          type="text" 
                          placeholder="e.g. InnovateTech Solutions"
                          value={exp.company} 
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} 
                        />
                      </div>
                      <div className="form-group half-width">
                        <label>Duration</label>
                        <input 
                          type="text" 
                          placeholder="e.g. May 2024 - Present"
                          value={exp.duration} 
                          onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)} 
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Role</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Senior Software Engineer"
                        value={exp.role} 
                        onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Job Description</label>
                      <textarea 
                        placeholder="Describe key responsibilities and accomplishments..."
                        value={exp.description} 
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} 
                      />
                    </div>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addExperience}>
                  <Plus size={16} /> Add Experience
                </button>
              </div>
            )}
          </div>

          {/* SECTION: PROJECTS */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('projects')}>
              <div className="accordion-header-left">
                <Code size={18} className="accordion-icon" />
                <span>Projects</span>
              </div>
              {openSections.projects ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.projects && (
              <div className="accordion-content">
                {resumeData.projects.map((proj) => (
                  <div key={proj.id} className="dynamic-item-card">
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeProject(proj.id)}
                      title="Remove project"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="form-row">
                      <div className="form-group half-width">
                        <label>Project Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. AI Portfolio Optimizer"
                          value={proj.title} 
                          onChange={(e) => updateProject(proj.id, 'title', e.target.value)} 
                        />
                      </div>
                      <div className="form-group half-width">
                        <label>Technologies Used</label>
                        <input 
                          type="text" 
                          placeholder="e.g. React, Python, FastAPI"
                          value={proj.technologies} 
                          onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)} 
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea 
                        placeholder="Detail the project goals, implementation, and results..."
                        value={proj.description} 
                        onChange={(e) => updateProject(proj.id, 'description', e.target.value)} 
                      />
                    </div>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addProject}>
                  <Plus size={16} /> Add Project
                </button>
              </div>
            )}
          </div>

          {/* SECTION: EDUCATION */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('education')}>
              <div className="accordion-header-left">
                <GraduationCap size={18} className="accordion-icon" />
                <span>Education</span>
              </div>
              {openSections.education ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.education && (
              <div className="accordion-content">
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="dynamic-item-card">
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeEducation(edu.id)}
                      title="Remove education"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="form-row">
                      <div className="form-group half-width">
                        <label>Institution / College</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Stanford University"
                          value={edu.college} 
                          onChange={(e) => updateEducation(edu.id, 'college', e.target.value)} 
                        />
                      </div>
                      <div className="form-group half-width">
                        <label>Graduation Year</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 2025"
                          value={edu.graduationYear} 
                          onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)} 
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group half-width">
                        <label>Degree / Program</label>
                        <input 
                          type="text" 
                          placeholder="e.g. B.S. in Computer Science"
                          value={edu.degree} 
                          onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} 
                        />
                      </div>
                      <div className="form-group half-width">
                        <label>GPA / CGPA</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 3.95 / 4.0"
                          value={edu.cgpa} 
                          onChange={(e) => updateEducation(edu.id, 'cgpa', e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addEducation}>
                  <Plus size={16} /> Add Education
                </button>
              </div>
            )}
          </div>

          {/* SECTION: SKILLS */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('skills')}>
              <div className="accordion-header-left">
                <Cpu size={18} className="accordion-icon" />
                <span>Skills</span>
              </div>
              {openSections.skills ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.skills && (
              <div className="accordion-content">
                <div className="form-group">
                  <label htmlFor="techSkills">Technical Skills (comma separated)</label>
                  <input 
                    id="techSkills" 
                    type="text" 
                    placeholder="e.g. React, Node.js, Python"
                    value={techSkillsText} 
                    onChange={(e) => handleSkillsChange('technical', e.target.value)} 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="softSkills">Soft Skills (comma separated)</label>
                  <input 
                    id="softSkills" 
                    type="text" 
                    placeholder="e.g. Teamwork, Communication, Problem Solving"
                    value={softSkillsText} 
                    onChange={(e) => handleSkillsChange('soft', e.target.value)} 
                  />
                </div>
              </div>
            )}
          </div>

          {/* SECTION: CERTIFICATIONS */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('certifications')}>
              <div className="accordion-header-left">
                <Award size={18} className="accordion-icon" />
                <span>Certifications</span>
              </div>
              {openSections.certifications ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.certifications && (
              <div className="accordion-content">
                {resumeData.certifications.map((cert, index) => (
                  <div key={index} className="form-group" style={{ position: 'relative', marginBottom: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="e.g. AWS Certified Solutions Architect"
                      value={cert} 
                      onChange={(e) => updateCertification(index, e.target.value)} 
                      style={{ paddingRight: '2.5rem', width: '100%' }}
                    />
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeCertification(index)}
                      style={{ top: '50%', transform: 'translateY(-50%)', right: '0.5rem' }}
                      title="Remove certification"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addCertification} style={{ marginTop: '0.5rem' }}>
                  <Plus size={16} /> Add Certification
                </button>
              </div>
            )}
          </div>

          {/* SECTION: ACHIEVEMENTS */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('achievements')}>
              <div className="accordion-header-left">
                <Trophy size={18} className="accordion-icon" />
                <span>Achievements</span>
              </div>
              {openSections.achievements ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.achievements && (
              <div className="accordion-content">
                {resumeData.achievements.map((ach, index) => (
                  <div key={index} className="form-group" style={{ position: 'relative', marginBottom: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="e.g. Winner of hackathon 2024"
                      value={ach} 
                      onChange={(e) => updateAchievement(index, e.target.value)} 
                      style={{ paddingRight: '2.5rem', width: '100%' }}
                    />
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeAchievement(index)}
                      style={{ top: '50%', transform: 'translateY(-50%)', right: '0.5rem' }}
                      title="Remove achievement"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addAchievement} style={{ marginTop: '0.5rem' }}>
                  <Plus size={16} /> Add Achievement
                </button>
              </div>
            )}
          </div>

          {/* SECTION: LANGUAGES */}
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => toggleSection('languages')}>
              <div className="accordion-header-left">
                <LanguagesIcon size={18} className="accordion-icon" />
                <span>Languages</span>
              </div>
              {openSections.languages ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {openSections.languages && (
              <div className="accordion-content">
                {resumeData.languages.map((lang, index) => (
                  <div key={index} className="form-group" style={{ position: 'relative', marginBottom: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="e.g. English (Fluent)"
                      value={lang} 
                      onChange={(e) => updateLanguage(index, e.target.value)} 
                      style={{ paddingRight: '2.5rem', width: '100%' }}
                    />
                    <button 
                      type="button" 
                      className="remove-btn" 
                      onClick={() => removeLanguage(index)}
                      style={{ top: '50%', transform: 'translateY(-50%)', right: '0.5rem' }}
                      title="Remove language"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button type="button" className="add-btn" onClick={addLanguage} style={{ marginTop: '0.5rem' }}>
                  <Plus size={16} /> Add Language
                </button>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: PREVIEW CONTAINER */}
        <div className={`sticky-preview desktop-only-preview ${activeMobileTab === 'preview' ? 'show-mobile' : ''}`}>
          <ThemeSwitcher currentTheme={theme} onThemeChange={handleThemeChange} />
          
          {/* Action Buttons Toolbar */}
          <div className="preview-actions-toolbar" style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <button 
              type="button"
              className="btn btn-primary" 
              style={{ flex: 1 }} 
              onClick={() => exportPDF('resume-preview-document', `${resumeData.personalInfo.fullName.trim().replace(/\s+/g, '_') || 'resume'}_cv.pdf`)}
            >
              <Download size={16} /> Download PDF
            </button>
            <button 
              type="button"
              className="btn" 
              style={{ 
                flex: 1, 
                backgroundColor: 'rgba(255,255,255,0.08)', 
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)' 
              }}
              onClick={printResume}
            >
              <Printer size={16} /> Print Resume
            </button>
          </div>

          {/* Reset Resume Button */}
          <button 
            type="button"
            className="btn" 
            style={{ 
              width: '100%', 
              backgroundColor: 'rgba(239, 68, 68, 0.08)', 
              color: '#ef4444',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease',
              fontWeight: 600
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            }}
            onClick={() => setShowResetModal(true)}
          >
            <Trash2 size={16} /> Reset Resume Data
          </button>

          <ResumePreview data={resumeData} theme={theme} />
        </div>

      </div>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(9, 13, 22, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '2.5rem 2rem',
            maxWidth: '450px',
            width: '90%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#1e293b'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <AlertCircle size={32} />
            </div>
            
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              marginBottom: '0.75rem',
              color: '#0f172a',
              letterSpacing: '-0.02em',
              marginTop: 0
            }}>
              Reset Resume Data?
            </h3>
            
            <p style={{
              fontSize: '0.95rem',
              color: '#64748b',
              lineHeight: 1.6,
              marginBottom: '2rem',
              marginTop: 0
            }}>
              Are you sure you want to reset your resume data back to the default template? This will clear all your custom edits. This action cannot be undone.
            </p>
            
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#475569',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetResume();
                  setTechSkillsText(INITIAL_DATA.skills.technical.join(', '));
                  setSoftSkillsText(INITIAL_DATA.skills.soft.join(', '));
                  setShowResetModal(false);
                }}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#dc2626'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ef4444'}
              >
                Yes, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeBuilder;
