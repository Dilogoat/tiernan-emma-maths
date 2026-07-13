const DECKS = {
  who: ['A brave lion', 'A silly robot', 'A magic unicorn', 'A tiny dragon', 'A curious cat', 'A space penguin'],
  where: ['in a candy castle', 'on the moon', 'under the sea', 'in a treehouse', 'at school', 'in a jungle'],
  what: ['found a treasure map', 'learned to fly', 'baked a giant cake', 'solved a mystery', 'made a new friend', 'won a race'],
  ending: ['and everyone cheered!', 'and they lived happily ever after.', 'and it was the best day ever!', 'and they danced all night.', 'and shared ice cream.', 'and wrote it in a diary.'],
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export function initGame(root, ctx) {
  let score = 0, stories = 0;
  let picks = { who: null, where: null, what: null, ending: null };
  let step = 'who';
  const order = ['who', 'where', 'what', 'ending'];
  const labels = { who: 'Who?', where: 'Where?', what: 'What happened?', ending: 'How did it end?' };

  function optionsFor(key) {
    return shuffle(DECKS[key].slice(0, 4));
  }

  function render() {
    const sentence = order.filter(k => picks[k]).map(k => picks[k]).join(' ');
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Stories: <span id="st">${stories}</span> • Score: <span id="sc">${score}</span></p>
        <p class="sb-hint">${step === 'done' ? '📖 Your story is complete!' : labels[step]}</p>
        <div class="sb-story" id="story">${sentence || 'Pick cards to build your story…'}</div>
        <div class="sb-cards" id="cards"></div>
        ${step === 'done' ? '<button class="game-btn" id="new">Build Another Story</button>' : ''}
      </div>`;

    if (step !== 'done') {
      const cards = root.querySelector('#cards');
      optionsFor(step).forEach(text => {
        const btn = document.createElement('button');
        btn.className = 'sb-card';
        btn.textContent = text;
        btn.onclick = () => {
          picks[step] = text;
          const idx = order.indexOf(step);
          if (idx < order.length - 1) step = order[idx + 1];
          else {
            step = 'done';
            stories++;
            score += 25;
            ctx.reportScore(score);
          }
          render();
        };
        cards.appendChild(btn);
      });
    } else {
      root.querySelector('#new').onclick = () => {
        picks = { who: null, where: null, what: null, ending: null };
        step = 'who';
        render();
      };
    }
  }

  render();
}
