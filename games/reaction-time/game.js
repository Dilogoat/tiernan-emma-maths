export function initGame(root, ctx) {
  let score = 0, round = 0, state = 'idle', startTime = 0, timeout;

  function render(msg = '') {
    const labels = { idle: 'Tap Start to begin', wait: 'Wait for green…', ready: 'CLICK!', early: 'Too soon!', done: msg };
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span> • Round ${round}/5</p>
      <button class="react-pad ${state}" id="pad">${labels[state] || 'Start'}</button>
      <p class="math-hint" id="hint">${state === 'done' ? msg : 'React as fast as you can!'}</p>
      ${state === 'idle' || state === 'done' ? '<div style="text-align:center;margin-top:12px"><button class="game-btn" id="go">Start</button></div>' : ''}
    </div>`;
    const pad = root.querySelector('#pad');
    if (pad) pad.onclick = onPad;
    const go = root.querySelector('#go');
    if (go) go.onclick = startRound;
  }

  function startRound() {
    if (round >= 5) { round = 0; score = 0; }
    state = 'wait';
    render();
    clearTimeout(timeout);
    timeout = setTimeout(() => { state = 'ready'; startTime = performance.now(); render(); }, 1200 + Math.random() * 2500);
  }

  function onPad() {
    if (state === 'wait') {
      clearTimeout(timeout);
      state = 'early';
      render();
      setTimeout(() => { state = 'idle'; render(); }, 1200);
      return;
    }
    if (state !== 'ready') return;
    const ms = Math.round(performance.now() - startTime);
    const pts = Math.max(5, 100 - Math.floor(ms / 10));
    score += pts;
    round++;
    ctx.reportScore(score);
    state = 'done';
    render(`${ms} ms — +${pts} pts!`);
    if (round >= 5) setTimeout(() => { state = 'idle'; render('Great run! Tap Start again.'); }, 1500);
    else setTimeout(startRound, 1500);
  }

  render();
}
