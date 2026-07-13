export function initGame(root, ctx) {
  const W = 15, H = 15, SZ = 20;
  let snake = [{ x: 7, y: 7 }], dir = { x: 1, y: 0 }, food = { x: 10, y: 7 }, score = 0, over = false, timer;

  root.innerHTML = `<div class="game-panel centered"><p class="game-score-line">Score: <span id="sc">0</span></p><canvas id="c" width="${W*SZ}" height="${H*SZ}" style="border-radius:12px"></canvas><p class="game-hint">Use arrow keys or tap sides</p><div class="snake-dpad"><div></div><button class="game-btn secondary" data-d="0,-1">↑</button><div></div><button class="game-btn secondary" data-d="-1,0">←</button><button class="game-btn secondary" data-d="0,0">·</button><button class="game-btn secondary" data-d="1,0">→</button><div></div><button class="game-btn secondary" data-d="0,1">↓</button><div></div></div><button class="game-btn game-actions" id="restart" style="display:none">Play Again</button></div>`;

  const canvas = root.querySelector('#c');
  const c = canvas.getContext('2d');

  function draw() {
    c.fillStyle = '#1e293b'; c.fillRect(0, 0, W*SZ, H*SZ);
    c.fillStyle = '#ef4444'; c.fillRect(food.x*SZ, food.y*SZ, SZ-2, SZ-2);
    snake.forEach((s, i) => { c.fillStyle = i ? '#22c55e' : '#4ade80'; c.fillRect(s.x*SZ, s.y*SZ, SZ-2, SZ-2); });
  }

  function tick() {
    if (over) return;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.x >= W || head.y < 0 || head.y >= H || snake.some(s => s.x === head.x && s.y === head.y)) {
      over = true; clearInterval(timer); root.querySelector('#restart').style.display = 'inline-block'; ctx.reportScore(score); return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10; root.querySelector('#sc').textContent = score;
      food = { x: Math.floor(Math.random()*W), y: Math.floor(Math.random()*H) };
    } else snake.pop();
    draw();
  }

  root.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    const [dx, dy] = b.dataset.d.split(',').map(Number);
    if (dx || dy) dir = { x: dx, y: dy };
  });
  document.onkeydown = e => {
    if (e.key === 'ArrowUp' && dir.y !== 1) dir = { x: 0, y: -1 };
    if (e.key === 'ArrowDown' && dir.y !== -1) dir = { x: 0, y: 1 };
    if (e.key === 'ArrowLeft' && dir.x !== 1) dir = { x: -1, y: 0 };
    if (e.key === 'ArrowRight' && dir.x !== -1) dir = { x: 1, y: 0 };
  };
  root.querySelector('#restart').onclick = () => location.reload();
  draw(); timer = setInterval(tick, 150);
}
