const MAZE = [
  '###############',
  '#S#     #     #',
  '# # ### # ### #',
  '# #   # #   # #',
  '# ### # ### # #',
  '#     #       #',
  '# ##### ##### #',
  '#     #       #',
  '# ### # ### # #',
  '#   # #   # # #',
  '# ### # ### # #',
  '#       #    G#',
  '###############'
];

export function initGame(root, ctx) {
  let pos = { x: 1, y: 1 }, score = 0, steps = 0;
  for (let y = 0; y < MAZE.length; y++) for (let x = 0; x < MAZE[y].length; x++) if (MAZE[y][x] === 'S') pos = { x, y };

  function render(msg = '') {
    root.innerHTML = `<div class="game-panel centered">
      <p class="game-score-line">Steps: ${steps} • Reach the ⭐</p>
      <pre id="maze" class="maze-display"></pre>
      <p class="game-hint">${msg || 'Use arrow keys'}</p>
    </div>`;
    const lines = MAZE.map((row, y) => row.split('').map((ch, x) => {
      if (x === pos.x && y === pos.y) return '🙂';
      if (ch === '#') return '█';
      if (ch === 'G') return '⭐';
      return ' ';
    }).join('')).join('\n');
    root.querySelector('#maze').textContent = lines;
  }

  function move(dx, dy) {
    const nx = pos.x + dx, ny = pos.y + dy;
    if (MAZE[ny][nx] === '#') return;
    pos = { x: nx, y: ny }; steps++;
    if (MAZE[ny][nx] === 'G') {
      score = Math.max(100 - steps, 10);
      ctx.reportScore(score);
      render('🎉 You reached the star!');
      return;
    }
    render();
  }

  document.onkeydown = e => {
    if (e.key === 'ArrowUp') move(0, -1);
    if (e.key === 'ArrowDown') move(0, 1);
    if (e.key === 'ArrowLeft') move(-1, 0);
    if (e.key === 'ArrowRight') move(1, 0);
  };
  render();
}
