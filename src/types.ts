export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<string, string>; // questionId -> selectedOption
  isTimerEnabled: boolean;
  timeRemaining: number; // in seconds
  isQuizStarted: boolean;
  isQuizFinished: boolean;
  isReviewMode: boolean;
}
