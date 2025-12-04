import type { IncorrectAnswer } from '../types';
import { EmailForm } from './EmailForm';

interface Props {
  score: number;
  total: number;
  incorrectAnswers: IncorrectAnswer[];
  onRetake: () => void;
}

export const QuizResults: React.FC<Props> = ({
  score,
  total,
  incorrectAnswers,
  onRetake,
}) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="results-container">
      <h2>Quiz Complete!</h2>

      <div className="final-score">
        <p>
          Your Score: <strong>{score}/{total}</strong>
        </p>
        <p>
          Percentage: <strong>{percentage}%</strong>
        </p>
      </div>

      {incorrectAnswers.length > 0 && (
        <div className="incorrect-answers">
          <h3>Incorrect Answers</h3>
          <div className="incorrect-answers-list">
            {incorrectAnswers.map((incorrect, idx) => (
              <div key={idx} className="incorrect-answer-item">
                <div className="incorrect-word">
                  <strong>{incorrect.word}</strong>
                </div>
                <div className="incorrect-definition">
                  <em>{incorrect.definition}</em>
                </div>
                <div className="incorrect-your-answer">
                  Your answer: <span className="user-answer">{incorrect.userAnswer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <EmailForm
        score={score}
        total={total}
        percentage={percentage}
        incorrectAnswers={incorrectAnswers}
      />

      <div className="results-actions">
        <button onClick={onRetake} className="btn btn-primary">
          Retake Quiz
        </button>
        <a href="/" className="btn btn-secondary">
          Back to Vocabulary
        </a>
      </div>
    </div>
  );
};
