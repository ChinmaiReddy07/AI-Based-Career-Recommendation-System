import React from 'react';
import { Preferences } from '../types';
import { Slider } from './Slider';

interface PreferencesFormProps {
  preferences: Preferences;
  onPreferenceChange: (key: keyof Preferences, value: any) => void;
}

export const PreferencesForm: React.FC<PreferencesFormProps> = ({
  preferences,
  onPreferenceChange
}) => {
  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 
    'Design', 'Media', 'Consulting', 'Manufacturing', 'Non-Profit'
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Tell us about your preferences
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Help us understand what kind of work environment and career path you're looking for.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Work Environment */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Work Environment</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(['remote', 'office', 'hybrid', 'flexible'] as const).map(option => (
              <button
                key={option}
                onClick={() => onPreferenceChange('workEnvironment', option)}
                className={`
                  p-4 rounded-lg border-2 font-medium transition-all duration-200 capitalize
                  ${preferences.workEnvironment === option
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Career Stage */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Career Stage</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {([
              { value: 'student', label: 'Student' },
              { value: 'entry', label: 'Entry Level' },
              { value: 'career-change', label: 'Career Change' },
              { value: 'advancement', label: 'Advancement' }
            ] as const).map(option => (
              <button
                key={option.value}
                onClick={() => onPreferenceChange('careerStage', option.value)}
                className={`
                  p-4 rounded-lg border-2 font-medium transition-all duration-200
                  ${preferences.careerStage === option.value
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Team Size Preference */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Preferred Team Size</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {([
              { value: 'solo', label: 'Solo Work' },
              { value: 'small', label: 'Small Team (2-5)' },
              { value: 'medium', label: 'Medium Team (6-15)' },
              { value: 'large', label: 'Large Team (15+)' }
            ] as const).map(option => (
              <button
                key={option.value}
                onClick={() => onPreferenceChange('teamSize', option.value)}
                className={`
                  p-4 rounded-lg border-2 font-medium transition-all duration-200 text-center
                  ${preferences.teamSize === option.value
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Work-Life Balance */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Work-Life Balance Priority</h3>
          <Slider
            min={1}
            max={5}
            value={preferences.workLifeBalance}
            onChange={(value) => onPreferenceChange('workLifeBalance', value)}
            labels={['Low Priority', 'Medium-Low', 'Medium', 'Medium-High', 'High Priority']}
          />
        </div>

        {/* Travel Willingness */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Travel Willingness</h3>
          <Slider
            min={1}
            max={5}
            value={preferences.travelWillingness}
            onChange={(value) => onPreferenceChange('travelWillingness', value)}
            labels={['No Travel', 'Minimal', 'Occasional', 'Frequent', 'Extensive Travel']}
          />
        </div>

        {/* Industry Preferences */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Industry Interests</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {industries.map(industry => (
              <button
                key={industry}
                onClick={() => {
                  const newPrefs = preferences.industryPreferences.includes(industry)
                    ? preferences.industryPreferences.filter(i => i !== industry)
                    : [...preferences.industryPreferences, industry];
                  onPreferenceChange('industryPreferences', newPrefs);
                }}
                className={`
                  p-3 rounded-lg border-2 font-medium transition-all duration-200 text-sm
                  ${preferences.industryPreferences.includes(industry)
                    ? 'border-green-600 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};