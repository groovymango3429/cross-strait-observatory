import { useEffect, useState } from 'react';

type Word = {
  traditional: string;
  simplified: string;
  pinyin: string;
  english: string;
  category: string;
  example: string;
  exampleEnglish: string;
  verified: boolean;
};

type ReviewProgress = Record<string, { intervalDays: number; dueAt: string }>;

export default function VocabularyTrainer({ words }: { words: Word[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState<ReviewProgress>({});
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const selectedTerm = new URLSearchParams(window.location.search).get('term');
    const selectedIndex = words.findIndex((entry) => entry.traditional === selectedTerm);
    if (selectedIndex >= 0) setIndex(selectedIndex);
    try {
      const saved = localStorage.getItem('cso-vocabulary-progress');
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setProgress(parsed as ReviewProgress);
        }
      }
    } catch {
      setProgress({});
    }
  }, [words]);

  const word = words[index];
  if (!word) return <p>No vocabulary entries are available yet.</p>;

  const markKnown = () => {
    const intervalDays = Math.min((progress[word.traditional]?.intervalDays ?? 0) * 2 || 1, 30);
    const dueAt = new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000).toISOString();
    const next = { ...progress, [word.traditional]: { intervalDays, dueAt } };
    setProgress(next);
    try {
      localStorage.setItem('cso-vocabulary-progress', JSON.stringify(next));
    } catch {
      setFeedback('Progress could not be saved in this browser.');
    }
    nextWord();
  };
  const nextWord = () => {
    setIndex((current) => (current + 1) % words.length);
    setRevealed(false);
    setFeedback('');
  };

  const options = words.slice(0, 4).map((item) => item.english);
  const dueCount = Object.values(progress).filter((item) => Date.parse(item.dueAt) <= Date.now()).length;
  const speak = () => {
    if (!('speechSynthesis' in window)) {
      setFeedback('Text-to-speech is not available in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const pronunciation = new SpeechSynthesisUtterance(word.traditional);
    pronunciation.lang = 'zh-TW';
    window.speechSynthesis.speak(pronunciation);
  };

  return (
    <section className="trainer" aria-label="Mandarin vocabulary practice">
      <div className="trainer-controls">
        <div className="mode-toggle" aria-label="Practice mode">
          <button type="button" aria-pressed={mode === 'flashcards'} onClick={() => { setMode('flashcards'); setFeedback(''); }}>Flashcards</button>
          <button type="button" aria-pressed={mode === 'quiz'} onClick={() => { setMode('quiz'); setFeedback(''); }}>Quick quiz</button>
        </div>
        <span>{Object.keys(progress).length} terms tracked · {dueCount} due for review</span>
      </div>
      <div className="word-card">
        <span className="word-category">{word.category}</span>
        <div className="hanzi" lang="zh-Hant">{word.traditional}</div>
        <p lang="zh-Hans">{word.simplified} <span>·</span> <b lang="zh-Latn-pinyin">{word.pinyin}</b></p>
        <button type="button" className="pronounce" onClick={speak}>Hear pronunciation</button>
        {mode === 'flashcards' ? (
          <>
            {revealed && <div className="answer"><strong>{word.english}</strong><p lang="zh-Hant">{word.example}</p><small>{word.exampleEnglish}</small></div>}
            <button type="button" className="button secondary" onClick={() => setRevealed((value) => !value)}>{revealed ? 'Hide meaning' : 'Reveal meaning'}</button>
            {revealed && <button type="button" className="button" onClick={markKnown}>I know this</button>}
          </>
        ) : (
          <div className="quiz-options">
            <p>Choose the closest English meaning.</p>
            {options.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setFeedback(option === word.english ? 'Correct — well done.' : `Not quite. The meaning is “${word.english}”.`)}
              >{option}</button>
            ))}
            {feedback && <p aria-live="polite">{feedback}</p>}
            <button type="button" className="button secondary" onClick={nextWord}>Next term</button>
          </div>
        )}
        {!word.verified && <small className="verification">Translation not yet verified.</small>}
      </div>
      <div className="trainer-bottom">
        <button type="button" onClick={() => { setIndex((current) => (current - 1 + words.length) % words.length); setRevealed(false); setFeedback(''); }}>Previous</button>
        <button type="button" onClick={nextWord}>Next</button>
      </div>
      <style>{`
        .trainer { background: white; border: 1px solid #d8e0e5; padding: 18px; }
        .trainer-controls, .trainer-bottom { display: flex; justify-content: space-between; gap: 12px; align-items: center; color: #647384; font-size: .8rem; }
        .mode-toggle { display: flex; gap: 4px; }
        .mode-toggle button, .trainer-bottom button { border: 1px solid #ccd7de; background: white; padding: 6px 9px; color: #355062; cursor: pointer; border-radius: 2px; }
        .mode-toggle button[aria-pressed="true"] { background: #eaf0f3; font-weight: 700; }
        .word-card { text-align: center; padding: 30px 12px; }
        .word-category { color: #2e6a8a; text-transform: uppercase; letter-spacing: .1em; font-size: .7rem; font-weight: 800; }
        .hanzi { color: #122a3a; font-size: clamp(2.8rem, 8vw, 4.2rem); line-height: 1.2; margin-top: 8px; }
        .word-card > p { color: #647384; margin: 6px 0 20px; }
        .word-card > p b { color: #355062; }
        .answer { max-width: 480px; margin: 16px auto; padding: 13px; background: #f5f7f8; }
        .answer strong { font-size: 1.1rem; }
        .answer p { margin: 10px 0 2px; }
        .answer small, .verification { color: #647384; }
        .word-card .button, .word-card .pronounce { margin: 4px; }
        .word-card .pronounce { padding: 7px 10px; color: #355062; background: white; border: 1px solid #ccd7de; cursor: pointer; border-radius: 2px; }
        .quiz-options { display: grid; gap: 8px; max-width: 400px; margin: 0 auto; }
        .quiz-options p { margin: 6px; }
        .quiz-options > button:not(.button) { padding: 8px; background: white; border: 1px solid #d8e0e5; cursor: pointer; }
        .verification { display: block; margin-top: 12px; }
        .trainer-bottom { border-top: 1px solid #edf1f3; padding-top: 12px; }
      `}</style>
    </section>
  );
}
