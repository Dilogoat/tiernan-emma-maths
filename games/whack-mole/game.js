export function initGame(root, ctx) {
  let score = 0, timeLeft = 30, active = -1, timer, moleTimer, playing = false;

  function render(end = false) {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="whack-timer">${end ? 'Time\'s up!' : `Time: ${timeLeft}s`}</p>
      <div class="whack-grid" id="grid"></div>
      <div style="text-align:center;margin-top:12px">
        <button class="game-btn" id="start">${playing && !end ? 'Playing…' : end ? 'Play Again' : 'Start!'}</button>
      </div>
    </div>`;
    const grid = root.querySelector('#grid');
    for (let i = 0; i < 9; i++) {
      const h = document.createElement('button');
      h.className = 'whack-hole' + (i === active ? ' up' : '');
      h.onclick = () => whack(i);
      grid.appendChild(h);
    }
    root.querySelector('#start').onclick = () => {
      if (playing && !end) return;
      start();
    };
  }

  function popMole() {
    if (!playing) return;
    active = Math.floor(Math.random() * 9);
    render();
    clearTimeout(moleTimer);
    moleTimer = setTimeout(() => { active = -1; if (playing) render(); popMole(); }, 800 + Math.random() * 600);
  }

  function whack(i) {
    if (!playing || i !== active) return;
    score += 10;
    active = -1;
    clearTimeout(moleTimer);
    ctx.reportScore(score);
    const sc = root.querySelector('#sc');
    if (sc) sc.textContent = score;
    root.querySelectorAll('.whack-hole').forEach(h => h.classList.remove('up'));
    popMole();
  }

  function start() {
    clearInterval(timer);
    clearTimeout(moleTimer);
    score = 0;
    timeLeft = 30;
    playing = true;
    render();
    popMole();
    timer = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        playing = false;
        clearInterval(timer);
        clearTimeout(moleTimer);
        active = -1;
        ctx.reportScore(score);
        render(true);
      } else {
        const el = root.querySelector('.whack-timer');
        if (el) el.textContent = `Time: ${timeLeft}s`;
      }
    }, 1000);
  }

  render();
}
