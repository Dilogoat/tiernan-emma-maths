const PUZZLES = [
  {
    size: 4,
    words: [
      { word: 'CAT', row: 0, col: 0, dir: 'H', clue: 'Meows and purrs' },
      { word: 'CAR', row: 0, col: 0, dir: 'V', clue: 'Has wheels' },
      { word: 'ART', row: 2, col: 0, dir: 'H', clue: 'Painting or drawing' },
    ],
  },
  {
    size: 4,
    words: [
      { word: 'DOG', row: 0, col: 0, dir: 'H', clue: 'Barks and wags tail' },
      { word: 'DOT', row: 0, col: 0, dir: 'V', clue: 'Small round mark' },
      { word: 'GOT', row: 0, col: 2, dir: 'V', clue: 'Received something' },
    ],
  },
  {
    size: 5,
    words: [
      { word: 'STAR', row: 0, col: 0, dir: 'H', clue: 'Shines in the sky' },
      { word: 'SUN', row: 0, col: 0, dir: 'V', clue: 'Bright in daytime' },
      { word: 'ART', row: 2, col: 1, dir: 'H', clue: 'Creative work' },
    ],
  },
];

function buildGrid(puzzle) {
  const n = puzzle.size;
  const grid = Array.from({ length: n }, () => Array(n).fill(null));
  const clues = [];
  puzzle.words.forEach((w, idx) => {
    clues.push({ ...w, num: idx + 1 });
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === 'H' ? w.row : w.row + i;
      const c = w.dir === 'H' ? w.col + i : w.col;
      if (r < n && c < n) grid[r][c] = { letter: w.word[i], num: i === 0 ? idx + 1 : null };
    }
  });
  return { grid, clues, solution: grid.map(row => row.map(c => c?.letter || '')) };
}

export function initGame(root, ctx) {
  let puzzleIdx = 0;
  let { grid, clues } = buildGrid(PUZZLES[0]);
  let entries = grid.map(row => row.map(c => c ? '' : '#'));
  let selected = null, score = 0, solved = 0;

  function loadPuzzle(idx) {
    puzzleIdx = idx;
    const built = buildGrid(PUZZLES[idx]);
    grid = built.grid;
    clues = built.clues;
    entries = grid.map(row => row.map(c => c ? '' : '#'));
    selected = null;
  }

  function checkWin() {
    for (let r = 0; r < grid.length; r++)
      for (let c = 0; c < grid[r].length; c++)
        if (grid[r][c] && entries[r][c].toUpperCase() !== grid[r][c].letter) return false;
    return true;
  }

  function render(msg = 'Tap a cell, then pick a letter') {
    const n = grid.length;
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Solved: <span id="sv">${solved}</span> • Score: <span id="sc">${score}</span></p>
        <p class="cw-hint">${msg}</p>
        <div class="cw-grid" id="grid" style="grid-template-columns:repeat(${n},1fr)"></div>
        <div class="cw-clues">
          ${clues.map(c => `<p><strong>${c.num}.</strong> ${c.clue} (${c.dir === 'H' ? 'Across' : 'Down'})</p>`).join('')}
        </div>
        <div class="cw-letters" id="letters">
          ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l =>
            `<button class="cw-key" data-l="${l}">${l}</button>`).join('')}
        </div>
        <button class="game-btn" id="check" style="margin-top:10px">Check Answer</button>
      </div>`;

    const g = root.querySelector('#grid');
    entries.forEach((row, r) => {
      row.forEach((cell, c) => {
        const btn = document.createElement('button');
        if (cell === '#') {
          btn.className = 'cw-cell block';
          btn.disabled = true;
        } else {
          btn.className = 'cw-cell' + (selected?.r === r && selected?.c === c ? ' sel' : '');
          btn.textContent = (grid[r][c]?.num ? grid[r][c].num + '\n' : '') + (cell || '');
          btn.onclick = () => { selected = { r, c }; render(); };
        }
        g.appendChild(btn);
      });
    });

    root.querySelectorAll('.cw-key').forEach(k => {
      k.onclick = () => {
        if (!selected) return;
        entries[selected.r][selected.c] = k.dataset.l;
        render();
      };
    });

    root.querySelector('#check').onclick = () => {
      if (checkWin()) {
        solved++;
        score += 100;
        ctx.reportScore(score);
        loadPuzzle((puzzleIdx + 1) % PUZZLES.length);
        render('🎉 Correct! New crossword!');
      } else render('Not quite — keep trying!');
    };
  }

  render();
}
