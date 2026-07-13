function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function makeQuestion() {
  const a = randInt(1, 9);
  const b = randInt(1, 9);
  const answer = a + b;
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = answer + randInt(-4, 4);
    if (w !== answer && w > 0) wrong.add(w);
  }
  const balloons = [answer, ...wrong].sort(() => Math.random() - 0.5);
  return { a, b, answer, balloons };
}

export function initGame(root, ctx) {
  let score = 0, q = makeQuestion(), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">Pop the balloon with the right answer!</p>
      <div class="math-problem">${q.a} + ${q.b} = ?</div>
      <div class="balloon-row" id="row"></div>
    </div>`;
    q.balloons.forEach(n => {
      const b = document.createElement('button');
      b.className = 'balloon';
      b.innerHTML = `<span class="balloon-num">${n}</span>🎈`;
      b.onclick = () => pop(n, b);
      root.querySelector('#row').appendChild(b);
    });
  }

  function pop(n, btn) {
    if (lock) return;
    lock = true;
    if (n === q.answer) {
      btn.classList.add('pop');
      score += 12;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 700);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('.balloon').forEach(b => {
        if (+b.querySelector('.balloon-num').textContent === q.answer) b.classList.add('pop');
      });
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 900);
    }
  }

  render();
}
