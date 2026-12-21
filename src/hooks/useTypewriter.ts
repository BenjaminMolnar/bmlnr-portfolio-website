import { useEffect, useState } from 'react';

const TYPE_SPEED_MS = 60;
const DELETE_SPEED_MS = 30;
const HOLD_MS = 1800;

export function useTypewriter(words: string[]): string {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex % words.length];
    const atFullWord = text === currentWord;

    if (atFullWord && !deleting) {
      const holdTimer = setTimeout(() => setDeleting(true), HOLD_MS);
      return () => clearTimeout(holdTimer);
    }

    const step = setTimeout(
      () => {
        if (!deleting) {
          setText(currentWord.slice(0, text.length + 1));
          return;
        }
        const next = currentWord.slice(0, text.length - 1);
        setText(next);
        // slovo je celé zmazané: v tom istom kroku prepni na písanie ďalšieho
        if (next === '') {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      },
      deleting ? DELETE_SPEED_MS : TYPE_SPEED_MS,
    );

    return () => clearTimeout(step);
  }, [text, deleting, wordIndex, words]);

  return text;
}
