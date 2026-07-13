import { xpProgress } from './progression.js';
import { isMuted } from './effects.js';

export const PLAYERS = {
  tiernan: {
    id: 'tiernan',
    name: 'Tiernan',
    avatar: '🦖',
    age: 'younger',
    avatarClass: 'tiernan-avatar',
    categories: ['ageQuest', 'counting', 'addition', 'subtraction', 'numberPath', 'shapes']
  },
  emma: {
    id: 'emma',
    name: 'Emma',
    avatar: '🦄',
    age: 'older',
    avatarClass: 'emma-avatar',
    categories: ['ageQuest', 'wordsQuiz', 'addition', 'subtraction', 'multiplication', 'fractions', 'numberPath', 'wordProblems']
  }
};

export const CATEGORY_LABELS = {
  ageQuest: '🎯 Age Quest',
  counting: '🔢 Counting',
  addition: '➕ Addition',
  subtraction: '➖ Subtraction',
  multiplication: '✖️ Times Tables',
  fractions: '🍕 Fractions',
  numberPath: '🛤️ Number Path',
  shapes: '🔷 Shapes',
  wordProblems: '📖 Word Problems',
  wordsQuiz: '📚 Words Quiz'
};

const CORRECT_MSGS = ['Amazing! 🌟', 'Fantastic! 🎉', 'You got it! ⭐', 'Brilliant! 🏆', 'Super star! 💫', 'Wow! 🚀', 'Perfect! 🎯'];
const INCORRECT_MSGS = ['Not quite!', 'Try the next one!', 'Keep going!', 'You can do it!'];

export function randMsg(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function setOfflineBanner(online) {
  const el = document.getElementById('offline-banner');
  if (el) el.classList.toggle('hidden', online);
}

export function showToast(title, message) {
  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  toast.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('visible'));
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

export function showLevelUpModal(level, onClose) {
  const modal = document.createElement('div');
  modal.className = 'level-up-modal';
  modal.innerHTML = `
    <div class="level-up-card">
      <div class="level-up-title">Level Up!</div>
      <div class="level-up-level">Level ${level}</div>
      <p>You unlocked new superpowers! Keep going!</p>
      <button class="next-btn visible" type="button">Awesome! 🚀</button>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelector('button').onclick = () => {
    modal.remove();
    onClose?.();
  };
}

export function renderPlayerSelect(container, onSelect) {
  container.innerHTML = `
    <div class="player-select">
      <h1>🎉 Maths Adventure! 🎉</h1>
      <p>Who's playing today?</p>
      <div class="player-buttons">
        <button class="player-btn tiernan" data-player="tiernan" type="button">🦖 Tiernan</button>
        <button class="player-btn emma" data-player="emma" type="button">🦄 Emma</button>
      </div>
      <p class="subtitle">Progress syncs across all devices on your home network</p>
    </div>`;
  container.querySelectorAll('[data-player]').forEach(btn => {
    btn.onclick = () => onSelect(btn.dataset.player);
  });
}

export function renderGameScreen(container, player, state, poolSize, handlers) {
  const xp = xpProgress(state.totalXP);
  const hasHint = state.unlockedSuperpowers.includes('hint');
  const hasWizard = state.unlockedSuperpowers.includes('wizard');

  container.innerHTML = `
    <div class="game-screen">
      <div class="header glass-card">
        <div class="player-info">
          <div class="avatar ${player.avatarClass}">${player.avatar}${hasWizard ? ' 👑' : ''}</div>
          <div>
            <div class="player-name">${player.name}</div>
            <div class="level-badge">Level ${xp.level}</div>
          </div>
        </div>
        <div class="header-stats">
          <div class="xp-wrap">
            <div class="xp-label">XP ${state.totalXP}</div>
            <div class="xp-bar"><div class="xp-fill" style="width:${xp.percent}%"></div></div>
          </div>
          <div class="score">⭐ <span id="scoreValue">${state.score}</span></div>
          <div class="progress-ring">${state.seenQuestionIds.length}/${poolSize}</div>
          <button class="icon-btn" id="muteBtn" type="button">${isMuted() ? '🔇' : '🔊'}</button>
          <button class="switch-player" id="switchBtn" type="button">Switch: ${player.name}</button>
        </div>
      </div>
      <div class="mascot-bubble" id="mascotBubble">${player.avatar} You've got this!</div>
      <div class="tabs-container"><div class="tabs" id="tabs"></div></div>
      <div class="quiz-container glass-card">
        <div class="question-counter" id="questionCounter">Question 1</div>
        <div class="question" id="question"></div>
        <div id="visualAid"></div>
        <div class="answers" id="answers"></div>
        <div class="feedback" id="feedback"></div>
        <div class="action-row">
          ${hasHint ? '<button class="hint-btn" id="hintBtn" type="button">💡 Hint</button>' : ''}
          <button class="next-btn" id="nextBtn" type="button">Next Question →</button>
        </div>
        <div class="streak hidden" id="streak">🔥 Streak: <span id="streakValue">0</span></div>
      </div>
    </div>`;

  const tabsEl = container.querySelector('#tabs');
  player.categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `tab${state.currentCategory === cat ? ' active' : ''}`;
    btn.type = 'button';
    btn.textContent = CATEGORY_LABELS[cat];
    btn.dataset.category = cat;
    btn.onclick = () => handlers.onCategory(cat);
    tabsEl.appendChild(btn);
  });

  container.querySelector('#switchBtn').onclick = handlers.onSwitch;
  container.querySelector('#muteBtn').onclick = handlers.onMute;
  container.querySelector('#nextBtn').onclick = handlers.onNext;
  if (hasHint) container.querySelector('#hintBtn').onclick = handlers.onHint;
}

export function renderQuestion(state, question, onAnswer) {
  document.getElementById('questionCounter').textContent =
    question.category === 'wordsQuiz' ? `Words Question ${state.questionNum}` : `Question ${state.questionNum}`;
  document.getElementById('question').textContent = question.question;
  const visual = question.visual || '';
  if (visual) {
    document.getElementById('visualAid').innerHTML = typeof visual === 'string' && !visual.startsWith('<')
      ? `<div class="visual-aid words-emoji">${visual}</div>`
      : visual;
  } else {
    document.getElementById('visualAid').innerHTML = '';
  }
  document.getElementById('feedback').textContent = '';
  document.getElementById('feedback').className = 'feedback';
  document.getElementById('nextBtn').classList.remove('visible');
  document.getElementById('streak').classList.toggle('hidden', state.streak < 3);

  const answersEl = document.getElementById('answers');
  answersEl.innerHTML = '';
  question.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.type = 'button';
    btn.textContent = opt;
    btn.onclick = () => onAnswer(opt, btn);
    answersEl.appendChild(btn);
  });
}

export function renderAnswerResult(selected, btn, question, state) {
  const correct = String(selected) === String(question.answer);
  document.querySelectorAll('.answer-btn').forEach(b => {
    b.disabled = true;
    if (String(b.textContent) === String(question.answer)) b.classList.add('correct');
  });
  btn.classList.add(correct ? 'correct' : 'incorrect');

  const feedback = document.getElementById('feedback');
  feedback.className = `feedback ${correct ? 'correct' : 'incorrect'}`;
  feedback.textContent = correct
    ? randMsg(CORRECT_MSGS)
    : `${randMsg(INCORRECT_MSGS)} The answer was ${question.answer}`;

  document.getElementById('scoreValue').textContent = state.score;
  document.getElementById('streakValue').textContent = state.streak;
  document.getElementById('streak').classList.toggle('hidden', state.streak < 3);
  document.getElementById('nextBtn').classList.add('visible');

  const mascot = document.getElementById('mascotBubble');
  if (mascot) mascot.textContent = correct ? '🌟 Brilliant work!' : '💪 Keep trying — you can do it!';
}

export function applyHint(question) {
  const buttons = [...document.querySelectorAll('.answer-btn')];
  const wrong = buttons.filter(b => String(b.textContent) !== String(question.answer) && !b.disabled);
  if (!wrong.length) return;
  const hide = wrong[Math.floor(Math.random() * wrong.length)];
  hide.disabled = true;
  hide.classList.add('hint-hidden');
  document.getElementById('hintBtn').disabled = true;
}

export function updateHeaderStats(state, poolSize) {
  const xp = xpProgress(state.totalXP);
  const fill = document.querySelector('.xp-fill');
  if (fill) fill.style.width = `${xp.percent}%`;
  const levelBadge = document.querySelector('.level-badge');
  if (levelBadge) levelBadge.textContent = `Level ${xp.level}`;
  const ring = document.querySelector('.progress-ring');
  if (ring) ring.textContent = `${state.seenQuestionIds.length}/${poolSize}`;
  const score = document.getElementById('scoreValue');
  if (score) score.textContent = state.score;
}
