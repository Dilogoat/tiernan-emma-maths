import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

function makeQuestion() {
  const total = pick([5, 6, 7, 8, 9, 10]);
  const part = Math.floor(Math.random() * (total - 1)) + 1;
  const answer = String(total - part);
  const wrong = wrongChoices(answer, [answer, ...Array.from({ length: total }, (_, i) => String(i)).filter(x => x !== answer && x !== String(part))]);
  return {
    prompt: `${total} = ${part} + ?`,
    answer,
    choices: wrong,
  };
}

export const initGame = makeQuizGame({
  hint: 'Find the missing part!',
  makeQuestion,
});
