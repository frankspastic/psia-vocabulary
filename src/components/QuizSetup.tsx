import { useState } from 'react';
import type { VocabularyWord } from '../types';

interface Props {
  words: VocabularyWord[];
  onStart: (selectedWords: VocabularyWord[]) => void;
  quizType: 'Definition' | 'Sentence';
}

type RangeType = 'all' | 'range' | 'specific';

export const QuizSetup: React.FC<Props> = ({ words, onStart, quizType }) => {
  const [rangeType, setRangeType] = useState<RangeType>('all');
  const [rangeStart, setRangeStart] = useState('1');
  const [rangeEnd, setRangeEnd] = useState('50');
  const [specificWords, setSpecificWords] = useState('');

  const handleStart = () => {
    let selectedWords: VocabularyWord[] = [];

    if (rangeType === 'all') {
      selectedWords = words;
    } else if (rangeType === 'range') {
      const start = parseInt(rangeStart) || 1;
      const end = parseInt(rangeEnd) || 50;

      if (start < 1 || end > 300 || start > end) {
        alert('Please enter a valid range between 1 and 300');
        return;
      }

      selectedWords = words.filter(w => w.id >= start && w.id <= end);
    } else if (rangeType === 'specific') {
      const input = specificWords.trim();
      if (!input) {
        alert('Please enter specific word numbers');
        return;
      }

      const ids = new Set<number>();
      const parts = input.split(',');

      for (let part of parts) {
        part = part.trim();
        if (part.includes('-')) {
          const [start, end] = part.split('-').map(n => parseInt(n.trim()));
          if (isNaN(start) || isNaN(end) || start < 1 || end > 300 || start > end) {
            alert(`Invalid range: ${part}. Use format like 1-5`);
            return;
          }
          for (let i = start; i <= end; i++) {
            ids.add(i);
          }
        } else {
          const num = parseInt(part);
          if (isNaN(num) || num < 1 || num > 300) {
            alert(`Invalid word number: ${part}. Numbers must be between 1 and 300`);
            return;
          }
          ids.add(num);
        }
      }

      if (ids.size === 0) {
        alert('Please enter valid word numbers (1-300)');
        return;
      }

      selectedWords = words.filter(w => ids.has(w.id));
    }

    onStart(selectedWords);
  };

  return (
    <div className="quiz-setup">
      <h2>{quizType} Quiz Setup</h2>
      <div className="setup-form">
        <div className="form-group">
          <label>Select Words to Quiz On:</label>
          <div className="range-options">
            <label className="radio-option">
              <input
                type="radio"
                name="rangeType"
                value="all"
                checked={rangeType === 'all'}
                onChange={() => setRangeType('all')}
              />
              <span>All 300 words</span>
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="rangeType"
                value="range"
                checked={rangeType === 'range'}
                onChange={() => setRangeType('range')}
              />
              <span>Range: </span>
              <input
                type="number"
                placeholder="From"
                min="1"
                max="300"
                value={rangeStart}
                onChange={(e) => setRangeStart(e.target.value)}
                disabled={rangeType !== 'range'}
                className="range-input"
              />
              <span>to</span>
              <input
                type="number"
                placeholder="To"
                min="1"
                max="300"
                value={rangeEnd}
                onChange={(e) => setRangeEnd(e.target.value)}
                disabled={rangeType !== 'range'}
                className="range-input"
              />
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="rangeType"
                value="specific"
                checked={rangeType === 'specific'}
                onChange={() => setRangeType('specific')}
              />
              <span>Specific words: </span>
              <input
                type="text"
                placeholder="e.g., 1-5, 6, 7, 9-11"
                value={specificWords}
                onChange={(e) => setSpecificWords(e.target.value)}
                disabled={rangeType !== 'specific'}
                className="specific-input"
              />
            </label>
          </div>
        </div>

        <button onClick={handleStart} className="btn btn-primary">
          Start Quiz
        </button>
      </div>
    </div>
  );
};
