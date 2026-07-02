import React from 'react';
import type { ResumeData, ThemeType } from '../types/types';
import { Mail, Phone, MapPin } from 'lucide-react';

const GithubIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


interface ResumePreviewProps {
  data: ResumeData;
  theme: ThemeType;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, theme }) => {
  const { personalInfo, education, experience, projects, skills, certifications, achievements, languages, interests } = data;

  const renderContactInfo = () => {
    return (
      <div className="resume-contact">
        {personalInfo.email && (
          <span className="resume-contact-item">
            <Mail size={12} />
            <a href={`mailto:${personalInfo.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
              {personalInfo.email}
            </a>
          </span>
        )}
        {personalInfo.phone && (
          <span className="resume-contact-item">
            <Phone size={12} />
            {personalInfo.phone}
          </span>
        )}
        {personalInfo.location && (
          <span className="resume-contact-item">
            <MapPin size={12} />
            {personalInfo.location}
          </span>
        )}
        {personalInfo.linkedin && (
          <span className="resume-contact-item">
            <LinkedinIcon />
            <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              {personalInfo.linkedin.replace(/^(https?:\/\/)?(www\.)?/, '')}
            </a>
          </span>
        )}
        {personalInfo.github && (
          <span className="resume-contact-item">
            <GithubIcon />
            <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              {personalInfo.github.replace(/^(https?:\/\/)?(www\.)?/, '')}
            </a>
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="resume-scroll-container">
      <div className={`resume-paper theme-${theme}`} id="resume-preview-document">
        
        {/* HEADER SECTION */}
        <header className="resume-header">
          {theme === 'professional' ? (
            <>
              <div>
                <h1 className="resume-name">{personalInfo.fullName || 'Your Full Name'}</h1>
                <p className="resume-title">{experience.length > 0 ? experience[0].role : 'Professional Title'}</p>
              </div>
              {renderContactInfo()}
            </>
          ) : (
            <>
              <h1 className="resume-name">{personalInfo.fullName || 'Your Full Name'}</h1>
              {renderContactInfo()}
            </>
          )}
        </header>
        
        {/* PROFILE SUMMARY */}
        {personalInfo.summary && (
          <section className="resume-section">
            <h2 className="resume-section-title">Profile Summary</h2>
            <p className="resume-item-desc" style={{ paddingLeft: theme === 'professional' ? '0.75rem' : '0' }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* EXPERIENCE SECTION */}
        {experience.length > 0 && (
          <section className="resume-section">
            <h2 className="resume-section-title">Work Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="resume-item">
                <div className="resume-item-header">
                  <span>{exp.company}</span>
                  <span>{exp.duration}</span>
                </div>
                <div className="resume-item-sub">
                  <span>{exp.role}</span>
                </div>
                {exp.description && (
                  <p className="resume-item-desc">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* PROJECTS SECTION */}
        {projects.length > 0 && (
          <section className="resume-section">
            <h2 className="resume-section-title">Projects</h2>
            {projects.map((proj) => (
              <div key={proj.id} className="resume-item">
                <div className="resume-item-header">
                  <span>{proj.title}</span>
                  {proj.technologies && (
                    <span style={{ fontSize: '8.5pt', fontWeight: 500, color: 'var(--theme-accent, #4f46e5)' }}>
                      {proj.technologies}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="resume-item-desc" style={{ marginTop: '0.125rem' }}>{proj.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* EDUCATION SECTION */}
        {education.length > 0 && (
          <section className="resume-section">
            <h2 className="resume-section-title">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="resume-item">
                <div className="resume-item-header">
                  <span>{edu.college}</span>
                  <span>{edu.graduationYear}</span>
                </div>
                <div className="resume-item-sub">
                  <span>{edu.degree}</span>
                  {edu.cgpa && <span>GPA: {edu.cgpa}</span>}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* SKILLS SECTION */}
        {((skills.technical && skills.technical.length > 0) || (skills.soft && skills.soft.length > 0)) && (
          <section className="resume-section">
            <h2 className="resume-section-title">Skills</h2>
            {theme === 'corporate' && (
              <div className="skills-grid">
                {skills.technical && skills.technical.length > 0 && (
                  <div className="skills-section-line">
                    <span className="skills-label">Technical Skills: </span>
                    <span>{skills.technical.join(', ')}</span>
                  </div>
                )}
                {skills.soft && skills.soft.length > 0 && (
                  <div className="skills-section-line">
                    <span className="skills-label">Soft Skills: </span>
                    <span>{skills.soft.join(', ')}</span>
                  </div>
                )}
              </div>
            )}

            {theme === 'professional' && (
              <div className="skills-grid">
                {skills.technical && skills.technical.length > 0 && (
                  <div className="skill-row">
                    <span className="skill-label">Technical:</span>
                    <span className="skill-values">{skills.technical.join(', ')}</span>
                  </div>
                )}
                {skills.soft && skills.soft.length > 0 && (
                  <div className="skill-row">
                    <span className="skill-label">Soft Skills:</span>
                    <span className="skill-values">{skills.soft.join(', ')}</span>
                  </div>
                )}
              </div>
            )}

            {theme === 'modern' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {skills.technical && skills.technical.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '9pt', fontWeight: 600, color: 'var(--theme-text-dark)', marginBottom: '0.25rem' }}>Technical Skills</h3>
                    <div className="skills-grid">
                      {skills.technical.map((s, idx) => (
                        <span key={idx} className="skill-pill">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {skills.soft && skills.soft.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '9pt', fontWeight: 600, color: 'var(--theme-text-dark)', marginBottom: '0.25rem' }}>Soft Skills</h3>
                    <div className="skills-grid">
                      {skills.soft.map((s, idx) => (
                        <span key={idx} className="skill-pill" style={{ borderColor: 'rgba(236, 72, 153, 0.2)', backgroundColor: 'rgba(236, 72, 153, 0.05)', color: '#db2777' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* ADDITIONAL SECTIONS */}
        <div style={{ display: 'grid', gridTemplateColumns: (certifications.length > 0 && achievements.length > 0) ? '1fr 1fr' : '1fr', gap: '1rem' }}>
          
          {/* CERTIFICATIONS */}
          {certifications.length > 0 && (
            <section className="resume-section" style={{ marginBottom: 0 }}>
              <h2 className="resume-section-title">Certifications</h2>
              <ul className="list-bullet">
                {certifications.map((cert, idx) => (
                  <li key={idx} style={{ fontSize: '9pt' }}>{cert}</li>
                ))}
              </ul>
            </section>
          )}

          {/* ACHIEVEMENTS */}
          {achievements.length > 0 && (
            <section className="resume-section" style={{ marginBottom: 0 }}>
              <h2 className="resume-section-title">Achievements</h2>
              <ul className="list-bullet">
                {achievements.map((ach, idx) => (
                  <li key={idx} style={{ fontSize: '9pt' }}>{ach}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <section className="resume-section" style={{ marginTop: '1.25rem' }}>
            <h2 className="resume-section-title">Languages</h2>
            <div style={{ display: 'flex', gap: '1rem', paddingLeft: theme === 'corporate' ? '0' : '0.75rem', fontSize: '9pt', color: 'var(--theme-text-light)' }}>
              {languages.map((lang, idx) => (
                <span key={idx} style={{ fontWeight: theme === 'corporate' ? 'bold' : 'normal', color: theme === 'corporate' ? 'var(--theme-text-dark)' : 'inherit' }}>
                  {lang}{idx < languages.length - 1 ? (theme === 'corporate' ? ' •' : ',') : ''}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* INTERESTS */}
        {interests && interests.length > 0 && (
          <section className="resume-section" style={{ marginTop: '1.25rem' }}>
            <h2 className="resume-section-title">Interests</h2>
            <div style={{ display: 'flex', gap: '1rem', paddingLeft: theme === 'corporate' ? '0' : '0.75rem', fontSize: '9pt', color: 'var(--theme-text-light)' }}>
              {interests.join(', ')}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ResumePreview;
