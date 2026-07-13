import { levelFromXP } from './progression.js';

export function createDefaultState(playerId) {
  return {
    playerId,
    totalXP: 0,
    level: 1,
    score: 0,
    streak: 0,
    bestStreak: 0,
    badges: [],
    unlockedSuperpowers: ['sparkle'],
    seenQuestionIds: [],
    categoryProgress: {},
    currentCategory: 'ageQuest',
    questionNum: 0,
    answered: false,
    lastPlayed: null
  };
}

export function applyCorrect(state, xpGain, questionId, category) {
  state.score += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.totalXP += xpGain;
  state.level = levelFromXP(state.totalXP);
  if (!state.seenQuestionIds.includes(questionId)) state.seenQuestionIds.push(questionId);
  state.categoryProgress[category] = (state.categoryProgress[category] || 0) + 1;
  return state;
}

export function applyIncorrect(state) {
  state.streak = 0;
  return state;
}

export function mergeLoadedState(defaults, loaded) {
  if (!loaded) return defaults;
  return {
    ...defaults,
    ...loaded,
    seenQuestionIds: loaded.seenQuestionIds || [],
    badges: loaded.badges || [],
    unlockedSuperpowers: loaded.unlockedSuperpowers || ['sparkle'],
    categoryProgress: loaded.categoryProgress || {}
  };
}
