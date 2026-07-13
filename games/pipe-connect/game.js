// type: S=straight, C=corner, T=T-junction, X=cross, W=source, D=drain
// rotation 0-3 (90° steps)
const CHARS = {
  S: ['─', '│', '─', '│'],
  C: ['┘', '└', '┌', '┐'],
  T: ['┬', '├', '┴', '┤'],
  X: ['┼', '┼', '┼', '┼'],
  W: ['💧', '💧', '💧', '💧'],
  D: ['🕳', '🕳', '🕳', '🕳'],
};

const CONN = {
  S: [[1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1]],
  C: [[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1], [0, 1, 1, 0]],
  T: [[1, 1, 1, 0], [1, 0, 1, 1], [0, 1, 1, 1], [1, 1, 0, 1]],
  X: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]],
  W: [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]],
  D: [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]],
};

const DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1]; // N E S W

const LEVELS = [
  {
    grid: [
      ['W', 'C', 'S', 'C', 'D'],
      ['.', '.', 'C', '.', '.'],
      ['.', '.', 'S', '.', '.'],
      ['.', '.', 'C', '.', '.'],
      ['.', '.', 'S', '.', '.'],
    ],
    rots: [
      [0, 1, 0, 2],
      [0, 0, 3, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ],
  },
  {
    grid: [
      ['W', 'S', 'C', '.', '.'],
      ['.', '.', 'S', 'C', 'D'],
      ['.', '.', 'T', '.', '.'],
      ['.', '.', 'S', '.', '.'],
      ['.', '.', 'C', 'S', '.'],
    ],
    rots: [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0],
      [0, 0, 2, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 3, 0, 0],
    ],
  },
];

function cloneLevel(lvl) {
  const pipes = [];
  for (let r = 0; r < lvl.grid.length; r++) {
    pipes[r] = [];
    for (let c = 0; c < lvl.grid[r].length; c++) {
      const t = lvl.grid[r][c];
      if (t === '.') pipes[r][c] = null;
      else pipes[r][c] = { type: t, rot: lvl.rots[r][c] };
    }
  }
  return pipes;
}

function connects(pipe, dir, rot) {
  if (!pipe) return false;
  return CONN[pipe.type][rot][dir];
}

function connected(pipes, r1, c1, d1, r2, c2, d2) {
  const a = pipes[r1][c1], b = pipes[r2][c2];
  if (!a || !b) return false;
  return connects(a, d1, a.rot) && connects(b, d2, b.rot);
}

function findEnds(pipes) {
  let src = null, drain = null;
  for (let r = 0; r < pipes.length; r++)
    for (let c = 0; c < pipes[r].length; c++) {
      if (pipes[r][c]?.type === 'W') src = [r, c];
      if (pipes[r][c]?.type === 'D') drain = [r, c];
    }
  return { src, drain };
}

function isConnected(pipes) {
  const { src, drain } = findEnds(pipes);
  if (!src || !drain) return false;
  const rows = pipes.length, cols = pipes[0].length;
  const vis = Array.from({ length: rows }, () => Array(cols).fill(false));
  const q = [[src[0], src[1]]];
  vis[src[0]][src[1]] = true;
  while (q.length) {
    const [r, c] = q.shift();
    if (r === drain[0] && c === drain[1]) return true;
    for (let d = 0; d < 4; d++) {
      const nr = r + DR[d], nc = c + DC[d];
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || vis[nr][nc]) continue;
      if (connected(pipes, r, c, d, nr, nc, (d + 2) % 4)) {
        vis[nr][nc] = true;
        q.push([nr, nc]);
      }
    }
  }
  return false;
}

export function initGame(root, ctx) {
  let levelIdx = 0, score = 0, won = false;
  let pipes = cloneLevel(LEVELS[0]);

  function render(msg = 'Tap pipes to rotate — connect 💧 to 🕳') {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Level <span id="lv">${levelIdx + 1}</span> • Score: <span id="sc">${score}</span></p>
        <p class="pc-hint">${won ? '🎉 Water flows! Next level…' : msg}</p>
        <div class="pc-grid" id="grid"></div>
        <button class="game-btn" id="reset" style="margin-top:12px">Reset Level</button>
      </div>`;
    const grid = root.querySelector('#grid');
    pipes.forEach((row, r) => {
      row.forEach((pipe, c) => {
        const cell = document.createElement('button');
        cell.className = 'pc-cell' + (pipe ? '' : ' empty');
        if (pipe) {
          cell.textContent = CHARS[pipe.type][pipe.rot];
          cell.onclick = () => {
            if (pipe.type === 'W' || pipe.type === 'D') return;
            pipe.rot = (pipe.rot + 1) % 4;
            won = isConnected(pipes);
            if (won) {
              score += 100;
              ctx.reportScore(score);
              setTimeout(() => {
                levelIdx = (levelIdx + 1) % LEVELS.length;
                pipes = cloneLevel(LEVELS[levelIdx]);
                won = false;
                render();
              }, 1200);
            } else render();
          };
        }
        grid.appendChild(cell);
      });
    });
    root.querySelector('#reset').onclick = () => {
      pipes = cloneLevel(LEVELS[levelIdx]);
      won = false;
      render();
    };
  }

  render();
}
