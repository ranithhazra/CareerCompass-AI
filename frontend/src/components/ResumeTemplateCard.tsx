import React from 'react';
import { Eye, Zap, ShieldCheck, Sparkles, Award } from 'lucide-react';
import type { ResumeTemplate } from '../data/templates/index';

interface ResumeTemplateCardProps {
  template: ResumeTemplate;
  onPreview: (template: ResumeTemplate) => void;
  onUse: (template: ResumeTemplate) => void;
}

export const ResumeTemplateCard: React.FC<ResumeTemplateCardProps> = ({ template, onPreview, onUse }) => {
  return (
    <div className="template-card premium-card">
      <div className="template-thumbnail-wrapper">
        <img src={template.thumbnail} alt={template.name} className="template-thumbnail" />
        <div className="template-overlay">
          <button 
            type="button" 
            className="btn btn-primary template-use-overlay-btn"
            onClick={() => onUse(template)}
          >
            <Zap size={16} /> Use Template
          </button>
        </div>
      </div>
      <div className="template-info">
        <div className="template-badges">
          <span className={`badge-pill ${template.badge === 'Modern' ? 'badge-modern' : 'badge-professional'}`}>
            {template.badge === 'Modern' ? <Sparkles size={12} /> : <Award size={12} />}
            {template.badge}
          </span>
          {template.atsFriendly && (
            <span className="badge-pill badge-ats">
              <ShieldCheck size={12} />
              ATS Friendly
            </span>
          )}
        </div>
        <h3 className="template-name">{template.name}</h3>
        <p className="template-description">{template.description}</p>
        <div className="template-actions">
          <button 
            type="button" 
            className="btn btn-secondary" 
            style={{ 
              flex: 1, 
              gap: '0.35rem', 
              backgroundColor: 'rgba(255,255,255,0.06)', 
              color: 'var(--text-primary)', 
              border: '1px solid var(--border-color)',
              fontSize: '0.8rem',
              padding: '0.5rem 1rem'
            }}
            onClick={() => onPreview(template)}
          >
            <Eye size={14} /> Preview
          </button>
          <button 
            type="button" 
            className="btn btn-primary" 
            style={{ 
              flex: 1, 
              gap: '0.35rem',
              fontSize: '0.8rem',
              padding: '0.5rem 1rem'
            }}
            onClick={() => onUse(template)}
          >
            <Zap size={14} /> Use Template
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeTemplateCard;
