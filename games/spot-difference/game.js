const SCENES = [
  {
    title: 'Beach Day',
    left: ['☀️', '🏖️', '🌊', '🦀', '🌴', '🐚'],
    right: ['☀️', '🏖️', '🌊', '🦀', '🌴', '🐙'],
    diffIdx: 5
  },
  {
    title: 'Farm',
    left: ['🐄', '🐷', '🐔', '🌾', '🚜', '🌻'],
    right: ['🐄', '🐷', '🐔', '🌾', '🚜', '🌺'],
    diffIdx: 5
  },
  {
    title: 'Space',
    left: ['🚀', '🌙', '⭐', '🪐', '👨‍🚀', '🛸'],
    right: ['🚀', '🌙', '⭐', '🪐', '👨‍🚀', '🌟'],
    diffIdx: 5
  }
];

export function initGame(root, ctx) {
  let round = 0, score = 0, solved = false;

  function getScene() { return SCENES[round % SCENES.length]; }

  function render(msg = 'Find the different emoji!') {
    solved = false;
    const s = getScene();
    root.innerHTML = `
      <div class="game-panel sd-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="sd-msg" id="msg">${msg}</p>
        <p class="sd-title">${s.title}</p>
        <div class="sd-scenes">
          <div class="sd-scene">
            <p class="sd-label">Scene A</p>
            <div class="sd-emojis" id="left"></div>
          </div>
          <div class="sd-scene">
            <p class="sd-label">Scene B</p>
            <div class="sd-emojis" id="right"></div>
          </div>
        </div>
        <button class="game-btn" id="next" style="display:none;margin-top:12px">Next Round</button>
      </div>`;

    const left = root.querySelector('#left');
    const right = root.querySelector('#right');
    s.left.forEach((e, i) => {
      const b = document.createElement('button');
      b.className = 'sd-emoji';
      b.textContent = e;
      b.onclick = () => tap('left', i);
      left.appendChild(b);
    });
    s.right.forEach((e, i) => {
      const b = document.createElement('button');
      b.className = 'sd-emoji';
      b.textContent = e;
      b.onclick = () => tap('right', i);
      right.appendChild(b);
    });

    root.querySelector('#next').onclick = () => { round++; render(); };
  }

  function tap(side, idx) {
    if (solved) return;
    const s = getScene();
    const isDiff = side === 'right' && idx === s.diffIdx;
    if (isDiff) {
      solved = true;
      score += 30;
      ctx.reportScore(score);
      root.querySelector('#msg').textContent = '🎉 You found it!';
      root.querySelector('#sc').textContent = score;
      root.querySelectorAll('.sd-emoji')[idx + 6]?.classList.add('correct');
      root.querySelector('#next').style.display = 'inline-block';
    } else {
      root.querySelector('#msg').textContent = 'Not that one — keep looking!';
    }
  }

  render();
}
