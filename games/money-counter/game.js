import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const COINS = [
  { emoji: '1¢', value: 1 },
  { emoji: '5¢', value: 5 },
  { emoji: '10¢', value: 10 },
  { emoji: '25¢', value: 25 },
  { emoji: '€1', value: 100 },
];

function makeQuestion() {
  const count = 2 + Math.floor(Math.random() * 3);
  const picked = Array.from({ length: count }, () => pick(COINS));
  const total = picked.reduce((s, c) => s + c.value, 0);
  const display = total >= 100 ? `€${(total / 100).toFixed(2)}` : `${total}¢`;
  const pool = [];
  COINS.forEach(c => {
    for (let n = 1; n <= 4; n++) pool.push(c.value * n);
  });
  const unique = [...new Set(pool)].filter(v => v !== total);
  const wrongVals = wrongChoices(total, [total, ...unique]).filter(v => v !== total).slice(0, 3);
  const fmt = v => v >= 100 ? `€${(v / 100).toFixed(2)}` : `${v}¢`;
  return {
    prompt: 'What is the total?',
    emoji: picked.map(c => c.emoji).join(' '),
    answer: display,
    choices: wrongChoices(display, [display, ...wrongVals.map(fmt)]),
  };
}

export const initGame = makeQuizGame({
  hint: 'Add up the coins!',
  makeQuestion,
});
