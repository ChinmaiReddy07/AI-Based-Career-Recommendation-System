import React from 'react';
import { CareerMatch } from '../types';
import { TrendingUp, MapPin, Users, DollarSign, CheckCircle, ArrowRight } from 'lucide-react';

interface RecommendationResultsProps {
  recommendations: CareerMatch[];
  onStartOver: () => void;
}

export const RecommendationResults: React.FC<RecommendationResultsProps> = ({
  recommendations,
  onStartOver
}) => {
  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-blue-600 bg-blue-100';
    if (score >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getMatchLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Potential Match';
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Your Career Recommendations
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          Based on your skills and preferences, here are the careers that best match your profile.
        </p>
        <div className="flex justify-center">
          <button
            onClick={onStartOver}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Start Over
          </button>
        </div>
      </div>

      {recommendations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">
            No strong matches found based on your current profile.
          </p>
          <p className="text-gray-500 mb-6">
            Try adjusting your skills or preferences to get better recommendations.
          </p>
          <button
            onClick={onStartOver}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {recommendations.map((career, index) => (
            <div
              key={career.id}
              className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <h3 className="text-2xl font-bold text-gray-900">{career.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-4">{career.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-6">
                    <div className={`px-4 py-2 rounded-full font-medium text-sm ${getMatchColor(career.matchScore)}`}>
                      {career.matchScore}% {getMatchLabel(career.matchScore)}
                    </div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <DollarSign className="text-green-600" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Salary Range</p>
                      <p className="text-sm text-gray-600">{career.salaryRange}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <TrendingUp className="text-blue-600" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Growth Outlook</p>
                      <p className="text-sm text-gray-600">{career.growthOutlook}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <MapPin className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Work Style</p>
                      <p className="text-sm text-gray-600">{career.workEnvironment}</p>
                    </div>
                  </div>
                </div>

                {/* Why This Matches */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Why this matches you:</h4>
                  <div className="grid gap-2">
                    {career.reasonsForMatch.map((reason, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="text-green-600 flex-shrink-0" size={16} />
                        <span className="text-sm text-gray-700">{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Required Skills */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Skills Needed:</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.requiredSkills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Next Steps:</h4>
                  <div className="grid gap-2">
                    {career.nextSteps.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <ArrowRight className="text-blue-600 flex-shrink-0" size={16} />
                        <span className="text-sm text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};