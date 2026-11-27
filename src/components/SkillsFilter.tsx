import React, { useState } from 'react';
import { SkillCategory, SkillItem } from '../types/portfolio';

interface SkillsFilterProps {
  skills: SkillItem[];
}

export const SkillsFilter: React.FC<SkillsFilterProps> = ({ skills }) => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const categories: { label: string; key: SkillCategory }[] = [
    { label: 'All Skills', key: 'all' },
    { label: 'Frontend & React', key: 'frontend' },
    { label: 'WordPress & CMS', key: 'wordpress' },
    { label: 'Salesforce (LWC/Apex)', key: 'salesforce' },
    { label: 'AI / ML & Vision', key: 'aiml' },
    { label: 'Power BI & Analytics', key: 'powerbi' },
    { label: 'Backend & Tools', key: 'backend' }
  ];

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  return (
    <div>
      <div className="skills-tabs">
        {categories.map(cat => (
          <button
            key={cat.key}
            type="button"
            className={`skill-tab-btn ${activeCategory === cat.key ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filtered.map(skill => (
          <div key={skill.id} className="skill-card">
            <div className="skill-icon-wrap">{skill.icon}</div>
            <div className="skill-info">
              <h4>{skill.name}</h4>
              <span>{skill.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
