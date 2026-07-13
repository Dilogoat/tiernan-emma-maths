import { generateForCategory } from './generators.js';
import { YOUNGER_BANK } from '../data/questions-younger.js';
import { OLDER_BANK } from '../data/questions-older.js';
import { WORDS_BANK } from '../data/questions-words-emma.js';

const YOUNGER_CATEGORIES = ['counting', 'addition', 'subtraction', 'numberPath', 'shapes', 'wordProblems'];
const OLDER_CATEGORIES = ['addition', 'subtraction', 'multiplication', 'fractions', 'numberPath', 'wordProblems'];

function dedupePool(pool) {
  const seen = new Set();
  return pool.filter(q => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });
}

export function buildPool(age) {
  const bank = age === 'younger' ? YOUNGER_BANK : OLDER_BANK;
  const categories = age === 'younger' ? YOUNGER_CATEGORIES : OLDER_CATEGORIES;
  const generated = [];
  for (let i = 0; i < 200; i++) {
    generated.push(generateForCategory(categories[i % categories.length], age));
  }
  return dedupePool([...bank, ...generated]);
}

export function buildWordsPool() {
  return dedupePool([...WORDS_BANK]);
}

export function pickQuestion(pool, seenIds, categoryFilter) {
  let filtered = pool;
  if (categoryFilter && categoryFilter !== 'ageQuest') {
    filtered = pool.filter(q => q.category === categoryFilter);
  }
  if (!filtered.length) filtered = pool;

  const unseen = filtered.filter(q => !seenIds.includes(q.id));
  const source = unseen.length ? unseen : filtered;
  return source[Math.floor(Math.random() * source.length)];
}

export function checkAnswer(question, selected) {
  return {
    correct: String(selected) === String(question.answer),
    correctAnswer: question.answer
  };
}

export function debugPoolSize(age, words = false) {
  const pool = words ? buildWordsPool() : buildPool(age);
  return { total: pool.length, unique: new Set(pool.map(q => q.id)).size };
}
