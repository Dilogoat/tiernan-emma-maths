import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const MIXES = [
  { a: '🔴', b: '🔵', result: '🟣', name: 'Purple', wrong: ['🟢', '🟡', '🟠'] },
  { a: '🔴', b: '🟡', result: '🟠', name: 'Orange', wrong: ['🟣', '🟢', '🔵'] },
  { a: '🔵', b: '🟡', result: '🟢', name: 'Green', wrong: ['🟣', '🟠', '🔴'] },
  { a: '🔴', b: '⚪', result: '🔴', name: 'Red', wrong: ['🔵', '🟡', '🟣'] },
  { a: '🔵', b: '⚪', result: '🔵', name: 'Blue', wrong: ['🔴', '🟢', '🟠'] },
];

export const initGame = makeQuizGame({
  hint: 'Mix the colours — what do you get?',
  makeQuestion: () => {
    const m = pick(MIXES);
    return {
      prompt: `${m.a} + ${m.b} = ?`,
      emoji: m.result,
      answer: m.name,
      choices: wrongChoices(m.name, [m.name, ...m.wrong]),
    };
  },
});
