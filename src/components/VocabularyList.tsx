import { useState, useMemo } from 'react';
import type { VocabularyWord } from '../types';

interface Props {
  words: VocabularyWord[];
}

export const VocabularyList: React.FC<Props> = ({ words }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [posFilter, setPosFilter] = useState('');

  const filtered = useMemo(() => {
    return words.filter(word => {
      const matchesSearch =
        word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPOS = !posFilter || word.partOfSpeech === posFilter;
      return matchesSearch && matchesPOS;
    });
  }, [words, searchTerm, posFilter]);

  const uniquePOS = useMemo(() => {
    return Array.from(new Set(words.map(w => w.partOfSpeech))).sort();
  }, [words]);

  return (
    <div className="vocabulary-container">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search words..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />
        <select
          value={posFilter}
          onChange={(e) => setPosFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Parts of Speech</option>
          {uniquePOS.map(pos => (
            <option key={pos} value={pos}>{pos}</option>
          ))}
        </select>
      </div>

      <div className="word-list">
        {filtered.length === 0 ? (
          <p className="no-results">No words found</p>
        ) : (
          filtered.map(word => (
            <div key={word.id} className="word-item">
              <div className="word-header">
                <div className="word-number-and-title">
                  <span className="word-number">#{word.id}</span>
                  <h3>
                    <a
                      href={`https://www.merriam-webster.com/dictionary/${word.word.toLowerCase()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="word-link"
                    >
                      {word.word}
                    </a>
                  </h3>
                </div>
                <span className="pos">{word.partOfSpeech}</span>
              </div>
              <p className="definition">{word.definition}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
