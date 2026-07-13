const NOTES = [
  { n: 'C', f: 261.63 }, { n: 'D', f: 293.66 }, { n: 'E', f: 329.63 },
  { n: 'F', f: 349.23 }, { n: 'G', f: 392.00 }, { n: 'A', f: 440.00 },
  { n: 'B', f: 493.88 }, { n: 'C2', f: 523.25 }
];

export function initGame(root, ctx) {
  let audioCtx = null, notesPlayed = 0;

  function getAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  function playNote(freq) {
    const ac = getAudio();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.3, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.6);
    notesPlayed++;
    ctx.reportScore(notesPlayed);
    const sc = root.querySelector('#sc');
    if (sc) sc.textContent = notesPlayed;
  }

  function render() {
    root.innerHTML = `
      <div class="game-panel piano-panel">
        <p class="game-score-line">Notes played: <span id="sc">${notesPlayed}</span></p>
        <p class="piano-hint">Tap the keys to play!</p>
        <div class="piano-keys" id="keys"></div>
      </div>`;

    const keys = root.querySelector('#keys');
    NOTES.forEach(({ n, f }, i) => {
      const b = document.createElement('button');
      b.className = 'piano-key';
      b.innerHTML = `<span class="pk-label">${n.replace('2', '')}</span><span class="pk-emoji">🎵</span>`;
      b.onmousedown = b.ontouchstart = e => {
        e.preventDefault();
        b.classList.add('pressed');
        playNote(f);
      };
      b.onmouseup = b.onmouseleave = b.ontouchend = () => b.classList.remove('pressed');
      keys.appendChild(b);
    });
  }

  render();
}
