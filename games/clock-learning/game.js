function clockSvg(hour, minute = 0) {
  const hA = (hour % 12) * 30 + minute * 0.5;
  const mA = minute * 6;
  return `<div class="clock-wrap"><svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="#fff" stroke="#312e81" stroke-width="2"/>
    <line x1="50" y1="50" x2="50" y2="22" stroke="#312e81" stroke-width="2.5" stroke-linecap="round" transform="rotate(${mA} 50 50)"/>
    <line x1="50" y1="50" x2="50" y2="16" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" transform="rotate(${hA} 50 50)"/>
    <circle cx="50" cy="50" r="3" fill="#312e81"/>
  </svg></div>`;
}

function makeQuestion() {
  const hour = Math.floor(Math.random() * 12) + 1;
  const answer = `${hour} o'clock`;
  const wrong = new Set();
  while (wrong.size < 3) {
    const h = Math.floor(Math.random() * 12) + 1;
    const label = `${h} o'clock`;
    if (label !== answer) wrong.add(label);
  }
  return { hour, minute: 0, answer, choices: [answer, ...wrong].sort(() => Math.random() - 0.5) };
}

export function initGame(root, ctx) {
  let score = 0, q = makeQuestion(), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">Read the clock — what time is it?</p>
      ${clockSvg(q.hour, q.minute)}
      <div class="math-choices" id="ch"></div></div>`;
    q.choices.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.onclick = () => pick(opt, b);
      root.querySelector('#ch').appendChild(b);
    });
  }

  function pick(opt, btn) {
    if (lock) return;
    lock = true;
    if (opt === q.answer) {
      btn.classList.add('correct');
      score += 12;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('#ch button').forEach(b => { if (b.textContent === q.answer) b.classList.add('correct'); });
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 900);
    }
  }
  render();
}
