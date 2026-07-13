function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function makeQuestion(level) {
  const max = level < 3 ? 5 : level < 6 ? 10 : 12;
  const b = randInt(2, max);
  const answer = randInt(2, max);
  const a = b * answer;
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = answer + randInt(-3, 3);
    if (w !== answer && w > 0) wrong.add(w);
  }
  return { text: `${a} ÷ ${b} = ?`, answer, choices: [answer, ...wrong].sort(() => Math.random() - 0.5) };
}

export function initGame(root, ctx) {
  let score = 0, streak = 0, level = 1, q = makeQuestion(level), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span> • Level ${level}</p>
      <div class="math-problem">${q.text}</div><div class="math-choices" id="ch"></div>
      <p class="math-streak">Streak: <span id="st">${streak}</span> 🔥</p></div>`;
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
      btn.classList.add('correct'); streak++;
      score += 10 + Math.min(streak, 5);
      if (streak % 5 === 0) level = Math.min(level + 1, 10);
      root.querySelector('#sc').textContent = score;
      root.querySelector('#st').textContent = streak;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(level); lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong'); streak = 0;
      root.querySelector('#st').textContent = streak;
      root.querySelectorAll('#ch button').forEach(b => { if (+b.textContent === q.answer) b.classList.add('correct'); });
      setTimeout(() => { q = makeQuestion(level); lock = false; render(); }, 900);
    }
  }
  render();
}
