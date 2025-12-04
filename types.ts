export interface Greeting {
  id: string;
  name: string;
  message: string;
  cardStyle: 'simple' | 'gradient' | 'festive';
  timestamp: number;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizResult {
  name: string;
  score: number;
  totalQuestions: number;
  percentage: number;
}