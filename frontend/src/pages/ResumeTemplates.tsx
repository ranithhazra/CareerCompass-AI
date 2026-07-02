import React, { useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { templates } from '../data/templates/index';
import type { ResumeTemplate } from '../data/templates/index';
import ResumeTemplateCard from '../components/ResumeTemplateCard';
import ResumePreviewModal from '../components/ResumePreviewModal';

interface ResumeTemplatesProps {
  onUseTemplate: (template: ResumeTemplate) => void;
}

export const ResumeTemplates: React.FC<ResumeTemplatesProps> = ({ onUseTemplate }) => {
  const [previewTemplate, setPreviewTemplate] = useState<ResumeTemplate | null>(null);

  const handlePreview = (template: ResumeTemplate) => {
    setPreviewTemplate(template);
  };

  const handleClosePreview = () => {
    setPreviewTemplate(null);
  };

  const handleUseTemplate = (template: ResumeTemplate) => {
    setPreviewTemplate(null);
    onUseTemplate(template);
  };

  return (
    <div className="main-content templates-page-container animate-fade-in">
      <div className="templates-header">
        <div className="templates-header-icon">
          <LayoutGrid size={24} />
        </div>
        <h1 className="templates-title">Resume Templates Gallery</h1>
        <p className="templates-subtitle">
          Choose from 5 professionally pre-designed, ATS-friendly layouts.
          Select "Use Template" to auto-populate the Builder and customize it with your own details.
        </p>
      </div>

      <div className="templates-grid">
        {templates.map((template) => (
          <ResumeTemplateCard
            key={template.id}
            template={template}
            onPreview={handlePreview}
            onUse={handleUseTemplate}
          />
        ))}
      </div>

      {previewTemplate && (
        <ResumePreviewModal
          template={previewTemplate}
          onClose={handleClosePreview}
          onUse={handleUseTemplate}
        />
      )}
    </div>
  );
};

export default ResumeTemplates;
