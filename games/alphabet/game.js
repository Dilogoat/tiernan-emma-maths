import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const LETTERS = [
  { emoji: '🍎', word: 'Apple', letter: 'A', wrong: ['B', 'C', 'P'] },
  { emoji: '🐝', word: 'Bee', letter: 'B', wrong: ['D', 'E', 'P'] },
  { emoji: '🐱', word: 'Cat', letter: 'C', wrong: ['K', 'S', 'T'] },
  { emoji: '🐶', word: 'Dog', letter: 'D', wrong: ['B', 'G', 'O'] },
  { emoji: '🥚', word: 'Egg', letter: 'E', wrong: ['A', 'I', 'O'] },
  { emoji: '🐸', word: 'Frog', letter: 'F', wrong: ['P', 'R', 'G'] },
  { emoji: '🦒', word: 'Giraffe', letter: 'G', wrong: ['J', 'F', 'Z'] },
  { emoji: '🏠', word: 'House', letter: 'H', wrong: ['O', 'U', 'S'] },
];

export const initGame = makeQuizGame({
  hint: 'What letter does it start with?',
  makeQuestion: () => {
    const l = pick(LETTERS);
    return {
      prompt: l.word,
      emoji: l.emoji,
      answer: l.letter,
      choices: wrongChoices(l.letter, [l.letter, ...l.wrong]),
      cols3: true,
    };
  },
});
