export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'creative' | 'analytical';
  level?: number;
}

export interface Preferences {
  workEnvironment: 'remote' | 'office' | 'hybrid' | 'flexible';
  salaryExpectation: 'entry' | 'mid' | 'senior' | 'executive';
  workLifeBalance: number; // 1-5 scale
  teamSize: 'solo' | 'small' | 'medium' | 'large';
  travelWillingness: number; // 1-5 scale
  industryPreferences: string[];
  careerStage: 'student' | 'entry' | 'career-change' | 'advancement';
}

export interface CareerMatch {
  id: string;
  title: string;
  description: string;
  matchScore: number;
  salaryRange: string;
  growthOutlook: string;
  requiredSkills: string[];
  workEnvironment: string;
  industry: string;
  reasonsForMatch: string[];
  nextSteps: string[];
}