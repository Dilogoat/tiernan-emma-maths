export const SUPERPOWERS = [
  { level: 1, id: 'sparkle', name: '⭐ Sparkle', desc: 'Sparkle feedback on correct answers' },
  { level: 3, id: 'confetti', name: '🎉 Confetti', desc: 'Confetti bursts on correct answers!' },
  { level: 5, id: 'hint', name: '💡 Hint', desc: 'Remove one wrong answer' },
  { level: 8, id: 'doublexp', name: '⚡ Double XP', desc: '2× XP on streaks of 5 or more' },
  { level: 12, id: 'wizard', name: '👑 Math Wizard', desc: 'Crown badge and mega confetti!' }
];

export const BADGES = [
  { id: 'first-10', name: '🏅 First 10', desc: 'Answer 10 questions correctly' },
  { id: 'streak-master', name: '🔥 Streak Master', desc: 'Reach a streak of 10' },
  { id: 'century', name: '💯 Century Club', desc: 'Earn 100 XP total' },
  { id: 'explorer', name: '🗺️ Explorer', desc: 'Try 5 different categories' }
];

export function xpForCorrect(streak, unlockedSuperpowers) {
  let xp = 10;
  if (streak > 3) xp += (streak - 3) * 5;
  if (streak >= 5 && unlockedSuperpowers.includes('doublexp')) xp *= 2;
  return xp;
}

export function levelFromXP(totalXP) {
  return Math.floor(Math.sqrt(totalXP / 50)) + 1;
}

export function xpProgress(totalXP) {
  const level = levelFromXP(totalXP);
  const currentLevelXP = Math.pow(level - 1, 2) * 50;
  const nextLevelXP = Math.pow(level, 2) * 50;
  const progress = totalXP - currentLevelXP;
  const needed = nextLevelXP - currentLevelXP;
  return { level, progress, needed, percent: Math.min(100, Math.round((progress / needed) * 100)) };
}

export function checkNewSuperpowers(level, current) {
  return SUPERPOWERS.filter(s => level >= s.level && !current.includes(s.id)).map(s => s.id);
}

export function checkNewBadges(state) {
  return BADGES.filter(b => !state.badges.includes(b.id) && badgeTest(b.id, state)).map(b => b.id);
}

function badgeTest(id, state) {
  switch (id) {
    case 'first-10': return state.score >= 10;
    case 'streak-master': return state.bestStreak >= 10;
    case 'century': return state.totalXP >= 100;
    case 'explorer': return Object.keys(state.categoryProgress || {}).length >= 5;
    default: return false;
  }
}

export function getSuperpowerInfo(id) {
  return SUPERPOWERS.find(s => s.id === id);
}

export function getBadgeInfo(id) {
  return BADGES.find(b => b.id === id);
}
