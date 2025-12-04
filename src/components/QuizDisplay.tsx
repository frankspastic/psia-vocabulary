import { useState, useEffect } from 'react';
import type { QuizQuestion } from '../types';

interface Props {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  score: number;
  answered: number;
  onAnswer: (answer: string) => void;
  type: 'definition' | 'sentence';
}

export const QuizDisplay: React.FC<Props> = ({
  question,
  currentIndex,
  totalQuestions,
  score,
  answered,
  onAnswer,
  type,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(question.selectedAnswer);
  const [isAnswered, setIsAnswered] = useState(question.answered);

  useEffect(() => {
    setSelectedAnswer(question.selectedAnswer);
    setIsAnswered(question.answered);
  }, [question]);

  const handleAnswerClick = (option: string) => {
    if (!isAnswered) {
      setSelectedAnswer(option);
      setIsAnswered(true);
      onAnswer(option);
    }
  };

  return (
    <div className="quiz-content">
      <div className="quiz-header">
        <h2>{type === 'definition' ? 'Definition' : 'Sentence Completion'} Quiz</h2>
        <div className="quiz-stats">
          <span>Question {currentIndex} of {totalQuestions}</span>
          <span>Score: {score}/{answered}</span>
        </div>
      </div>

      <div className="quiz-question-container">
        <div className="question-card">
          <div className="question-text">
            <p className="question-label">
              Part of Speech: <strong>{question.partOfSpeech}</strong>
            </p>
            {type === 'definition' ? (
              <p className="definition-text">"{question.definition}"</p>
            ) : (
              <p className="sentence-text">"{question.sentence}"</p>
            )}
          </div>

          <div className="options">
            {question.options.map((option, idx) => (
              <button
                key={option}
                className={`option-btn ${
                  selectedAnswer === option ? 'selected' : ''
                } ${
                  isAnswered && selectedAnswer === option
                    ? selectedAnswer === question.correctAnswer
                      ? 'correct'
                      : 'incorrect'
                    : ''
                }`}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
