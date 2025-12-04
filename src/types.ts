export interface VocabularyWord {
  id: number;
  word: string;
  partOfSpeech: string;
  definition: string;
}

export interface VocabularySentence {
  id: number;
  word: string;
  sentence?: string;  // Single sentence (for backward compatibility)
  sentences?: string[];  // Multiple sentences (new format)
}

export interface QuizQuestion {
  questionIndex: number;
  correctAnswer: string;
  options: string[];
  answered: boolean;
  selectedAnswer: string | null;
  definition?: string;
  partOfSpeech?: string;
  sentence?: string;
}

export interface QuizResults {
  score: number;
  total: number;
  percentage: number;
  incorrectAnswers: IncorrectAnswer[];
}

export interface IncorrectAnswer {
  word: string;
  definition: string;
  userAnswer: string;
}
