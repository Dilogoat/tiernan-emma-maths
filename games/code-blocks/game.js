const LEVELS = [
  {
    grid: [
      ['.', '.', '⭐'],
      ['.', '.', '.'],
      ['🤖', '.', '.'],
    ],
    start: { r: 2, c: 0, dir: 0 }, // 0=N 1=E 2=S 3=W
    solution: ['→', '→', '↑', '→'],
  },
  {
    grid: [
      ['⭐', '.', '.'],
      ['.', '.', '.'],
      ['.', '.', '🤖'],
    ],
    start: { r: 2, c: 2, dir: 3 },
    solution: ['↑', '↺', '→', '→', '→'],
  },
  {
    grid: [
      ['.', '⭐', '.'],
      ['.', '.', '.'],
      ['🤖', '.', '.'],
    ],
    start: { r: 2, c: 0, dir: 0 },
    solution: ['→', '→', '↻', '→'],
  },
];

const DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];
const BLOCKS = [
  { id: '→', label: '→ Forward', run: s => ({ ...s, r: s.r + DR[s.dir], c: s.c + DC[s.dir] }) },
  { id: '↺', label: '↺ Turn Left', run: s => ({ ...s, dir: (s.dir + 3) % 4 }) },
  { id: '↻', label: '↻ Turn Right', run: s => ({ ...s, dir: (s.dir + 1) % 4 }) },
];

function inBounds(grid, r, c) {
  return r >= 0 && c >= 0 && r < grid.length && c < grid[0].length;
}

function findStar(grid) {
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[r].length; c++)
      if (grid[r][c] === '⭐') return { r, c };
  return null;
}

function simulate(grid, start, program) {
  let state = { ...start };
  for (const id of program) {
    const block = BLOCKS.find(b => b.id === id);
    if (!block) continue;
    state = block.run(state);
    if (!inBounds(grid, state.r, state.c)) return null;
  }
  const star = findStar(grid);
  return star && state.r === star.r && state.c === star.c;
}

export function initGame(root, ctx) {
  let levelIdx = 0, program = [], score = 0, msg = '';

  function render() {
    const lvl = LEVELS[levelIdx];
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Level <span id="lv">${levelIdx + 1}</span> • Score: <span id="sc">${score}</span></p>
        <p class="cb-hint">Add blocks, then Run — reach the ⭐!</p>
        <div class="cb-grid" id="grid"></div>
        <div class="cb-blocks" id="blocks">
          ${BLOCKS.map(b => `<button class="game-btn secondary cb-add" data-id="${b.id}">${b.label}</button>`).join('')}
        </div>
        <div class="cb-program" id="prog">${program.map((id, i) =>
          `<span class="cb-step" data-i="${i}">${id} <button class="cb-rm" data-i="${i}">✕</button></span>`).join(' ') || '(empty)'}</div>
        <div class="cb-actions">
          <button class="game-btn" id="run">▶ Run</button>
          <button class="game-btn secondary" id="clear">Clear</button>
          <button class="game-btn secondary" id="reset">Reset Level</button>
        </div>
        <p class="cb-msg">${msg}</p>
      </div>`;

    const g = root.querySelector('#grid');
    lvl.grid.forEach(row => {
      row.forEach(cell => {
        const d = document.createElement('div');
        d.className = 'cb-cell';
        d.textContent = cell;
        g.appendChild(d);
      });
    });

    root.querySelectorAll('.cb-add').forEach(btn => {
      btn.onclick = () => { if (program.length < 8) { program.push(btn.dataset.id); render(); } };
    });
    root.querySelectorAll('.cb-rm').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); program.splice(+btn.dataset.i, 1); render(); };
    });
    root.querySelector('#run').onclick = () => {
      const lvl = LEVELS[levelIdx];
      if (simulate(lvl.grid, lvl.start, program)) {
        msg = '🎉 Star reached!';
        score += 50;
        ctx.reportScore(score);
        setTimeout(() => {
          levelIdx = (levelIdx + 1) % LEVELS.length;
          program = [];
          msg = '';
          render();
        }, 1200);
      } else msg = 'Not quite — try different blocks!';
      render();
    };
    root.querySelector('#clear').onclick = () => { program = []; msg = ''; render(); };
    root.querySelector('#reset').onclick = () => { program = []; msg = ''; render(); };
  }

  render();
}
