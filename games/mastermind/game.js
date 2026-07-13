const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316'];
const PEGS = 4;
const MAX_GUESSES = 8;

function secret() {
  return Array.from({ length: PEGS }, () => Math.floor(Math.random() * COLORS.length));
}

function scoreGuess(secret, guess) {
  let black = 0, white = 0;
  const sUsed = Array(PEGS).fill(false), gUsed = Array(PEGS).fill(false);
  for (let i = 0; i < PEGS; i++) {
    if (guess[i] === secret[i]) { black++; sUsed[i] = gUsed[i] = true; }
  }
  for (let i = 0; i < PEGS; i++) {
    if (gUsed[i]) continue;
    for (let j = 0; j < PEGS; j++) {
      if (!sUsed[j] && guess[j] === secret[i]) { white++; sUsed[j] = true; break; }
    }
  }
  return { black, white };
}

export function initGame(root, ctx) {
  let code = secret(), guesses = [], current = Array(PEGS).fill(null), sel = 0, score = 0, over = false;

  function render(msg = 'Pick colours for each peg, then submit!') {
    root.innerHTML = `
      <div class="game-panel mm-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="mm-msg" id="msg">${msg}</p>
        <div class="mm-history" id="hist"></div>
        <div class="mm-current" id="cur"></div>
        <div class="mm-palette" id="pal"></div>
        <div class="mm-actions">
          <button class="game-btn" id="sub" ${current.some(x => x === null) ? 'disabled' : ''}>Submit Guess</button>
          <button class="game-btn secondary" id="new">New Game</button>
        </div>
      </div>`;

    const hist = root.querySelector('#hist');
    guesses.forEach(({ guess, black, white }) => {
      const row = document.createElement('div');
      row.className = 'mm-row';
      guess.forEach(ci => {
        const p = document.createElement('span');
        p.className = 'mm-peg';
        p.style.background = COLORS[ci];
        row.appendChild(p);
      });
      const fb = document.createElement('span');
      fb.className = 'mm-feedback';
      fb.textContent = '●'.repeat(black) + '○'.repeat(white);
      row.appendChild(fb);
      hist.appendChild(row);
    });

    const cur = root.querySelector('#cur');
    current.forEach((ci, i) => {
      const p = document.createElement('button');
      p.className = 'mm-peg slot' + (sel === i ? ' active' : '');
      if (ci !== null) p.style.background = COLORS[ci];
      p.onclick = () => { sel = i; render(msg); };
      cur.appendChild(p);
    });

    const pal = root.querySelector('#pal');
    COLORS.forEach((col, i) => {
      const b = document.createElement('button');
      b.className = 'mm-peg';
      b.style.background = col;
      b.onclick = () => {
        if (over) return;
        current[sel] = i;
        if (sel < PEGS - 1) sel++;
        render(msg);
      };
      pal.appendChild(b);
    });

    root.querySelector('#sub').onclick = submit;
    root.querySelector('#new').onclick = reset;
  }

  function submit() {
    if (over || current.some(x => x === null)) return;
    const { black, white } = scoreGuess(code, current);
    guesses.push({ guess: [...current], black, white });
    if (black === PEGS) {
      score += (MAX_GUESSES - guesses.length + 1) * 10;
      ctx.reportScore(score);
      over = true;
      render('🎉 You cracked the code!');
      return;
    }
    if (guesses.length >= MAX_GUESSES) {
      over = true;
      render('Out of guesses! Try a new game.');
      return;
    }
    current = Array(PEGS).fill(null);
    sel = 0;
    render(`Guess ${guesses.length + 1} of ${MAX_GUESSES}`);
  }

  function reset() {
    code = secret();
    guesses = [];
    current = Array(PEGS).fill(null);
    sel = 0;
    over = false;
    render();
  }

  render();
}
