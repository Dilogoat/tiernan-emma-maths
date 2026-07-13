import { PROFILES, getActiveProfile, setActiveProfile, loadScore, saveScore } from './score-client.js';

export async function mountShell({ gameId, title, initGame }) {
  document.body.classList.add('game-shell-body');

  const bar = document.createElement('header');
  bar.className = 'game-shell-bar';
  bar.innerHTML = `
    <a class="shell-back" href="/">← All Games</a>
    <h1 class="shell-title">${title}</h1>
    <div class="shell-profiles" role="group" aria-label="Score profile">
      ${Object.values(PROFILES).map(p => `
        <button type="button" class="shell-profile" data-profile="${p.id}">
          ${p.emoji} ${p.label}
        </button>
      `).join('')}
    </div>
    <div class="shell-score">Best: <span id="shell-best">0</span></div>
  `;
  document.body.prepend(bar);

  const root = document.getElementById('game-root') || document.createElement('main');
  root.id = 'game-root';
  root.className = 'game-shell-root';
  if (!root.parentElement) document.body.appendChild(root);

  let profile = getActiveProfile();
  let scoreData = await loadScore(profile, gameId);

  function updateProfileUI() {
    bar.querySelectorAll('.shell-profile').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.profile === profile);
    });
    document.getElementById('shell-best').textContent = scoreData.bestScore || 0;
  }

  bar.querySelectorAll('.shell-profile').forEach(btn => {
    btn.onclick = async () => {
      profile = btn.dataset.profile;
      setActiveProfile(profile);
      scoreData = await loadScore(profile, gameId);
      updateProfileUI();
      window.dispatchEvent(new CustomEvent('profilechange', { detail: profile }));
    };
  });

  updateProfileUI();

  const ctx = {
    get profile() { return profile; },
    get bestScore() { return scoreData.bestScore || 0; },
    async reportScore(score, meta = {}) {
      scoreData = await saveScore(profile, gameId, {
        score,
        bestScore: Math.max(scoreData.bestScore || 0, score),
        meta
      });
      updateProfileUI();
    }
  };

  initGame(root, ctx);
}
