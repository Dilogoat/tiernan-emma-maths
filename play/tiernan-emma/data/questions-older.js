import { generateOptions } from '../js/generators.js';

function buildCuratedOlder() {
  const bank = [];

  const wordProblems = [
    { q: 'Emma has 12 stickers. She gives 5 to her friend. How many left?', a: 7 },
    { q: 'There are 8 birds in a tree. 3 more join. How many now?', a: 11 },
    { q: 'A baker makes 24 cupcakes into 4 equal boxes. How many per box?', a: 6 },
    { q: 'Tom has 3 bags with 5 apples each. How many apples?', a: 15 },
    { q: 'A book has 50 pages. Sarah read 28. How many left?', a: 22 },
    { q: '6 children each have 2 pencils. How many pencils?', a: 12 },
    { q: 'A farmer has 45 sheep and buys 23 more. Total sheep?', a: 68 },
    { q: 'There were 90 sweets. 35 were eaten. How many remain?', a: 55 },
    { q: 'A class has 28 pupils. 9 are absent. How many in school?', a: 19 },
    { q: 'Mum buys 4 packs of 6 yoghurts. How many yoghurts?', a: 24 },
    { q: 'A rope is 72 cm. 28 cm is cut off. How long now?', a: 44 },
    { q: 'Emma saves €5 per week for 8 weeks. How much saved?', a: 40 },
    { q: 'A pizza is cut into 8 slices. 3 are eaten. How many left?', a: 5 },
    { q: 'There are 7 rows of 9 chairs. How many chairs?', a: 63 },
    { q: 'A train has 15 carriages with 8 seats each. Total seats?', a: 120 }
  ];

  wordProblems.forEach((wp, i) => {
    bank.push({
      id: `cur-wp-old-${i}`,
      question: wp.q,
      answer: wp.a,
      options: generateOptions(wp.a, Math.max(1, wp.a - 10), wp.a + 10),
      visual: '',
      category: 'wordProblems'
    });
  });

  for (let i = 0; i < 85; i++) {
    const a = (i % 40) + 10;
    const b = (i % 35) + 5;
    const types = ['stickers', 'coins', 'books', 'cards', 'points'];
    const item = types[i % types.length];
    bank.push({
      id: `cur-wp-gen-${i}`,
      question: `You have ${a} ${item} and earn ${b} more. How many ${item} do you have?`,
      answer: a + b,
      options: generateOptions(a + b, a + b - 15, a + b + 15),
      visual: '',
      category: 'wordProblems'
    });
  }

  const fractions = [
    { q: 'What is half of 10?', a: 5, viz: [1, 1, 0, 0] },
    { q: 'What is half of 8?', a: 4, viz: [1, 1, 0, 0] },
    { q: 'What is half of 20?', a: 10, viz: [1, 1, 0, 0] },
    { q: 'What is half of 14?', a: 7, viz: [1, 1, 0, 0] },
    { q: 'What is a quarter of 8?', a: 2, viz: [1, 0, 0, 0] },
    { q: 'What is a quarter of 12?', a: 3, viz: [1, 0, 0, 0] },
    { q: 'What is a quarter of 20?', a: 5, viz: [1, 0, 0, 0] },
    { q: 'What is a third of 9?', a: 3, viz: [1, 0, 0] },
    { q: 'What is a third of 12?', a: 4, viz: [1, 0, 0] },
    { q: 'What fraction is shaded? (2 out of 4)', a: '½', viz: [1, 1, 0, 0], special: true },
    { q: 'What fraction is shaded? (1 out of 4)', a: '¼', viz: [1, 0, 0, 0], special: true },
    { q: 'What fraction is shaded? (3 out of 4)', a: '¾', viz: [1, 1, 1, 0], special: true }
  ];

  fractions.forEach((f, i) => {
    bank.push({
      id: `cur-frac-${i}`,
      question: f.q,
      answer: f.a,
      options: f.special ? ['¼', '½', '¾', '⅓'] : generateOptions(f.a, Math.max(1, f.a - 5), f.a + 5),
      visual: `<div class="fraction-visual">${f.viz.map(v =>
        `<div class="fraction-piece ${v ? 'filled' : 'empty'}"></div>`
      ).join('')}</div>`,
      category: 'fractions'
    });
  });

  for (let i = 0; i < 38; i++) {
    const n = [6, 8, 10, 12, 16, 18, 20, 24, 30, 36][i % 10];
    const denom = [2, 4, 3][i % 3];
    const ans = n / denom;
    const label = denom === 2 ? 'half' : denom === 4 ? 'quarter' : 'third';
    bank.push({
      id: `cur-frac-gen-${i}`,
      question: `What is a ${label} of ${n}?`,
      answer: ans,
      options: generateOptions(ans, Math.max(1, ans - 4), ans + 4),
      visual: `<div class="fraction-visual">${Array(denom).fill('<div class="fraction-piece filled"></div>').join('')}</div>`,
      category: 'fractions'
    });
  }

  for (let m1 = 2; m1 <= 12; m1++) {
    for (let m2 = 2; m2 <= 12; m2++) {
      if (bank.filter(q => q.category === 'multiplication').length >= 80) break;
      bank.push({
        id: `cur-mul-${m1}-${m2}`,
        question: `${m1} × ${m2} = ?`,
        answer: m1 * m2,
        options: generateOptions(m1 * m2, Math.max(4, m1 * m2 - 12), m1 * m2 + 12),
        visual: '',
        category: 'multiplication'
      });
    }
  }

  for (let a = 10; a <= 50; a += 5) {
    for (let b = 5; b <= 30; b += 5) {
      if (bank.filter(q => q.id.startsWith('cur-add-old')).length >= 30) break;
      bank.push({
        id: `cur-add-old-${a}-${b}`,
        question: `${a} + ${b} = ?`,
        answer: a + b,
        options: generateOptions(a + b, a + b - 15, a + b + 15),
        visual: '',
        category: 'addition'
      });
    }
  }

  for (let s1 = 30; s1 <= 100; s1 += 10) {
    for (let s2 = 5; s2 <= 25; s2 += 5) {
      if (s2 >= s1) continue;
      if (bank.filter(q => q.id.startsWith('cur-sub-old')).length >= 30) break;
      bank.push({
        id: `cur-sub-old-${s1}-${s2}`,
        question: `${s1} - ${s2} = ?`,
        answer: s1 - s2,
        options: generateOptions(s1 - s2, s1 - s2 - 15, s1 - s2 + 15),
        visual: '',
        category: 'subtraction'
      });
    }
  }

  const steps = [2, 5, 10];
  for (let start = 2; start <= 20; start += 2) {
    steps.forEach(step => {
      for (let miss = 1; miss <= 3; miss++) {
        const path = Array.from({ length: 5 }, (_, i) => start + i * step);
        bank.push({
          id: `cur-path-old-${start}-${step}-${miss}`,
          question: 'What number is missing?',
          answer: path[miss],
          options: generateOptions(path[miss], path[miss] - 10, path[miss] + 10),
          visual: `<div class="number-path">${path.map((n, i) =>
            `<div class="path-num ${i === miss ? 'missing' : 'filled'}">${i === miss ? '?' : n}</div>`
          ).join('')}</div>`,
          category: 'numberPath'
        });
      }
    });
  }

  return bank;
}

export const OLDER_BANK = buildCuratedOlder();
