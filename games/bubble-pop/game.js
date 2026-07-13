const TARGETS = [
  { emoji: '🔴', label: 'Red', pool: ['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'] },
  { emoji: '⭐', label: 'Stars', pool: ['⭐', '🌟', '☄️', '🌙', '☀️', '🪐'] },
  { emoji: '🐶', label: 'Dogs', pool: ['🐶', '🐱', '🐸', '🐷', '🐮', '🐔'] },
];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function initGame(root, ctx) {
  let score = 0, target = newTarget(), lock = false;

  function newTarget() {
    const t = pick(TARGETS);
    const bubbles = [...t.pool].sort(() => Math.random() - 0.5).slice(0, 6);
    if (!bubbles.includes(t.emoji)) bubbles[0] = t.emoji;
    return { ...t, bubbles: bubbles.sort(() => Math.random() - 0.5) };
  }

  function render() {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">Pop all the <strong>${target.label}</strong> bubbles!</p>
      <div class="quiz-emoji">${target.emoji}</div>
      <div class="bubble-grid" id="grid"></div>
    </div>`;
    target.bubbles.forEach((b, i) => {
      const btn = document.createElement('button');
      btn.className = 'bubble';
      btn.textContent = b;
      btn.onclick = () => pop(b, btn, i);
      root.querySelector('#grid').appendChild(btn);
    });
  }

  function pop(emoji, btn, i) {
    if (lock || btn.classList.contains('popped')) return;
    if (emoji !== target.emoji) {
      btn.classList.add('wrong');
      setTimeout(() => btn.classList.remove('wrong'), 400);
      return;
    }
    lock = true;
    btn.classList.add('popped');
    score += 15;
    root.querySelector('#sc').textContent = score;
    ctx.reportScore(score);
    const left = root.querySelectorAll('.bubble:not(.popped)').length;
    if (left === 0) {
      setTimeout(() => { target = newTarget(); lock = false; render(); }, 600);
    } else {
      lock = false;
    }
  }

  render();
}
