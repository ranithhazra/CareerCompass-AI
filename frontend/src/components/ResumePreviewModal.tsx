import React from 'react';
import { X, Zap } from 'lucide-react';
import type { ResumeTemplate } from '../data/templates/index';
import ResumePreview from './ResumePreview';

interface ResumePreviewModalProps {
  template: ResumeTemplate;
  onClose: () => void;
  onUse: (template: ResumeTemplate) => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ template, onClose, onUse }) => {
  return (
    <div className="preview-modal-backdrop" onClick={onClose}>
      <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="preview-modal-header">
          <div>
            <h2 className="preview-modal-title">{template.name} Preview</h2>
            <p className="preview-modal-subtitle">{template.description}</p>
          </div>
          <button type="button" className="preview-modal-close" onClick={onClose} aria-label="Close Preview">
            <X size={20} />
          </button>
        </div>
        <div className="preview-modal-body">
          <div className="preview-modal-resume-container">
            <ResumePreview data={template.data} theme={template.theme} />
          </div>
        </div>
        <div className="preview-modal-footer">
          <button 
            type="button" 
            className="btn" 
            style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
            onClick={onClose}
          >
            Close
          </button>
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={() => onUse(template)}
          >
            <Zap size={15} /> Use This Template
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumePreviewModal;
