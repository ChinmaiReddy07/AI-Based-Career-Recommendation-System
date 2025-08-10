import { Skill, Preferences, CareerMatch } from '../types';
import { careerDatabase } from '../data/careers';

export class RecommendationEngine {
  private calculateSkillMatch(userSkills: Skill[], requiredSkills: string[]): number {
    if (requiredSkills.length === 0) return 0;
    
    const userSkillNames = userSkills.map(skill => skill.name.toLowerCase());
    const matchedSkills = requiredSkills.filter(skill => 
      userSkillNames.some(userSkill => 
        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
      )
    );
    
    return (matchedSkills.length / requiredSkills.length) * 100;
  }

  private calculatePreferenceMatch(preferences: Preferences, career: any): number {
    let score = 0;
    let factors = 0;

    // Work environment preference
    if (preferences.workEnvironment === 'remote' && career.workEnvironment.includes('Remote')) {
      score += 25;
    } else if (preferences.workEnvironment === 'hybrid' && career.workEnvironment.includes('Hybrid')) {
      score += 25;
    } else if (preferences.workEnvironment === 'office' && career.workEnvironment.includes('Office')) {
      score += 25;
    } else if (preferences.workEnvironment === 'flexible') {
      score += 20; // Flexible matches most environments
    } else {
      score += 10; // Partial match
    }
    factors++;

    // Industry preferences
    if (preferences.industryPreferences.length > 0) {
      const industryMatch = preferences.industryPreferences.some(pref =>
        career.industry.toLowerCase().includes(pref.toLowerCase())
      );
      score += industryMatch ? 25 : 5;
      factors++;
    }

    // Career stage alignment
    const salaryAlignmentMap: { [key: string]: string[] } = {
      'student': ['$35,000', '$45,000'],
      'entry': ['$45,000', '$70,000'],
      'career-change': ['$60,000', '$90,000'],
      'advancement': ['$80,000', '$100,000', '$120,000', '$140,000', '$160,000', '$180,000', '$200,000']
    };

    const expectedSalaries = salaryAlignmentMap[preferences.careerStage] || [];
    const salaryMatch = expectedSalaries.some(salary => career.salaryRange.includes(salary));
    score += salaryMatch ? 20 : 10;
    factors++;

    return factors > 0 ? score / factors : 0;
  }

  private generateReasons(userSkills: Skill[], preferences: Preferences, career: any, skillMatch: number, prefMatch: number): string[] {
    const reasons: string[] = [];

    // Skill-based reasons
    if (skillMatch > 70) {
      reasons.push(`Strong match with ${Math.round(skillMatch)}% of required skills`);
    } else if (skillMatch > 40) {
      reasons.push(`Good foundation with ${Math.round(skillMatch)}% of required skills`);
    }

    const userSkillNames = userSkills.map(s => s.name.toLowerCase());
    const keySkillMatches = career.requiredSkills.filter((skill: string) =>
      userSkillNames.some(userSkill => 
        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
      )
    );

    if (keySkillMatches.length > 0) {
      reasons.push(`Your ${keySkillMatches.slice(0, 3).join(', ')} skills are highly valued`);
    }

    // Preference-based reasons
    if (preferences.workEnvironment === 'remote' && career.workEnvironment.includes('Remote')) {
      reasons.push('Offers remote work flexibility you prefer');
    }

    if (preferences.workLifeBalance >= 4 && ['UX/UI Designer', 'Content Creator', 'Digital Marketing Specialist'].includes(career.title)) {
      reasons.push('Generally offers good work-life balance');
    }

    // Growth and industry reasons
    if (career.growthOutlook.includes('Excellent')) {
      reasons.push('Excellent job market growth outlook');
    } else if (career.growthOutlook.includes('Very Good')) {
      reasons.push('Strong job market growth expected');
    }

    // Career stage alignment
    if (preferences.careerStage === 'entry' && career.title.includes('Specialist')) {
      reasons.push('Entry-level opportunities available');
    } else if (preferences.careerStage === 'advancement' && career.title.includes('Manager')) {
      reasons.push('Excellent advancement opportunities');
    }

    return reasons.slice(0, 4); // Limit to top 4 reasons
  }

  public generateRecommendations(userSkills: Skill[], preferences: Preferences): CareerMatch[] {
    const recommendations = careerDatabase.map(career => {
      const skillMatch = this.calculateSkillMatch(userSkills, career.requiredSkills);
      const preferenceMatch = this.calculatePreferenceMatch(preferences, career);
      const matchScore = (skillMatch * 0.6) + (preferenceMatch * 0.4);
      
      const reasons = this.generateReasons(userSkills, preferences, career, skillMatch, preferenceMatch);

      return {
        ...career,
        matchScore: Math.round(matchScore),
        reasonsForMatch: reasons
      };
    });

    return recommendations
      .filter(rec => rec.matchScore > 20) // Only show reasonable matches
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 6); // Top 6 recommendations
  }
}