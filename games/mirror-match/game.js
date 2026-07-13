const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316'];
const SHAPES = ['●', '▲', '■', '★'];

function randGrid(size = 3) {
  const g = [];
  for (let r = 0; r < size; r++) {
    g[r] = [];
    for (let c = 0; c < size; c++) {
      if (Math.random() < 0.55) {
        g[r][c] = {
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: SHAPES[Math.floor(Math.random() * SHAPES.length)]
        };
      } else g[r][c] = null;
    }
  }
  return g;
}

function mirrorH(grid) {
  return grid.map(row => [...row].reverse());
}

function rotate90(grid) {
  const n = grid.length;
  const out = Array.from({ length: n }, () => Array(n).fill(null));
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      out[c][n - 1 - r] = grid[r][c];
  return out;
}

function gridKey(g) {
  return g.map(row => row.map(c => c ? c.color + c.shape : '.').join('')).join('|');
}

function renderGrid(g, small = false) {
  return `<div class="mm-grid${small ? ' small' : ''}">${g.map(row =>
    row.map(cell => `<div class="mm-cell">${cell
      ? `<span style="color:${cell.color}">${cell.shape}</span>` : ''}</div>`).join('')
  ).join('')}</div>`;
}

export function initGame(root, ctx) {
  let score = 0, lock = false;

  function newRound() {
    const grid = randGrid(3);
    const correct = mirrorH(grid);
    const distractors = [
      rotate90(grid),
      rotate90(rotate90(grid)),
      grid.map(row => row.map(c => c ? { ...c, shape: SHAPES[(SHAPES.indexOf(c.shape) + 1) % SHAPES.length] } : null))
    ];
    const options = [correct];
    for (const d of distractors) {
      if (options.length >= 4) break;
      if (!options.some(o => gridKey(o) === gridKey(d))) options.push(d);
    }
    while (options.length < 4) options.push(rotate90(options[options.length - 1]));
    const shuffled = [...options].sort(() => Math.random() - 0.5);
    const answerIdx = shuffled.findIndex(o => gridKey(o) === gridKey(correct));
    return { grid, shuffled, answerIdx };
  }

  let round = newRound();

  function render() {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="math-hint">Pick the mirror image 🪞</p>
        <div class="mm-original">${renderGrid(round.grid)}</div>
        <div class="mm-options" id="opts"></div>
      </div>`;
    const opts = root.querySelector('#opts');
    round.shuffled.forEach((g, i) => {
      const btn = document.createElement('button');
      btn.className = 'mm-opt';
      btn.innerHTML = renderGrid(g, true);
      btn.onclick = () => pick(i, btn);
      opts.appendChild(btn);
    });
  }

  function pick(i, btn) {
    if (lock) return;
    lock = true;
    if (i === round.answerIdx) {
      btn.classList.add('correct');
      score += 10;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { round = newRound(); lock = false; render(); }, 700);
    } else {
      btn.classList.add('wrong');
      [...root.querySelectorAll('.mm-opt')][round.answerIdx]?.classList.add('correct');
      setTimeout(() => { round = newRound(); lock = false; render(); }, 900);
    }
  }

  render();
}
