const PUZZLES = [
  {
    name: 'Star',
    emoji: '⭐',
    dots: [
      [50, 10], [62, 38], [92, 38], [68, 56], [78, 86],
      [50, 68], [22, 86], [32, 56], [8, 38], [38, 38]
    ]
  },
  {
    name: 'House',
    emoji: '🏠',
    dots: [
      [50, 8], [85, 40], [85, 85], [15, 85], [15, 40]
    ]
  }
];

export function initGame(root, ctx) {
  let puzzleIdx = 0, next = 1, score = 0, lines = [], done = false;

  function getPuzzle() { return PUZZLES[puzzleIdx % PUZZLES.length]; }

  function render(msg = 'Tap number 1 to start!') {
    const p = getPuzzle();
    done = false;
    root.innerHTML = `
      <div class="game-panel dtd-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="dtd-msg" id="msg">${msg}</p>
        <div class="dtd-wrap">
          <svg class="dtd-svg" viewBox="0 0 100 100" id="svg">
            ${lines.map(([a, b]) => {
              const d1 = p.dots[a], d2 = p.dots[b];
              return `<line x1="${d1[0]}" y1="${d1[1]}" x2="${d2[0]}" y2="${d2[1]}" class="dtd-line"/>`;
            }).join('')}
          </svg>
          <div class="dtd-dots" id="dots"></div>
          <div class="dtd-reveal" id="reveal"></div>
        </div>
        <button class="game-btn" id="next" style="display:none;margin-top:12px">Next Picture</button>
      </div>`;

    const dotsEl = root.querySelector('#dots');
    p.dots.forEach(([x, y], i) => {
      const n = i + 1;
      const hit = n < next;
      const b = document.createElement('button');
      b.className = 'dtd-dot' + (hit ? ' done' : '');
      b.style.left = x + '%';
      b.style.top = y + '%';
      b.textContent = hit ? '✓' : n;
      b.onclick = () => tap(n);
      dotsEl.appendChild(b);
    });

    root.querySelector('#next').onclick = () => {
      puzzleIdx++;
      next = 1;
      lines = [];
      render('Tap number 1!');
    };
  }

  function tap(n) {
    if (done || n !== next) {
      root.querySelector('#msg').textContent = n > next ? `Tap ${next} first!` : 'Already done!';
      return;
    }
    if (next > 1) lines.push([next - 2, next - 1]);
    next++;
    const p = getPuzzle();
    if (next > p.dots.length) {
      done = true;
      score += 50;
      ctx.reportScore(score);
      root.querySelector('#msg').textContent = '🎉 Picture complete!';
      root.querySelector('#reveal').textContent = p.emoji;
      root.querySelector('#reveal').classList.add('show');
      root.querySelector('#next').style.display = 'inline-block';
      if (next - 1 <= p.dots.length) {
        const dots = root.querySelectorAll('.dtd-dot');
        const last = dots[next - 2];
        if (last) { last.classList.add('done'); last.textContent = '✓'; }
      }
      renderLines();
      root.querySelector('#sc').textContent = score;
      return;
    }
    root.querySelector('#msg').textContent = `Great! Now tap ${next}`;
    renderLines();
    updateDots();
  }

  function renderLines() {
    const p = getPuzzle();
    const svg = root.querySelector('#svg');
    if (!svg) return;
    svg.innerHTML = lines.map(([a, b]) => {
      const d1 = p.dots[a], d2 = p.dots[b];
      return `<line x1="${d1[0]}" y1="${d1[1]}" x2="${d2[0]}" y2="${d2[1]}" class="dtd-line"/>`;
    }).join('');
  }

  function updateDots() {
    root.querySelectorAll('.dtd-dot').forEach((b, i) => {
      const n = i + 1;
      if (n < next) { b.classList.add('done'); b.textContent = '✓'; }
    });
    const sc = root.querySelector('#sc');
    if (sc) sc.textContent = score;
  }

  render();
}
