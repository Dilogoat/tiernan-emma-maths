import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const SHAPES = [
  { shape: '🔺', name: 'Triangle', wrong: ['🟦', '⭕', '⬡'] },
  { shape: '🟦', name: 'Square', wrong: ['🔺', '⭕', '⭐'] },
  { shape: '⭕', name: 'Circle', wrong: ['🔺', '🟦', '⬡'] },
  { shape: '⬡', name: 'Hexagon', wrong: ['🔺', '🟦', '⭕'] },
  { shape: '⭐', name: 'Star', wrong: ['🔺', '⭕', '🟦'] },
  { shape: '🔶', name: 'Diamond', wrong: ['⭕', '🔺', '🟦'] },
];

export const initGame = makeQuizGame({
  hint: 'Match the shape to its name!',
  makeQuestion: () => {
    const s = pick(SHAPES);
    return {
      prompt: 'Which shape is this?',
      emoji: s.shape,
      answer: s.name,
      choices: wrongChoices(s.name, SHAPES.map(x => x.name)),
    };
  },
});
