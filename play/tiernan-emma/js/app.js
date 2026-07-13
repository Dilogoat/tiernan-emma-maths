import { loadProgress, saveProgress } from './api-client.js';
import { createDefaultState, applyCorrect, applyIncorrect, mergeLoadedState } from './game-state.js';
import { buildPool, buildWordsPool, pickQuestion, checkAnswer, debugPoolSize } from './question-engine.js';
import {
  xpForCorrect, checkNewSuperpowers, checkNewBadges,
  getSuperpowerInfo, getBadgeInfo
} from './progression.js';
import {
  celebrate, megaCelebrate, playCorrect, playIncorrect, playLevelUp,
  toggleMute, isMuted, sparkleElement
} from './effects.js';
import {
  PLAYERS, renderPlayerSelect, renderGameScreen, renderQuestion,
  renderAnswerResult, applyHint, updateHeaderStats, setOfflineBanner,
  showToast, showLevelUpModal
} from './ui.js';

let state = null;
let pool = null;
let currentQuestion = null;
let currentPlayer = null;
let poolSize = 0;
let online = true;
let previousLevel = 1;

const app = document.getElementById('app');

function mascotFor(player) {
  return player.id === 'tiernan' ? '🦖' : '🦄';
}

async function boot() {
  initFloatingBg();

  const params = new URLSearchParams(window.location.search);
  const autoPlayer = params.get('player');
  const autoCategory = params.get('category');

  window.__debugPoolSize = () => {
    if (!currentPlayer) return console.log('Select a player first');
    const player = PLAYERS[currentPlayer];
    const words = state?.currentCategory === 'wordsQuiz';
    console.log(debugPoolSize(player.age, words));
  };

  const qPlayer = (autoPlayer && PLAYERS[autoPlayer]) ? autoPlayer : 'emma';
  await selectPlayer(qPlayer);
  if (autoCategory) selectCategory(autoCategory);
}

function initFloatingBg() {
  const bg = document.querySelector('.floating-bg');
  if (!bg) return;
  const emojis = ['⭐', '🎈', '🌸', '🍎', '✨', '🎯', '🔢'];
  bg.innerHTML = Array.from({ length: 18 }, (_, i) =>
    `<span style="left:${(i * 17) % 100}%; animation-delay:${i * 0.7}s">${emojis[i % emojis.length]}</span>`
  ).join('');
}

async function selectPlayer(playerId) {
  currentPlayer = playerId;
  const player = PLAYERS[playerId];
  const { data, online: isOnline } = await loadProgress(playerId);
  online = isOnline;
  setOfflineBanner(online);

  const category = state?.currentCategory || 'ageQuest';
  state = mergeLoadedState(createDefaultState(playerId), data);
  state.currentCategory = category;
  if (!state.questionNum) state.questionNum = 0;
  previousLevel = state.level;

  refreshPool();
  mountGame();
  if (!currentQuestion) nextQuestion();
  else renderQuestion(state, currentQuestion, handleAnswer);
}

function refreshPool() {
  const player = PLAYERS[currentPlayer];
  pool = state.currentCategory === 'wordsQuiz' ? buildWordsPool() : buildPool(player.age);
  poolSize = pool.length;
}

function mountGame() {
  const player = PLAYERS[currentPlayer];
  renderGameScreen(app, player, state, poolSize, {
    onCategory: selectCategory,
    onSwitch: switchPlayer,
    onMute: () => {
      const muted = toggleMute();
      document.getElementById('muteBtn').textContent = muted ? '🔇' : '🔊';
    },
    onNext: nextQuestion,
    onHint: () => currentQuestion && applyHint(currentQuestion)
  });
}

function selectCategory(cat) {
  state.currentCategory = cat;
  state.questionNum = 0;
  refreshPool();
  mountGame();
  nextQuestion();
}

function switchPlayer() {
  const order = ['emma', 'tiernan'];
  const idx = order.indexOf(currentPlayer);
  selectPlayer(order[(idx + 1) % order.length]);
}

function nextQuestion() {
  if (!state || !pool) return;
  state.questionNum += 1;
  state.answered = false;
  currentQuestion = pickQuestion(pool, state.seenQuestionIds, state.currentCategory);
  renderQuestion(state, currentQuestion, handleAnswer);
}

function handleAnswer(selected, btn) {
  if (state.answered || !currentQuestion) return;
  state.answered = true;

  const result = checkAnswer(currentQuestion, selected);
  const player = PLAYERS[currentPlayer];
  let xpGain = 0;

  if (result.correct) {
    xpGain = xpForCorrect(state.streak + 1, state.unlockedSuperpowers);
    applyCorrect(state, xpGain, currentQuestion.id, currentQuestion.category);

    playCorrect();
    if (state.unlockedSuperpowers.includes('sparkle')) sparkleElement(btn);
    if (state.unlockedSuperpowers.includes('confetti')) celebrate(state.streak, true);
    if (state.unlockedSuperpowers.includes('wizard') && state.streak >= 8) megaCelebrate();

    const newPowers = checkNewSuperpowers(state.level, state.unlockedSuperpowers);
    newPowers.forEach(id => {
      state.unlockedSuperpowers.push(id);
      const info = getSuperpowerInfo(id);
      showToast('Superpower Unlocked!', info ? `${info.name} — ${info.desc}` : id);
    });

    const newBadges = checkNewBadges(state);
    newBadges.forEach(id => {
      state.badges.push(id);
      const info = getBadgeInfo(id);
      showToast('Badge Earned!', info ? `${info.name} — ${info.desc}` : id);
    });

    if (state.level > previousLevel) {
      playLevelUp();
      showLevelUpModal(state.level, mountGame);
      previousLevel = state.level;
    }
  } else {
    applyIncorrect(state);
    playIncorrect();
  }

  renderAnswerResult(selected, btn, currentQuestion, state);
  updateHeaderStats(state, poolSize);
  if (online) saveProgress(currentPlayer, state);

  const bubble = document.getElementById('mascotBubble');
  if (bubble) {
    bubble.textContent = result.correct
      ? `${mascotFor(player)} Amazing! +${xpGain} XP`
      : `${mascotFor(player)} Nearly! The answer was ${currentQuestion.answer}`;
  }
}

document.addEventListener('DOMContentLoaded', boot);
