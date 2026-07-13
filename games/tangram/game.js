import { pick, shuffle } from '/shared/quiz-game.js';

const SHAPES = {
  tri1: '🔺', tri2: '🔻', sq: '⬜', para: '🔷', triSm: '🔸',
};

const PUZZLES = [
  { name: 'House', emoji: '🏠', answer: '2 triangles + 1 square', wrong: ['3 triangles only', '1 square only', '2 squares + triangle'] },
  { name: 'Boat', emoji: '⛵', answer: '2 triangles + 1 parallelogram', wrong: ['3 squares', '1 triangle only', '2 parallelograms'] },
  { name: 'Cat', emoji: '🐱', answer: '2 large triangles + 1 small triangle', wrong: ['1 square only', '3 parallelograms', '2 squares'] },
  { name: 'Rocket', emoji: '🚀', answer: '2 triangles + 1 square + 1 small triangle', wrong: ['4 squares', '1 triangle only', '2 parallelograms only'] },
  { name: 'Fish', emoji: '🐟', answer: '2 triangles + 1 parallelogram + 1 square', wrong: ['3 squares', '1 triangle only', '4 small triangles'] },
  { name: 'Bird', emoji: '🐦', answer: '2 large triangles + 1 parallelogram', wrong: ['2 squares', '3 parallelograms', '1 triangle only'] },
];

export function initGame(root, ctx) {
  let score = 0, lock = false;
  let q = pick(PUZZLES);

  function render() {
    const choices = shuffle([q.answer, ...q.wrong]);
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="math-hint">Which tangram pieces make this shape?</p>
        <div class="tg-target">${q.emoji}</div>
        <p class="tg-name">${q.name}</p>
        <div class="tg-pieces">${Object.values(SHAPES).join(' ')}</div>
        <div class="math-choices tg-choices" id="ch"></div>
      </div>`;
    choices.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.onclick = () => pickOpt(opt, b);
      root.querySelector('#ch').appendChild(b);
    });
  }

  function pickOpt(opt, btn) {
    if (lock) return;
    lock = true;
    if (opt === q.answer) {
      btn.classList.add('correct');
      score += 10;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = pick(PUZZLES); lock = false; render(); }, 700);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('#ch button').forEach(b => { if (b.textContent === q.answer) b.classList.add('correct'); });
      setTimeout(() => { lock = false; render(); }, 900);
    }
  }

  render();
}
