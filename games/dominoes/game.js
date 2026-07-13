function makeDeck() {
  const deck = [];
  for (let a = 0; a <= 6; a++)
    for (let b = a; b <= 6; b++)
      deck.push([a, b]);
  return deck;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dominoStr(d) { return `${d[0]}|${d[1]}`; }

function canPlay(chain, domino) {
  if (!chain.length) return true;
  const left = chain[0][0], right = chain[chain.length - 1][1];
  return domino[0] === right || domino[1] === right || domino[0] === left || domino[1] === left;
}

function playDomino(chain, domino) {
  if (!chain.length) return { chain: [domino], used: domino };
  const right = chain[chain.length - 1][1];
  const left = chain[0][0];
  if (domino[0] === right) return { chain: [...chain, domino], used: domino };
  if (domino[1] === right) return { chain: [...chain, [domino[1], domino[0]]], used: domino };
  if (domino[1] === left) return { chain: [[domino[1], domino[0]], ...chain], used: domino };
  if (domino[0] === left) return { chain: [domino, ...chain], used: domino };
  return null;
}

export function initGame(root, ctx) {
  let hand = shuffle(makeDeck()).slice(0, 7);
  let chain = [shuffle(makeDeck())[0]];
  let pool = shuffle(makeDeck()).filter(d => dominoStr(d) !== dominoStr(chain[0])).slice(0, 12);
  let score = 0, msg = 'Match the end of the chain!';

  function aiTurn() {
    const right = chain[chain.length - 1][1];
    const playable = pool.filter(d => d[0] === right || d[1] === right);
    if (playable.length) {
      const d = playable[Math.floor(Math.random() * playable.length)];
      const result = playDomino(chain, d);
      if (result) {
        chain = result.chain;
        pool = pool.filter(p => dominoStr(p) !== dominoStr(d));
        msg = `Computer played ${dominoStr(d)}`;
      }
    } else {
      const draw = shuffle(makeDeck()).find(d => d[0] === right || d[1] === right);
      if (draw) {
        pool.push(draw);
        msg = 'Computer drew a domino…';
      } else msg = 'Computer passed.';
    }
  }

  function render() {
    const end = chain.length ? chain[chain.length - 1][1] : '?';
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Chain: <span id="ch">${chain.length}</span> • Score: <span id="sc">${score}</span></p>
        <p class="dm-hint">Match this end: <strong>${end}</strong></p>
        <div class="dm-chain">${chain.map(d => `<span class="dm-dom">${d[0]}|${d[1]}</span>`).join('')}</div>
        <p class="dm-msg">${msg}</p>
        <div class="dm-hand" id="hand"></div>
      </div>`;
    const handEl = root.querySelector('#hand');
    hand.forEach((d, i) => {
      const btn = document.createElement('button');
      btn.className = 'dm-dom hand' + (canPlay(chain, d) ? '' : ' disabled');
      btn.textContent = dominoStr(d);
      btn.onclick = () => {
        if (!canPlay(chain, d)) return;
        const result = playDomino(chain, d);
        if (!result) return;
        chain = result.chain;
        hand.splice(i, 1);
        score += 10;
        ctx.reportScore(score);
        msg = 'Nice match!';
        if (hand.length === 0) {
          score += 100;
          ctx.reportScore(score);
          msg = '🎉 You emptied your hand! New game!';
          hand = shuffle(makeDeck()).slice(0, 7);
          chain = [shuffle(makeDeck())[0]];
          pool = shuffle(makeDeck()).slice(0, 12);
        } else aiTurn();
        render();
      };
      handEl.appendChild(btn);
    });
  }

  render();
}
