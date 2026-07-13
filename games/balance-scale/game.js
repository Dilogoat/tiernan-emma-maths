import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const ITEMS = ['🍎', '📚', '⚽', '🧸', '🪨', '🎈'];

function makeQuestion() {
  const left = [], right = [];
  const lCount = 1 + Math.floor(Math.random() * 3);
  const rCount = 1 + Math.floor(Math.random() * 3);
  let lWeight = 0, rWeight = 0;
  for (let i = 0; i < lCount; i++) {
    const item = pick(ITEMS);
    const w = 1 + Math.floor(Math.random() * 3);
    left.push({ item, w });
    lWeight += w;
  }
  for (let i = 0; i < rCount; i++) {
    const item = pick(ITEMS);
    const w = 1 + Math.floor(Math.random() * 3);
    right.push({ item, w });
    rWeight += w;
  }
  if (lWeight === rWeight) right[0].w += 1, rWeight += 1;
  const heavier = lWeight > rWeight ? 'Left' : 'Right';
  const leftStr = left.map(x => x.item).join(' ');
  const rightStr = right.map(x => x.item).join(' ');
  return {
    prompt: `${leftStr}  ⚖️  ${rightStr}`,
    answer: heavier,
    choices: wrongChoices(heavier, ['Left', 'Right', 'Equal']),
    hint: 'Which side is heavier?',
  };
}

export const initGame = makeQuizGame({
  hint: 'Which side is heavier?',
  makeQuestion,
});
