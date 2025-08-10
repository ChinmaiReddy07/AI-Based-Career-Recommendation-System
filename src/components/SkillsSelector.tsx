import React from 'react';
import { Skill } from '../types';
import { skillsDatabase } from '../data/careers';
import { Check } from 'lucide-react';

interface SkillsSelectorProps {
  selectedSkills: Skill[];
  onSkillToggle: (skill: Skill) => void;
}

export const SkillsSelector: React.FC<SkillsSelectorProps> = ({
  selectedSkills,
  onSkillToggle
}) => {
  const categories = ['technical', 'analytical', 'creative', 'soft'] as const;
  const categoryLabels = {
    technical: 'Technical Skills',
    analytical: 'Analytical Skills', 
    creative: 'Creative Skills',
    soft: 'Soft Skills'
  };

  const categoryColors = {
    technical: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200',
    analytical: 'bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200',
    creative: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200',
    soft: 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200'
  };

  const selectedCategoryColors = {
    technical: 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700',
    analytical: 'bg-purple-600 text-white border-purple-600 hover:bg-purple-700',
    creative: 'bg-green-600 text-white border-green-600 hover:bg-green-700',
    soft: 'bg-orange-600 text-white border-orange-600 hover:bg-orange-700'
  };

  const isSelected = (skill: Skill) => 
    selectedSkills.some(s => s.id === skill.id);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          What are your skills?
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Select all skills that apply to you. Don't worry if you're still learning some of them!
        </p>
      </div>

      {categories.map(category => (
        <div key={category} className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">
            {categoryLabels[category]}
          </h3>
          <div className="flex flex-wrap gap-3">
            {skillsDatabase
              .filter(skill => skill.category === category)
              .map(skill => {
                const selected = isSelected(skill);
                const colorClasses = selected 
                  ? selectedCategoryColors[category]
                  : categoryColors[category];
                
                return (
                  <button
                    key={skill.id}
                    onClick={() => onSkillToggle(skill)}
                    className={`
                      px-4 py-2 rounded-full border-2 font-medium transition-all duration-200 
                      transform hover:scale-105 active:scale-95 flex items-center gap-2
                      ${colorClasses}
                    `}
                  >
                    {selected && <Check size={16} />}
                    {skill.name}
                  </button>
                );
              })}
          </div>
        </div>
      ))}

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Selected:</strong> {selectedSkills.length} skills
        </p>
      </div>
    </div>
  );
};