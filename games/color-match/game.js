import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const COLORS = [
  { emoji: '🍋', color: 'Yellow', wrong: ['Red', 'Blue', 'Green'] },
  { emoji: '🍎', color: 'Red', wrong: ['Yellow', 'Blue', 'Purple'] },
  { emoji: '🫐', color: 'Blue', wrong: ['Red', 'Green', 'Orange'] },
  { emoji: '🍌', color: 'Yellow', wrong: ['Red', 'Blue', 'Pink'] },
  { emoji: '🥒', color: 'Green', wrong: ['Red', 'Yellow', 'Blue'] },
  { emoji: '🍊', color: 'Orange', wrong: ['Blue', 'Green', 'Purple'] },
];

export const initGame = makeQuizGame({
  hint: 'What colour is it?',
  makeQuestion: () => {
    const c = pick(COLORS);
    return {
      prompt: 'Match the colour!',
      emoji: c.emoji,
      answer: c.color,
      choices: wrongChoices(c.color, [c.color, ...c.wrong]),
    };
  },
});
