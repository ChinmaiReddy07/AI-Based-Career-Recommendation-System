import { CareerMatch } from '../types';

export const careerDatabase: Omit<CareerMatch, 'matchScore' | 'reasonsForMatch'>[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Design, develop, and maintain software applications and systems using various programming languages and frameworks.',
    salaryRange: '$70,000 - $200,000+',
    growthOutlook: 'Excellent (22% growth expected)',
    requiredSkills: ['JavaScript', 'Python', 'Problem Solving', 'Teamwork', 'Git', 'Databases'],
    workEnvironment: 'Remote/Hybrid friendly',
    industry: 'Technology',
    nextSteps: ['Build a portfolio of projects', 'Learn popular frameworks', 'Practice coding interviews', 'Contribute to open source']
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Extract insights from large datasets using statistical analysis, machine learning, and data visualization techniques.',
    salaryRange: '$80,000 - $180,000+',
    growthOutlook: 'Excellent (35% growth expected)',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization', 'Critical Thinking'],
    workEnvironment: 'Remote/Hybrid friendly',
    industry: 'Technology/Analytics',
    nextSteps: ['Master Python/R', 'Build data projects portfolio', 'Learn ML frameworks', 'Get certified in cloud platforms']
  },
  {
    id: 'ux-designer',
    title: 'UX/UI Designer',
    description: 'Create intuitive and engaging user experiences for digital products through research, wireframing, and prototyping.',
    salaryRange: '$60,000 - $140,000+',
    growthOutlook: 'Very Good (13% growth expected)',
    requiredSkills: ['Design Thinking', 'Prototyping', 'User Research', 'Creativity', 'Communication', 'Figma'],
    workEnvironment: 'Hybrid/Office',
    industry: 'Design/Technology',
    nextSteps: ['Build a design portfolio', 'Learn design tools', 'Study user psychology', 'Practice design challenges']
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    description: 'Guide product development from concept to launch, working with cross-functional teams to deliver user-focused solutions.',
    salaryRange: '$90,000 - $200,000+',
    growthOutlook: 'Very Good (19% growth expected)',
    requiredSkills: ['Strategic Thinking', 'Communication', 'Leadership', 'Data Analysis', 'User Research', 'Project Management'],
    workEnvironment: 'Hybrid/Office',
    industry: 'Technology/Business',
    nextSteps: ['Develop business acumen', 'Learn product frameworks', 'Build cross-functional skills', 'Get PM certification']
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketing Specialist',
    description: 'Create and execute online marketing campaigns across various digital channels to drive brand awareness and conversions.',
    salaryRange: '$45,000 - $100,000+',
    growthOutlook: 'Good (10% growth expected)',
    requiredSkills: ['Content Creation', 'SEO/SEM', 'Social Media', 'Analytics', 'Creativity', 'Communication'],
    workEnvironment: 'Remote/Hybrid friendly',
    industry: 'Marketing/Advertising',
    nextSteps: ['Get Google Ads certified', 'Build content portfolio', 'Learn marketing automation', 'Study consumer psychology']
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    description: 'Protect organizations from cyber threats by implementing security measures, monitoring systems, and responding to incidents.',
    salaryRange: '$75,000 - $160,000+',
    growthOutlook: 'Excellent (35% growth expected)',
    requiredSkills: ['Network Security', 'Risk Assessment', 'Problem Solving', 'Attention to Detail', 'Ethical Hacking', 'Compliance'],
    workEnvironment: 'Hybrid/Office',
    industry: 'Technology/Security',
    nextSteps: ['Get security certifications', 'Learn ethical hacking', 'Build home lab', 'Study compliance frameworks']
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    description: 'Bridge the gap between business needs and technical solutions by analyzing processes and recommending improvements.',
    salaryRange: '$60,000 - $120,000+',
    growthOutlook: 'Good (14% growth expected)',
    requiredSkills: ['Data Analysis', 'Communication', 'Process Improvement', 'Requirements Gathering', 'Problem Solving', 'SQL'],
    workEnvironment: 'Office/Hybrid',
    industry: 'Business/Consulting',
    nextSteps: ['Learn business analysis tools', 'Get BABOK certification', 'Develop domain expertise', 'Practice stakeholder management']
  },
  {
    id: 'content-creator',
    title: 'Content Creator',
    description: 'Develop engaging content across various media formats including writing, video, podcasts, and social media.',
    salaryRange: '$35,000 - $100,000+',
    growthOutlook: 'Good (8% growth expected)',
    requiredSkills: ['Content Creation', 'Storytelling', 'Social Media', 'Video Editing', 'Creativity', 'SEO'],
    workEnvironment: 'Remote/Flexible',
    industry: 'Media/Entertainment',
    nextSteps: ['Build content portfolio', 'Grow social media presence', 'Learn video editing', 'Study audience engagement']
  }
];

export const skillsDatabase = [
  // Technical Skills
  { id: 'javascript', name: 'JavaScript', category: 'technical' as const },
  { id: 'python', name: 'Python', category: 'technical' as const },
  { id: 'java', name: 'Java', category: 'technical' as const },
  { id: 'react', name: 'React', category: 'technical' as const },
  { id: 'nodejs', name: 'Node.js', category: 'technical' as const },
  { id: 'sql', name: 'SQL', category: 'technical' as const },
  { id: 'html-css', name: 'HTML/CSS', category: 'technical' as const },
  { id: 'git', name: 'Git', category: 'technical' as const },
  { id: 'aws', name: 'AWS', category: 'technical' as const },
  { id: 'docker', name: 'Docker', category: 'technical' as const },
  { id: 'machine-learning', name: 'Machine Learning', category: 'technical' as const },
  { id: 'data-visualization', name: 'Data Visualization', category: 'technical' as const },
  { id: 'figma', name: 'Figma', category: 'technical' as const },
  { id: 'photoshop', name: 'Photoshop', category: 'technical' as const },
  { id: 'seo-sem', name: 'SEO/SEM', category: 'technical' as const },
  { id: 'network-security', name: 'Network Security', category: 'technical' as const },

  // Analytical Skills
  { id: 'data-analysis', name: 'Data Analysis', category: 'analytical' as const },
  { id: 'statistics', name: 'Statistics', category: 'analytical' as const },
  { id: 'critical-thinking', name: 'Critical Thinking', category: 'analytical' as const },
  { id: 'problem-solving', name: 'Problem Solving', category: 'analytical' as const },
  { id: 'strategic-thinking', name: 'Strategic Thinking', category: 'analytical' as const },
  { id: 'research', name: 'Research', category: 'analytical' as const },
  { id: 'risk-assessment', name: 'Risk Assessment', category: 'analytical' as const },

  // Creative Skills
  { id: 'design-thinking', name: 'Design Thinking', category: 'creative' as const },
  { id: 'creativity', name: 'Creativity', category: 'creative' as const },
  { id: 'content-creation', name: 'Content Creation', category: 'creative' as const },
  { id: 'storytelling', name: 'Storytelling', category: 'creative' as const },
  { id: 'video-editing', name: 'Video Editing', category: 'creative' as const },
  { id: 'prototyping', name: 'Prototyping', category: 'creative' as const },
  { id: 'user-research', name: 'User Research', category: 'creative' as const },

  // Soft Skills
  { id: 'communication', name: 'Communication', category: 'soft' as const },
  { id: 'teamwork', name: 'Teamwork', category: 'soft' as const },
  { id: 'leadership', name: 'Leadership', category: 'soft' as const },
  { id: 'project-management', name: 'Project Management', category: 'soft' as const },
  { id: 'attention-to-detail', name: 'Attention to Detail', category: 'soft' as const },
  { id: 'adaptability', name: 'Adaptability', category: 'soft' as const },
  { id: 'time-management', name: 'Time Management', category: 'soft' as const },
  { id: 'social-media', name: 'Social Media', category: 'soft' as const }
];