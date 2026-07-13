const SIZE = 4;
const BOX = 2;

const PUZZLES = [
  {
    givens: [[1, 0, 0, 4], [0, 4, 0, 0], [0, 0, 4, 0], [4, 0, 2, 0]],
    solution: [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]
  },
  {
    givens: [[4, 0, 0, 1], [0, 1, 4, 0], [0, 4, 0, 0], [1, 0, 3, 4]],
    solution: [[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]
  },
  {
    givens: [[0, 4, 0, 3], [1, 0, 0, 0], [0, 2, 3, 0], [3, 0, 2, 4]],
    solution: [[2, 4, 1, 3], [1, 3, 4, 2], [4, 2, 3, 1], [3, 1, 2, 4]]
  }
];

function isComplete(grid) {
  return grid.every(row => row.every(v => v >= 1 && v <= SIZE));
}

function isValidGrid(grid) {
  for (let i = 0; i < SIZE; i++) {
    const row = new Set(grid[i]);
    const col = new Set(grid.map(r => r[i]));
    if (row.size !== SIZE || col.size !== SIZE) return false;
    if ([...row].some(v => v < 1 || v > SIZE) || [...col].some(v => v < 1 || v > SIZE)) return false;
  }
  for (let br = 0; br < SIZE; br += BOX) {
    for (let bc = 0; bc < SIZE; bc += BOX) {
      const box = [];
      for (let r = br; r < br + BOX; r++) {
        for (let c = bc; c < bc + BOX; c++) box.push(grid[r][c]);
      }
      if (new Set(box).size !== SIZE) return false;
    }
  }
  return true;
}

function conflictCells(grid) {
  const bad = new Set();
  const markDupes = (cells) => {
    const seen = new Map();
    for (const [r, c] of cells) {
      const v = grid[r][c];
      if (v < 1 || v > SIZE) continue;
      if (!seen.has(v)) seen.set(v, []);
      seen.get(v).push([r, c]);
    }
    for (const coords of seen.values()) {
      if (coords.length > 1) coords.forEach(([r, c]) => bad.add(`${r},${c}`));
    }
  };

  for (let i = 0; i < SIZE; i++) {
    markDupes([[i, 0], [i, 1], [i, 2], [i, 3]]);
    markDupes([[0, i], [1, i], [2, i], [3, i]]);
  }
  for (let br = 0; br < SIZE; br += BOX) {
    for (let bc = 0; bc < SIZE; bc += BOX) {
      const cells = [];
      for (let r = br; r < br + BOX; r++) {
        for (let c = bc; c < bc + BOX; c++) cells.push([r, c]);
      }
      markDupes(cells);
    }
  }
  return bad;
}

function isSolved(grid, solution) {
  return isComplete(grid) && isValidGrid(grid) &&
    grid.every((row, r) => row.every((v, c) => v === solution[r][c]));
}

export function initGame(root, ctx) {
  let puzzle = PUZZLES[Math.floor(Math.random() * PUZZLES.length)];
  let grid = puzzle.givens.map(r => [...r]);
  let selected = null;
  let score = 0;
  let won = false;

  function render() {
    root.innerHTML = `
      <div class="game-panel sudoku-panel">
        <p class="game-score-line">Score: <span id="s-score">${score}</span> • 4×4 Kid Sudoku</p>
        <div class="sudoku-wrap"><div class="sudoku-grid" id="grid"></div></div>
        <div class="sudoku-numpad" id="numpad"></div>
        <div class="sudoku-actions">
          <button class="game-btn" id="check">Check ✓</button>
          <button class="game-btn secondary" id="hint">Hint 💡</button>
          <button class="game-btn secondary" id="new">New Game</button>
        </div>
        <p id="msg" style="text-align:center;margin-top:12px;font-weight:600;"></p>
      </div>`;

    const gridEl = root.querySelector('#grid');
    const msg = root.querySelector('#msg');

    function updateErrors() {
      const bad = conflictCells(grid);
      gridEl.querySelectorAll('.sudoku-cell').forEach(cell => {
        const r = +cell.dataset.r;
        const c = +cell.dataset.c;
        const wrong = bad.has(`${r},${c}`) ||
          (grid[r][c] && grid[r][c] !== puzzle.solution[r][c]);
        cell.classList.toggle('error', !puzzle.givens[r][c] && !!grid[r][c] && wrong);
      });
    }

    function tryWin() {
      if (won || !isSolved(grid, puzzle.solution)) return;
      won = true;
      score += 50;
      root.querySelector('#s-score').textContent = score;
      msg.textContent = '🎉 Perfect! You solved it!';
      msg.style.color = '#16a34a';
      ctx.reportScore(score);
    }

    grid.forEach((row, r) => row.forEach((val, c) => {
      const inp = document.createElement('input');
      inp.className = 'sudoku-cell' + (puzzle.givens[r][c] ? ' fixed' : '');
      inp.maxLength = 1;
      inp.value = val || '';
      inp.readOnly = !!puzzle.givens[r][c];
      inp.dataset.r = r; inp.dataset.c = c;
      inp.onclick = () => {
        selected = [r, c];
        gridEl.querySelectorAll('.sudoku-cell').forEach(x => x.classList.remove('selected'));
        inp.classList.add('selected');
      };
      inp.oninput = () => {
        if (puzzle.givens[r][c]) return;
        const n = parseInt(inp.value, 10);
        grid[r][c] = n >= 1 && n <= SIZE ? n : 0;
        if (!grid[r][c]) inp.value = '';
        updateErrors();
        tryWin();
      };
      gridEl.appendChild(inp);
    }));

    const pad = root.querySelector('#numpad');
    [1, 2, 3, 4, '⌫'].forEach(n => {
      const b = document.createElement('button');
      b.textContent = n;
      b.onclick = () => {
        if (!selected || won) return;
        const [r, c] = selected;
        if (puzzle.givens[r][c]) return;
        if (n === '⌫') grid[r][c] = 0;
        else { grid[r][c] = n; score += 1; root.querySelector('#s-score').textContent = score; }
        const cell = gridEl.querySelector(`[data-r="${r}"][data-c="${c}"]`);
        if (cell) cell.value = grid[r][c] || '';
        updateErrors();
        tryWin();
      };
      pad.appendChild(b);
    });

    root.querySelector('#check').onclick = () => {
      if (won) return;
      gridEl.querySelectorAll('.sudoku-cell').forEach(cell => cell.classList.remove('error'));

      if (!isComplete(grid)) {
        msg.textContent = 'Fill every cell first!';
        msg.style.color = '#dc2626';
        return;
      }

      const bad = conflictCells(grid);
      let ok = bad.size === 0;
      grid.forEach((row, r) => row.forEach((v, c) => {
        const cell = gridEl.querySelector(`[data-r="${r}"][data-c="${c}"]`);
        const wrong = bad.has(`${r},${c}`) || v !== puzzle.solution[r][c];
        if (wrong) {
          ok = false;
          if (cell && !puzzle.givens[r][c]) cell.classList.add('error');
        }
      }));

      if (ok) tryWin();
      else {
        msg.textContent = bad.size
          ? 'Some rows, columns, or boxes have duplicates!'
          : 'Some cells are wrong — keep trying!';
        msg.style.color = '#dc2626';
      }
    };

    root.querySelector('#hint').onclick = () => {
      if (!selected || won) return;
      const [r, c] = selected;
      if (puzzle.givens[r][c]) return;
      grid[r][c] = puzzle.solution[r][c];
      const cell = gridEl.querySelector(`[data-r="${r}"][data-c="${c}"]`);
      cell.value = grid[r][c];
      score = Math.max(0, score - 5);
      root.querySelector('#s-score').textContent = score;
      updateErrors();
      tryWin();
    };

    root.querySelector('#new').onclick = () => {
      puzzle = PUZZLES[Math.floor(Math.random() * PUZZLES.length)];
      grid = puzzle.givens.map(row => [...row]);
      selected = null;
      score = 0;
      won = false;
      render();
    };
  }

  render();
}
