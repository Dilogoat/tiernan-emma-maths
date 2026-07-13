import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const PAIRS = [
  { items: ['🦋', '🦋'], wrong: ['🍎', '🐶', '🌺'] },
  { items: ['🍎', '🍎'], wrong: ['⭐', '🐸', '🎈'] },
  { items: ['🐶', '🐶'], wrong: ['🦄', '🌺', '🍎'] },
  { items: ['⭐', '⭐'], wrong: ['🦋', '🐸', '🎈'] },
];

export const initGame = makeQuizGame({
  hint: 'Which emoji appears twice?',
  makeQuestion: () => {
    const p = pick(PAIRS);
    const answer = p.items[0];
    return {
      prompt: 'Find the pair!',
      emoji: shuffle4(p.items, p.wrong).join(' '),
      answer,
      choices: wrongChoices(answer, [answer, ...p.wrong]),
    };
  },
});

function shuffle4(pair, wrong) {
  const grid = [...pair, ...wrong.slice(0, 2)];
  return grid.sort(() => Math.random() - 0.5);
}
