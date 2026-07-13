import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const BINS = [
  { bin: '🍎 Fruits', items: ['🍎', '🍌', '🍊', '🍇', '🍓'], wrong: ['🥕', '🥦', '🔴', '🟡'] },
  { bin: '🥕 Vegetables', items: ['🥕', '🥦', '🌽', '🥒', '🍅'], wrong: ['🍎', '🍌', '🔵', '🟢'] },
  { bin: '🔴 Red things', items: ['🔴', '🍎', '🍓', '🌹', '🚗'], wrong: ['🍌', '🔵', '🥦', '🟡'] },
  { bin: '🟡 Yellow things', items: ['🟡', '🍌', '🌟', '☀️', '🐤'], wrong: ['🔴', '🍎', '🥕', '🔵'] },
];

export const initGame = makeQuizGame({
  hint: 'Which bin does it belong in?',
  makeQuestion: () => {
    const b = pick(BINS);
    const item = pick(b.items);
    const wrongBins = BINS.filter(x => x.bin !== b.bin).map(x => x.bin);
    return {
      prompt: 'Sort this item!',
      emoji: item,
      answer: b.bin,
      choices: wrongChoices(b.bin, [b.bin, ...wrongBins.slice(0, 3)]),
    };
  },
});
