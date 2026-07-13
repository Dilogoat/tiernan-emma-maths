function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

const STEPS = [2, 5, 10];

function makeQuestion() {
  const step = STEPS[randInt(0, STEPS.length - 1)];
  const count = randInt(3, 5);
  const seq = Array.from({ length: count }, (_, i) => step * (i + 1));
  const answer = step * (count + 1);
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = answer + randInt(-step, step) * randInt(1, 2);
    if (w !== answer && w > 0) wrong.add(w);
  }
  return { step, seq, answer, choices: [answer, ...wrong].sort(() => Math.random() - 0.5) };
}

export function initGame(root, ctx) {
  let score = 0, q = makeQuestion(), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">Skip counting by ${q.step}s — what comes next?</p>
      <div class="math-problem">${q.seq.join(', ')}, ?</div>
      <div class="math-choices" id="ch"></div></div>`;
    q.choices.forEach(n => {
      const b = document.createElement('button');
      b.textContent = n;
      b.onclick = () => pick(n, b);
      root.querySelector('#ch').appendChild(b);
    });
  }

  function pick(n, btn) {
    if (lock) return;
    lock = true;
    if (n === q.answer) {
      btn.classList.add('correct');
      score += 12;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('#ch button').forEach(b => { if (+b.textContent === q.answer) b.classList.add('correct'); });
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 900);
    }
  }
  render();
}
