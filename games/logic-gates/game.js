import { makeQuizGame, pick, shuffle } from '/shared/quiz-game.js';

const GATES = ['AND', 'OR', 'NOT'];

function evalGate(gate, a, b) {
  if (gate === 'AND') return a && b ? 1 : 0;
  if (gate === 'OR') return a || b ? 1 : 0;
  if (gate === 'NOT') return a ? 0 : 1;
  return 0;
}

function makeQuestion() {
  const gate = pick(GATES);
  const a = Math.random() < 0.5 ? 0 : 1;
  const b = gate === 'NOT' ? 0 : Math.random() < 0.5 ? 0 : 1;
  const answer = String(evalGate(gate, a, b));
  const prompt = gate === 'NOT'
    ? `NOT ${a} = ?`
    : `${a} ${gate} ${b} = ?`;
  const wrong = shuffle(['0', '1'].filter(x => x !== answer));
  return { prompt, answer, choices: shuffle([answer, ...wrong]), hint: 'Pick the output (0 or 1)' };
}

export const initGame = makeQuizGame({ makeQuestion, hint: 'Truth table quiz' });
