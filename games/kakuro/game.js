const PUZZLES = [
  {
    solution: [[1, 3], [2, 4]],
    rowClues: [4, 6],
    colClues: [3, 7],
  },
  {
    solution: [[2, 1], [3, 2]],
    rowClues: [3, 5],
    colClues: [5, 3],
  },
  {
    solution: [[1, 2], [3, 1]],
    rowClues: [3, 4],
    colClues: [4, 3],
  },
  {
    solution: [[2, 3], [1, 4]],
    rowClues: [5, 5],
    colClues: [3, 7],
  },
];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function initGame(root, ctx) {
  let puzzle = pick(PUZZLES);
  let cells = puzzle.solution.map(row => row.map(() => null));
  let score = 0, solved = 0, selected = null;

  function checkWin() {
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 2; c++)
        if (cells[r][c] !== puzzle.solution[r][c]) return false;
    return true;
  }

  function render(msg = 'Tap a cell, then pick a number (1–4)') {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Solved: <span id="sc">${solved}</span> • Score: <span id="pts">${score}</span></p>
        <p class="kk-hint">${msg}</p>
        <div class="kk-wrap">
          <div class="kk-corner"></div>
          ${puzzle.colClues.map(n => `<div class="kk-clue top">${n}</div>`).join('')}
          ${[0, 1].map(r => `
            <div class="kk-clue left">${puzzle.rowClues[r]}</div>
            ${[0, 1].map(c => `
              <button class="kk-cell${selected?.r === r && selected?.c === c ? ' sel' : ''}" data-r="${r}" data-c="${c}">
                ${cells[r][c] ?? ''}
              </button>`).join('')}
          `).join('')}
        </div>
        <div class="kk-pad" id="pad">
          ${[1, 2, 3, 4].map(n => `<button class="game-btn secondary kk-num" data-n="${n}">${n}</button>`).join('')}
          <button class="game-btn secondary kk-num" data-n="0">✕</button>
        </div>
      </div>`;

    root.querySelectorAll('.kk-cell').forEach(btn => {
      btn.onclick = () => {
        selected = { r: +btn.dataset.r, c: +btn.dataset.c };
        render();
      };
    });
    root.querySelectorAll('.kk-num').forEach(btn => {
      btn.onclick = () => {
        if (!selected) return;
        const n = +btn.dataset.n;
        cells[selected.r][selected.c] = n || null;
        if (checkWin()) {
          solved++;
          score += 50;
          ctx.reportScore(score);
          puzzle = pick(PUZZLES);
          cells = puzzle.solution.map(row => row.map(() => null));
          selected = null;
          render('🎉 Correct! New puzzle!');
        } else render();
      };
    });
  }

  render();
}
