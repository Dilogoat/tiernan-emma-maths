const SIZE = 8;
const WORDS = ['CAT', 'DOG', 'SUN', 'BEE'];

function buildGrid() {
  const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
  const placed = [];

  for (const word of WORDS) {
    let ok = false;
    for (let attempt = 0; attempt < 50 && !ok; attempt++) {
      const horiz = Math.random() > 0.5;
      const r = Math.floor(Math.random() * (horiz ? SIZE : SIZE - word.length));
      const c = Math.floor(Math.random() * (horiz ? SIZE - word.length : SIZE));
      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const rr = horiz ? r : r + i, cc = horiz ? c + i : c;
        if (grid[rr][cc] && grid[rr][cc] !== word[i]) { fits = false; break; }
      }
      if (fits) {
        const cells = [];
        for (let i = 0; i < word.length; i++) {
          const rr = horiz ? r : r + i, cc = horiz ? c + i : c;
          grid[rr][cc] = word[i];
          cells.push([rr, cc]);
        }
        placed.push({ word, cells });
        ok = true;
      }
    }
  }

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (!grid[r][c]) grid[r][c] = letters[Math.floor(Math.random() * 26)];

  return { grid, placed };
}

export function initGame(root, ctx) {
  const { grid, placed } = buildGrid();
  let found = new Set(), selecting = null, score = 0;

  function render() {
    root.innerHTML = `
      <div class="game-panel ws-panel">
        <p class="game-score-line">Found: <span id="sc">${found.size}</span> / ${WORDS.length}</p>
        <ul class="ws-words" id="wl">${WORDS.map(w =>
          `<li class="${found.has(w) ? 'found' : ''}">${w}</li>`).join('')}</ul>
        <div class="ws-grid" id="grid"></div>
        <p class="ws-hint">Tap letters in order to find words</p>
      </div>`;

    const gridEl = root.querySelector('#grid');
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const b = document.createElement('button');
        b.className = 'ws-cell';
        b.dataset.r = r; b.dataset.c = c;
        b.textContent = grid[r][c];
        b.onclick = () => tap(r, c, b);
        gridEl.appendChild(b);
      }
    }
    highlightFound();
  }

  function tap(r, c, btn) {
    if (!selecting) {
      selecting = { word: '', cells: [[r, c]] };
      btn.classList.add('sel');
      selecting.word = grid[r][c];
      return;
    }
    const last = selecting.cells[selecting.cells.length - 1];
    if (last[0] === r && last[1] === c) return;
    const dr = r - last[0], dc = c - last[1];
    if (Math.abs(dr) > 1 || Math.abs(dc) > 1 || (dr !== 0 && dc !== 0)) {
      clearSel(); selecting = { word: grid[r][c], cells: [[r, c]] };
      btn.classList.add('sel'); return;
    }
    selecting.cells.push([r, c]);
    selecting.word += grid[r][c];
    btn.classList.add('sel');

    const match = placed.find(p => p.word === selecting.word && !found.has(p.word));
    if (match) {
      found.add(match.word);
      score += 25;
      ctx.reportScore(score);
      clearSel();
      selecting = null;
      if (found.size === WORDS.length) {
        root.querySelector('.ws-hint').textContent = '🎉 All words found!';
      }
      updateUI();
    } else if (selecting.word.length >= 4) {
      clearSel(); selecting = null;
    }
  }

  function clearSel() {
    root.querySelectorAll('.ws-cell.sel').forEach(b => b.classList.remove('sel'));
  }

  function highlightFound() {
    placed.forEach(p => {
      if (!found.has(p.word)) return;
      p.cells.forEach(([r, c]) => {
        const idx = r * SIZE + c;
        root.querySelectorAll('.ws-cell')[idx]?.classList.add('found-cell');
      });
    });
  }

  function updateUI() {
    root.querySelector('#sc').textContent = found.size;
    root.querySelectorAll('#wl li').forEach(li => {
      li.classList.toggle('found', found.has(li.textContent));
    });
    highlightFound();
  }

  render();
}
