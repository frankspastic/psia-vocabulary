import { useState, useEffect } from 'react';
import type { VocabularyWord, VocabularySentence } from '../types';

export const useVocabulary = () => {
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [sentences, setSentences] = useState<VocabularySentence[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const window_ = window as any;

        // Load data.js
        const dataResponse = await fetch('/data.js');
        const dataText = await dataResponse.text();

        // Execute the script to populate window variables
        const dataScript = new Function('window', dataText);
        dataScript(window_);

        // Load sentences.js
        const sentencesResponse = await fetch('/sentences.js');
        const sentencesText = await sentencesResponse.text();

        // Execute the script to populate window variables
        const sentencesScript = new Function('window', sentencesText);
        sentencesScript(window_);

        if (isMounted) {
          const vocabData = window_.VOCABULARY_DATA;
          const sentencesData = window_.VOCABULARY_SENTENCES;

          if (!vocabData || !sentencesData) {
            throw new Error('Failed to load vocabulary data');
          }

          setWords(vocabData);
          setSentences(sentencesData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Failed to load vocabulary data');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { words, sentences, loading, error };
};
