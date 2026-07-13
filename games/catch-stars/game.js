export function initGame(root, ctx) {
  let score = 0, timeLeft = 30, playing = false, basket = 50, spawnTimer, gameTimer, stars = [];

  function render(end = false) {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">${end ? 'Great catching!' : playing ? `Time: ${timeLeft}s — tap the stars!` : 'Catch falling stars!'}</p>
      <div class="catch-area" id="area"><div class="catch-basket" id="basket">🧺</div></div>
      <div style="text-align:center"><button class="game-btn" id="start">${end ? 'Play Again' : 'Start!'}</button></div>
    </div>`;
    root.querySelector('#start').onclick = () => { if (!playing || end) start(); };
    if (playing && !end) setupControls();
  }

  function setupControls() {
    const area = root.querySelector('#area');
    const basketEl = root.querySelector('#basket');
    const move = clientX => {
      const rect = area.getBoundingClientRect();
      basket = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
      basketEl.style.left = basket + '%';
    };
    area.onmousemove = e => move(e.clientX);
    area.ontouchmove = e => { e.preventDefault(); move(e.touches[0].clientX); };
  }

  function spawn() {
    if (!playing) return;
    const area = root.querySelector('#area');
    if (!area) return;
    const star = document.createElement('span');
    star.className = 'catch-star';
    star.textContent = ['⭐', '🌟', '✨'][Math.floor(Math.random() * 3)];
    const x = 10 + Math.random() * 80;
    star.style.left = x + '%';
    star.style.animationDuration = (2 + Math.random() * 2) + 's';
    star.onclick = () => {
      score += 10;
      ctx.reportScore(score);
      const sc = root.querySelector('#sc');
      if (sc) sc.textContent = score;
      star.remove();
    };
    area.appendChild(star);
    setTimeout(() => star.remove(), 4500);
    spawnTimer = setTimeout(spawn, 500 + Math.random() * 400);
  }

  function start() {
    clearInterval(gameTimer);
    clearTimeout(spawnTimer);
    score = 0;
    timeLeft = 30;
    playing = true;
    basket = 50;
    render();
    spawn();
    gameTimer = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        playing = false;
        clearInterval(gameTimer);
        clearTimeout(spawnTimer);
        ctx.reportScore(score);
        render(true);
      } else {
        const hint = root.querySelector('.math-hint');
        if (hint) hint.textContent = `Time: ${timeLeft}s — tap the stars!`;
      }
    }, 1000);
  }

  render();
}
