import { useState } from 'react';
import type { VocabularyWord, QuizQuestion, IncorrectAnswer } from '../types';
import { QuizSetup } from './QuizSetup';
import { QuizDisplay } from './QuizDisplay';
import { QuizResults } from './QuizResults';

interface Props {
  words: VocabularyWord[];
}

type QuizState = 'setup' | 'quiz' | 'results';

export const DefinitionQuiz: React.FC<Props> = ({ words }) => {
  const [state, setState] = useState<QuizState>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const handleStartQuiz = (selectedWords: VocabularyWord[]) => {
    const quizQuestions: QuizQuestion[] = selectedWords.map((word) => {
      const wrongAnswers = selectedWords
        .filter(w => w.id !== word.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(w => w.word);

      // Create array with correct answer and shuffle
      // Remove duplicates while preserving the correct answer
      const uniqueAnswers = [word.word];
      for (const answer of wrongAnswers) {
        if (!uniqueAnswers.includes(answer)) {
          uniqueAnswers.push(answer);
        }
      }

      // Shuffle while ensuring we have the correct answer
      const allAnswers = uniqueAnswers.sort(() => Math.random() - 0.5);

      return {
        questionIndex: word.id,
        definition: word.definition,
        partOfSpeech: word.partOfSpeech,
        correctAnswer: word.word,
        options: allAnswers,
        answered: false,
        selectedAnswer: null,
      };
    });

    setQuestions(quizQuestions.sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setScore(0);
    setAnswered(0);
    setState('quiz');
  };

  const handleAnswer = (selectedOption: string) => {
    const question = questions[currentIndex];
    const wasAnswered = question.answered;

    const updatedQuestions = [...questions];
    updatedQuestions[currentIndex] = {
      ...question,
      selectedAnswer: selectedOption,
      answered: true,
    };

    let newScore = score;
    let newAnswered = answered;

    if (!wasAnswered) {
      newAnswered = answered + 1;
      if (selectedOption === question.correctAnswer) {
        newScore = score + 1;
      }
    } else {
      if (selectedOption === question.correctAnswer) {
        newScore = score + 1;
      } else {
        newScore = score - 1;
      }
    }

    setQuestions(updatedQuestions);
    setScore(newScore);
    setAnswered(newAnswered);

    // Auto-advance after 1 second
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setState('results');
      }
    }, 1000);
  };

  const handleRetake = () => {
    setState('setup');
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setAnswered(0);
  };

  const getIncorrectAnswers = (): IncorrectAnswer[] => {
    return questions
      .filter(q => q.answered && q.selectedAnswer !== q.correctAnswer)
      .map(q => {
        const vocabWord = words.find(w => w.word === q.correctAnswer);
        return {
          word: q.correctAnswer,
          definition: vocabWord?.definition || q.definition || 'Definition not available',
          userAnswer: q.selectedAnswer || '',
        };
      });
  };

  return (
    <div className="quiz-container">
      {state === 'setup' && (
        <QuizSetup words={words} onStart={handleStartQuiz} quizType="Definition" />
      )}
      {state === 'quiz' && questions.length > 0 && (
        <QuizDisplay
          question={questions[currentIndex]}
          currentIndex={currentIndex + 1}
          totalQuestions={questions.length}
          score={score}
          answered={answered}
          onAnswer={handleAnswer}
          type="definition"
        />
      )}
      {state === 'results' && (
        <QuizResults
          score={score}
          total={answered}
          incorrectAnswers={getIncorrectAnswers()}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
};
