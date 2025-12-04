import { useState } from 'react';
import { useVocabulary } from './hooks/useVocabulary';
import { VocabularyList } from './components/VocabularyList';
import { DefinitionQuiz } from './components/DefinitionQuiz';
import { SentenceCompletionQuiz } from './components/SentenceCompletionQuiz';
import './styles/App.css';

type Page = 'vocabulary' | 'definition' | 'sentence';

function App() {
  const { words, sentences, loading, error } = useVocabulary();
  const [currentPage, setCurrentPage] = useState<Page>('vocabulary');

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading vocabulary data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>PSIA Vocabulary Study</h1>
        <nav className="main-nav">
          <button
            className={`nav-link ${currentPage === 'vocabulary' ? 'active' : ''}`}
            onClick={() => setCurrentPage('vocabulary')}
          >
            Vocabulary List
          </button>
          <button
            className={`nav-link ${currentPage === 'definition' ? 'active' : ''}`}
            onClick={() => setCurrentPage('definition')}
          >
            Definition Quiz
          </button>
          <button
            className={`nav-link ${currentPage === 'sentence' ? 'active' : ''}`}
            onClick={() => setCurrentPage('sentence')}
          >
            Sentence Completion
          </button>
        </nav>
      </header>

      <main>
        {currentPage === 'vocabulary' && <VocabularyList words={words} />}
        {currentPage === 'definition' && <DefinitionQuiz words={words} />}
        {currentPage === 'sentence' && (
          <SentenceCompletionQuiz words={words} sentences={sentences} />
        )}
      </main>
    </div>
  );
}

export default App;
