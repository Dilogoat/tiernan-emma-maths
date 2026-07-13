function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function makeQuestion(level) {
  const max = level < 3 ? 10 : level < 6 ? 20 : 50;
  const a = randInt(1, max);
  const b = randInt(1, max);
  const answer = a + b;
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = answer + randInt(-5, 5);
    if (w !== answer && w >= 0) wrong.add(w);
  }
  const choices = [answer, ...wrong].sort(() => Math.random() - 0.5);
  return { a, b, answer, choices };
}

export function initGame(root, ctx) {
  let score = 0;
  let streak = 0;
  let level = 1;
  let q = makeQuestion(level);
  let lock = false;

  function render() {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span> • Level ${level}</p>
        <div class="add-problem">${q.a} + ${q.b} = ?</div>
        <div class="add-choices" id="choices"></div>
        <p class="add-streak">Streak: <span id="st">${streak}</span> 🔥</p>
      </div>`;
    const box = root.querySelector('#choices');
    q.choices.forEach(n => {
      const btn = document.createElement('button');
      btn.textContent = n;
      btn.onclick = () => pick(n, btn);
      box.appendChild(btn);
    });
  }

  function pick(n, btn) {
    if (lock) return;
    lock = true;
    if (n === q.answer) {
      btn.classList.add('correct');
      streak++;
      score += 10 + Math.min(streak, 5);
      if (streak % 5 === 0) level = Math.min(level + 1, 10);
      root.querySelector('#sc').textContent = score;
      root.querySelector('#st').textContent = streak;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(level); lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong');
      streak = 0;
      root.querySelector('#st').textContent = streak;
      [...root.querySelectorAll('#choices button')].forEach(b => {
        if (+b.textContent === q.answer) b.classList.add('correct');
      });
      setTimeout(() => { q = makeQuestion(level); lock = false; render(); }, 900);
    }
  }

  render();
}
