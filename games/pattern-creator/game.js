import { makeQuizGame, pick, shuffle } from '/shared/quiz-game.js';

const PALETTE = ['🔴', '🔵', '🟡', '🟢'];

function makeQuestion() {
  const a = pick(PALETTE);
  const b = pick(PALETTE.filter(c => c !== a));
  const pattern = [a, b];
  const reps = 3;
  const seq = [];
  for (let i = 0; i < reps; i++) seq.push(...pattern);
  const answer = pattern[seq.length % 2];
  const choices = shuffle([answer, ...shuffle(PALETTE.filter(c => c !== answer)).slice(0, 3)]);
  return {
    prompt: 'Continue the pattern!',
    emoji: seq.join(' '),
    answer,
    choices,
  };
}

export const initGame = makeQuizGame({
  hint: 'AB pattern — what comes next?',
  makeQuestion,
});
