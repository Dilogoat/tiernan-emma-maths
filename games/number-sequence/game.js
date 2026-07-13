function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function makeQuestion() {
  const step = [2, 3, 5, 10][randInt(0, 3)];
  const start = randInt(1, 8);
  const seq = [start, start + step, start + step * 2, start + step * 3];
  const answer = start + step * 4;
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = answer + randInt(-step * 2, step * 2);
    if (w !== answer && w > 0) wrong.add(w);
  }
  return {
    text: `${seq.join(', ')}, ?`,
    answer,
    choices: [answer, ...wrong].sort(() => Math.random() - 0.5),
  };
}

export function initGame(root, ctx) {
  let score = 0, q = makeQuestion(), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">What number comes next?</p>
      <div class="math-problem">${q.text}</div><div class="math-choices" id="ch"></div></div>`;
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
      score += 15;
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
