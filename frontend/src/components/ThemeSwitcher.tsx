import React from 'react';
import type { ThemeType } from '../types/types';
import { Palette, Award, Briefcase, Sparkles } from 'lucide-react';

interface ThemeSwitcherProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange }) => {
  return (
    <div className="theme-selector-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Palette size={18} className="text-gradient" />
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f3f4f6' }}>Resume Theme</span>
      </div>
      <div className="theme-options">
        <button
          className={`theme-btn ${currentTheme === 'modern' ? 'active' : ''}`}
          onClick={() => onThemeChange('modern')}
          title="Modern: Clean Outfit font with vibrant indigo accents"
        >
          <Sparkles size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
          Modern
        </button>
        <button
          className={`theme-btn ${currentTheme === 'corporate' ? 'active' : ''}`}
          onClick={() => onThemeChange('corporate')}
          title="Corporate: Traditional Georgia serif font with centered layouts"
        >
          <Briefcase size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
          Corporate
        </button>
        <button
          className={`theme-btn ${currentTheme === 'professional' ? 'active' : ''}`}
          onClick={() => onThemeChange('professional')}
          title="Professional: Compact Inter font with minimal teal left borders"
        >
          <Award size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
          Professional
        </button>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
