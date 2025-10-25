export type Difficulty = 'easy' | 'medium' | 'hard';
export type Category = 'general' | 'science' | 'history' | 'sports' | 'technology' | 'geography';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: Category;
  difficulty: Difficulty;
  explanation?: string;
  points: number;
  timeLimit: number; // seconds
}

export interface QuizSettings {
  category: Category | 'all';
  difficulty: Difficulty | 'all';
  numberOfQuestions: number;
  timerEnabled: boolean;
}

export interface Lifeline {
  fiftyFifty: boolean;
  skip: number;
  hint: number;
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: number | null;
  correctAnswer: number;
  timeTaken: number;
  pointsEarned: number;
  lifelineUsed?: string;
}

export interface QuizResult {
  username: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  totalTime: number;
  category: Category | 'all';
  difficulty: Difficulty | 'all';
  date: string;
  answers: UserAnswer[];
}

export interface LeaderboardEntry {
  username: string;
  score: number;
  accuracy: number;
  date: string;
  category: string;
  difficulty: string;
}

export interface Statistics {
  totalQuizzes: number;
  totalQuestions: number;
  correctAnswers: number;
  averageScore: number;
  averageTime: number;
  bestScore: number;
  categoryStats: Record<Category, {
    played: number;
    accuracy: number;
  }>;
}
