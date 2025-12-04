import { useState } from 'react';
import type { VocabularyWord, VocabularySentence, QuizQuestion, IncorrectAnswer } from '../types';
import { QuizSetup } from './QuizSetup';
import { QuizDisplay } from './QuizDisplay';
import { QuizResults } from './QuizResults';

interface Props {
  words: VocabularyWord[];
  sentences: VocabularySentence[];
}

type QuizState = 'setup' | 'quiz' | 'results';

export const SentenceCompletionQuiz: React.FC<Props> = ({ words, sentences }: Props) => {
  const [state, setState] = useState<QuizState>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const handleStartQuiz = (selectedWords: VocabularyWord[]) => {
    const quizQuestions: QuizQuestion[] = selectedWords
      .map((word) => {
        const sentenceObj = sentences.find(s => s.id === word.id);
        if (!sentenceObj) return null;

        // Get one random sentence from available sentences
        let selectedSentence: string;
        if (sentenceObj.sentences && sentenceObj.sentences.length > 0) {
          // New format with multiple sentences - pick one randomly
          const randomIndex = Math.floor(Math.random() * sentenceObj.sentences.length);
          selectedSentence = sentenceObj.sentences[randomIndex];
        } else if (sentenceObj.sentence) {
          // Old format with single sentence
          selectedSentence = sentenceObj.sentence;
        } else {
          return null;
        }

        const otherWords = selectedWords.filter(w => w.id !== word.id);
        const wrongAnswers = otherWords
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.word);

        // Create array with correct answer and shuffle
        let allAnswers = [word.word, ...wrongAnswers];

        // Remove duplicates while preserving the correct answer
        const uniqueAnswers = [word.word];
        for (const answer of wrongAnswers) {
          if (!uniqueAnswers.includes(answer)) {
            uniqueAnswers.push(answer);
          }
        }

        // Shuffle while ensuring we have the correct answer
        allAnswers = uniqueAnswers.sort(() => Math.random() - 0.5);

        return {
          questionIndex: word.id,
          sentence: selectedSentence,
          partOfSpeech: word.partOfSpeech,
          correctAnswer: word.word,
          options: allAnswers,
          answered: false,
          selectedAnswer: null,
        };
      })
      .filter((q) => q !== null) as QuizQuestion[];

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
          definition: vocabWord?.definition || 'Definition not available',
          userAnswer: q.selectedAnswer || '',
        };
      });
  };

  return (
    <div className="quiz-container">
      {state === 'setup' && (
        <QuizSetup words={words} onStart={handleStartQuiz} quizType="Sentence" />
      )}
      {state === 'quiz' && questions.length > 0 && (
        <QuizDisplay
          question={questions[currentIndex]}
          currentIndex={currentIndex + 1}
          totalQuestions={questions.length}
          score={score}
          answered={answered}
          onAnswer={handleAnswer}
          type="sentence"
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
