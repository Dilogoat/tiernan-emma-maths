import { makeQuizGame, pick, shuffle } from '/shared/quiz-game.js';

const BLOCKS = ['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'];

function makeQuestion() {
  const unit = pick([2, 3]);
  const pattern = shuffle(BLOCKS).slice(0, unit);
  const reps = 2;
  const seq = [];
  for (let i = 0; i < reps; i++) seq.push(...pattern);
  const answer = pattern[seq.length % unit];
  const pool = BLOCKS.filter(b => b !== answer);
  const choices = shuffle([answer, ...shuffle(pool).slice(0, 3)]);
  return {
    prompt: 'What block comes next?',
    emoji: seq.join(' '),
    answer,
    choices,
  };
}

export const initGame = makeQuizGame({
  hint: 'Continue the pattern!',
  makeQuestion,
});
