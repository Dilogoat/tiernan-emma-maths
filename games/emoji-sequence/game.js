import { makeQuizGame, pick, shuffle } from '/shared/quiz-game.js';

const SEQUENCES = [
  { seq: ['😀', '😎', '🤩', '😀'], answer: '😎', pool: ['😀', '😎', '🤩', '🥳', '😴'] },
  { seq: ['🐶', '🐱', '🐶', '🐱'], answer: '🐶', pool: ['🐶', '🐱', '🐸', '🐷', '🐮'] },
  { seq: ['⭐', '🌟', '⭐', '🌟'], answer: '⭐', pool: ['⭐', '🌟', '☄️', '🌙', '✨'] },
  { seq: ['🍎', '🍌', '🍊', '🍎'], answer: '🍌', pool: ['🍎', '🍌', '🍊', '🍇', '🍓'] },
  { seq: ['🔴', '🔵', '🟡', '🔴'], answer: '🔵', pool: ['🔴', '🔵', '🟡', '🟢', '🟣'] },
];

export const initGame = makeQuizGame({
  hint: 'What emoji comes next?',
  makeQuestion: () => {
    const s = pick(SEQUENCES);
    return {
      prompt: 'What comes next?',
      emoji: s.seq.join(' '),
      answer: s.answer,
      choices: shuffle([s.answer, ...shuffle(s.pool.filter(e => e !== s.answer)).slice(0, 3)]),
    };
  },
});
