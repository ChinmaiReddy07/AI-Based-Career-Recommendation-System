import React, { useState } from 'react';
import { Skill, Preferences, CareerMatch } from './types';
import { SkillsSelector } from './components/SkillsSelector';
import { PreferencesForm } from './components/PreferencesForm';
import { RecommendationResults } from './components/RecommendationResults';
import { ProgressBar } from './components/ProgressBar';
import { RecommendationEngine } from './utils/recommendationEngine';
import { Brain, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

type Step = 'welcome' | 'skills' | 'preferences' | 'results';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('welcome');
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([]);
  const [preferences, setPreferences] = useState<Preferences>({
    workEnvironment: 'flexible',
    salaryExpectation: 'mid',
    workLifeBalance: 3,
    teamSize: 'medium',
    travelWillingness: 2,
    industryPreferences: [],
    careerStage: 'entry'
  });
  const [recommendations, setRecommendations] = useState<CareerMatch[]>([]);

  const handleSkillToggle = (skill: Skill) => {
    setSelectedSkills(prev => {
      const exists = prev.find(s => s.id === skill.id);
      if (exists) {
        return prev.filter(s => s.id !== skill.id);
      }
      return [...prev, skill];
    });
  };

  const handlePreferenceChange = (key: keyof Preferences, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const generateRecommendations = () => {
    const engine = new RecommendationEngine();
    const results = engine.generateRecommendations(selectedSkills, preferences);
    setRecommendations(results);
    setCurrentStep('results');
  };

  const resetForm = () => {
    setCurrentStep('welcome');
    setSelectedSkills([]);
    setPreferences({
      workEnvironment: 'flexible',
      salaryExpectation: 'mid',
      workLifeBalance: 3,
      teamSize: 'medium',
      travelWillingness: 2,
      industryPreferences: [],
      careerStage: 'entry'
    });
    setRecommendations([]);
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'welcome': return 0;
      case 'skills': return 1;
      case 'preferences': return 2;
      case 'results': return 3;
      default: return 0;
    }
  };

  const canProceedFromSkills = selectedSkills.length > 0;
  const canGenerateRecommendations = selectedSkills.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {currentStep !== 'welcome' && (
          <div className="max-w-4xl mx-auto mb-8">
            <ProgressBar currentStep={getStepNumber()} totalSteps={3} />
          </div>
        )}

        {currentStep === 'welcome' && (
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
                <Brain className="text-white" size={40} />
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                AI Career Recommendation System
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Discover your perfect career path with our intelligent recommendation engine. 
                We'll analyze your skills and preferences to suggest careers that match your unique profile.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-blue-600 mb-4">
                  <Sparkles size={32} className="mx-auto" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Smart Matching</h3>
                <p className="text-gray-600 text-sm">Advanced AI analyzes your skills and preferences</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-purple-600 mb-4">
                  <Brain size={32} className="mx-auto" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Personalized Results</h3>
                <p className="text-gray-600 text-sm">Get tailored career recommendations just for you</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-green-600 mb-4">
                  <ArrowRight size={32} className="mx-auto" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Action Steps</h3>
                <p className="text-gray-600 text-sm">Clear next steps to achieve your career goals</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('skills')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        )}

        {currentStep === 'skills' && (
          <div className="max-w-6xl mx-auto">
            <SkillsSelector
              selectedSkills={selectedSkills}
              onSkillToggle={handleSkillToggle}
            />
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentStep('welcome')}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                Back
              </button>
              <button
                onClick={() => setCurrentStep('preferences')}
                disabled={!canProceedFromSkills}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  canProceedFromSkills
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next: Preferences
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {currentStep === 'preferences' && (
          <div className="max-w-4xl mx-auto">
            <PreferencesForm
              preferences={preferences}
              onPreferenceChange={handlePreferenceChange}
            />
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentStep('skills')}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                Back to Skills
              </button>
              <button
                onClick={generateRecommendations}
                disabled={!canGenerateRecommendations}
                className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                  canGenerateRecommendations
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Sparkles size={20} />
                Get My Recommendations
              </button>
            </div>
          </div>
        )}

        {currentStep === 'results' && (
          <div className="max-w-6xl mx-auto">
            <RecommendationResults
              recommendations={recommendations}
              onStartOver={resetForm}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;