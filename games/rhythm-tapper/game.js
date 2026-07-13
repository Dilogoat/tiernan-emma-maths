const PADS = [
  { id: 0, label: 'Red', cls: 'rt-red', freq: 330 },
  { id: 1, label: 'Blue', cls: 'rt-blue', freq: 440 },
  { id: 2, label: 'Green', cls: 'rt-green', freq: 550 },
  { id: 3, label: 'Yellow', cls: 'rt-yellow', freq: 660 }
];

export function initGame(root, ctx) {
  let seq = [], player = [], score = 0, lock = false, audioCtx = null;

  function getAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  function beep(freq) {
    const ac = getAudio();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.25, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.25);
  }

  function render(msg = 'Press Start to begin!') {
    root.innerHTML = `
      <div class="game-panel rt-panel">
        <p class="game-score-line">Level: <span id="lv">${seq.length}</span> • Score: <span id="sc">${score}</span></p>
        <p class="rt-msg" id="msg">${msg}</p>
        <div class="rt-pads" id="pads"></div>
        <button class="game-btn" id="start">Start / Next</button>
      </div>`;

    const pads = root.querySelector('#pads');
    PADS.forEach(p => {
      const b = document.createElement('button');
      b.className = `rt-pad ${p.cls}`;
      b.textContent = p.label;
      b.onclick = () => onPress(p.id);
      pads.appendChild(b);
    });

    root.querySelector('#start').onclick = () => {
      seq.push(Math.floor(Math.random() * 4));
      player = [];
      playSeq();
    };
  }

  async function flash(i) {
    const btns = root.querySelectorAll('.rt-pad');
    btns[i].classList.add('lit');
    beep(PADS[i].freq);
    await new Promise(r => setTimeout(r, 350));
    btns[i].classList.remove('lit');
    await new Promise(r => setTimeout(r, 120));
  }

  async function playSeq() {
    lock = true;
    root.querySelector('#msg').textContent = 'Listen to the rhythm…';
    root.querySelector('#lv').textContent = seq.length;
    for (const i of seq) await flash(i);
    lock = false;
    root.querySelector('#msg').textContent = 'Copy the pattern!';
  }

  function onPress(i) {
    if (lock) return;
    flash(i);
    player.push(i);
    if (player[player.length - 1] !== seq[player.length - 1]) {
      root.querySelector('#msg').textContent = 'Wrong beat! Try again.';
      ctx.reportScore(score);
      seq = [];
      player = [];
      root.querySelector('#lv').textContent = '0';
      return;
    }
    if (player.length === seq.length) {
      score += seq.length * 10;
      ctx.reportScore(score);
      root.querySelector('#sc').textContent = score;
      root.querySelector('#msg').textContent = '✅ Perfect! Press Start for next level.';
      player = [];
    }
  }

  render();
}
