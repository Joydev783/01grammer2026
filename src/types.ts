export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';

export interface UserProgress {
  xp: number;
  level: Level;
  streak: number;
  coins: number;
  badges: string[];
  completedLessons: string[];
  lastActive: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  hindiTitle: string;
  category: string;
  explanation: string;
  hindiExplanation: string;
  examples: { english: string; hindi: string }[];
  rules: string[];
}

export interface Question {
  id: string;
  type: 'mcq' | 'fill' | 'correction' | 'translation' | 'speaking';
  text: string;
  options?: string[];
  answer: string;
  explanation: string;
  hindiExplanation: string;
  difficulty: Level;
}
