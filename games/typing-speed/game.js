const WORDS = ['cat', 'dog', 'sun', 'run', 'fun', 'hat', 'map', 'cup', 'box', 'fox',
  'star', 'moon', 'tree', 'fish', 'bird', 'book', 'play', 'jump', 'fast', 'cool',
  'happy', 'apple', 'water', 'green', 'house', 'smile', 'cloud', 'dream', 'magic', 'robot'];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function initGame(root, ctx) {
  let score = 0, word = pick(WORDS), timeLeft = 8, timer = null, playing = true;

  function nextWord() {
    word = pick(WORDS);
    timeLeft = Math.max(5, 10 - Math.floor(score / 30));
    render();
    startTimer();
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      timeLeft--;
      const el = root.querySelector('#timer');
      if (el) el.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        playing = false;
        root.querySelector('#msg').textContent = `Time up! The word was "${word}"`;
        root.querySelector('#input').disabled = true;
        root.querySelector('#again').style.display = 'block';
      }
    }, 1000);
  }

  function render() {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span> • Time: <span id="timer">${timeLeft}</span>s</p>
        <p class="ts-word" id="target">${word}</p>
        <p class="ts-hint">Type the word and press Enter</p>
        <div class="math-input-row">
          <input type="text" id="input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here…">
        </div>
        <p class="ts-msg" id="msg"></p>
        <button class="game-btn" id="again" style="display:none;margin-top:12px">Try Again</button>
      </div>`;
    const input = root.querySelector('#input');
    input.focus();
    input.onkeydown = e => {
      if (e.key === 'Enter') check(input.value.trim().toLowerCase());
    };
    root.querySelector('#again').onclick = () => {
      playing = true;
      score = 0;
      nextWord();
    };
  }

  function check(val) {
    if (!playing) return;
    if (val === word) {
      clearInterval(timer);
      score += 10 + timeLeft;
      ctx.reportScore(score);
      nextWord();
    } else {
      root.querySelector('#msg').textContent = 'Not quite — keep trying!';
      root.querySelector('#input').classList.add('wrong');
      setTimeout(() => root.querySelector('#input')?.classList.remove('wrong'), 400);
    }
  }

  render();
  startTimer();
}
