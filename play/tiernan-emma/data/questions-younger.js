import { generateOptions } from '../js/generators.js';

function buildCuratedYounger() {
  const bank = [];
  const emojis = ['🍎', '⭐', '🐶', '🌸', '🎈', '🐸', '🍪', '🌺'];

  for (let n = 1; n <= 10; n++) {
    const e = emojis[n % emojis.length];
    bank.push({
      id: `cur-count-${n}`,
      question: `Count the ${e}! How many do you see?`,
      answer: n,
      options: generateOptions(n, 1, 12),
      visual: `<div class="visual-aid">${e.repeat(n)}</div>`,
      category: 'counting'
    });
  }

  for (let a = 1; a <= 5; a++) {
    for (let b = 1; b <= 5; b++) {
      if (a + b > 10) continue;
      bank.push({
        id: `cur-add-${a}-${b}`,
        question: `${a} + ${b} = ?`,
        answer: a + b,
        options: generateOptions(a + b, 1, 12),
        visual: `<div class="visual-aid">${'🍎'.repeat(a)} + ${'🍎'.repeat(b)}</div>`,
        category: 'addition'
      });
    }
  }

  for (let s1 = 3; s1 <= 10; s1++) {
    for (let s2 = 1; s2 < s1; s2++) {
      bank.push({
        id: `cur-sub-${s1}-${s2}`,
        question: `${s1} - ${s2} = ?`,
        answer: s1 - s2,
        options: generateOptions(s1 - s2, 0, 10),
        visual: '',
        category: 'subtraction'
      });
    }
  }

  const shapes = [
    { name: 'triangle', sides: 3, emoji: '🔺' },
    { name: 'square', sides: 4, emoji: '🟦' },
    { name: 'pentagon', sides: 5, emoji: '⬠' },
    { name: 'hexagon', sides: 6, emoji: '⬡' }
  ];
  shapes.forEach(s => {
    bank.push({
      id: `cur-shape-${s.name}`,
      question: `How many sides does a ${s.name} have?`,
      answer: s.sides,
      options: generateOptions(s.sides, 3, 8),
      visual: `<div class="visual-aid shape-emoji">${s.emoji}</div>`,
      category: 'shapes'
    });
  });

  const scenarios = [
    ['toy cars', '🚗'], ['stickers', '⭐'], ['marbles', '🔵'], ['cookies', '🍪'],
    ['balloons', '🎈'], ['flowers', '🌸'], ['dinosaurs', '🦖'], ['stars', '⭐']
  ];
  for (let i = 0; i < 60; i++) {
    const a = (i % 5) + 1;
    const b = ((i * 3) % 5) + 1;
    const [item, emoji] = scenarios[i % scenarios.length];
    const templates = [
      { q: `Tiernan has ${a} ${item}. He finds ${b} more. How many now?`, ans: a + b },
      { q: `Emma has ${a + b} ${item}. She gives away ${b}. How many left?`, ans: a },
      { q: `There are ${a} ${emoji} and ${b} more appear. How many ${emoji}?`, ans: a + b }
    ];
    const t = templates[i % 3];
    bank.push({
      id: `cur-wp-young-${i}`,
      question: t.q,
      answer: t.ans,
      options: generateOptions(t.ans, Math.max(1, t.ans - 3), t.ans + 5),
      visual: `<div class="visual-aid">${emoji.repeat(Math.min(t.ans, 10))}</div>`,
      category: 'wordProblems'
    });
  }

  for (let start = 1; start <= 8; start++) {
    for (let miss = 1; miss <= 3; miss++) {
      const path = [start, start + 1, start + 2, start + 3, start + 4];
      const answer = path[miss];
      bank.push({
        id: `cur-path-${start}-${miss}`,
        question: 'What number is missing?',
        answer,
        options: generateOptions(answer, Math.max(1, answer - 3), answer + 3),
        visual: `<div class="number-path">${path.map((n, i) =>
          `<div class="path-num ${i === miss ? 'missing' : 'filled'}">${i === miss ? '?' : n}</div>`
        ).join('')}</div>`,
        category: 'numberPath'
      });
    }
  }

  return bank;
}

export const YOUNGER_BANK = buildCuratedYounger();
