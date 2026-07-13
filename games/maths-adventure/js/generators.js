function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateOptions(correct, min, max) {
  const options = new Set([correct]);
  let attempts = 0;
  while (options.size < 4 && attempts < 100) {
    attempts++;
    const opt = typeof correct === 'string' ? correct : rand(min, max);
    if (opt !== correct && (typeof opt === 'string' || opt > 0)) options.add(opt);
  }
  while (options.size < 4) {
    options.add(typeof correct === 'number' ? correct + options.size : `opt-${options.size}`);
  }
  return shuffle([...options]);
}

export function generateCounting(age) {
  const countNum = rand(1, age === 'younger' ? 10 : 15);
  const emoji = ['🍎', '⭐', '🐶', '🌸', '🎈'][rand(0, 4)];
  return {
    id: `count-${countNum}-${emoji}`,
    question: `How many ${emoji} are there?`,
    answer: countNum,
    options: generateOptions(countNum, 1, age === 'younger' ? 12 : 18),
    visual: `<div class="visual-aid">${emoji.repeat(countNum)}</div>`,
    category: 'counting'
  };
}

export function generateAddition(age) {
  const isYounger = age === 'younger';
  const a = rand(1, isYounger ? 5 : 50);
  const b = rand(1, isYounger ? 5 : 50);
  const answer = a + b;
  const emoji = ['🍎', '🌟', '🎈', '🐱'][rand(0, 3)];
  const visual = isYounger ? `<div class="visual-aid">${emoji.repeat(a)} + ${emoji.repeat(b)}</div>` : '';
  return {
    id: `add-${a}-${b}`,
    question: `${a} + ${b} = ?`,
    answer,
    options: generateOptions(answer, Math.max(2, answer - 10), answer + 10),
    visual,
    category: 'addition'
  };
}

export function generateSubtraction(age) {
  const isYounger = age === 'younger';
  const s1 = rand(isYounger ? 3 : 20, isYounger ? 10 : 100);
  const s2 = rand(1, isYounger ? s1 - 1 : s1 - 5);
  const answer = s1 - s2;
  const emoji = ['🍪', '🌺', '🐸'][rand(0, 2)];
  const visual = isYounger && s1 <= 10 ? `<div class="visual-aid">${emoji.repeat(s1)} take away ${s2}</div>` : '';
  return {
    id: `sub-${s1}-${s2}`,
    question: `${s1} - ${s2} = ?`,
    answer,
    options: generateOptions(answer, Math.max(0, answer - 8), answer + 8),
    visual,
    category: 'subtraction'
  };
}

export function generateMultiplication(age) {
  if (age === 'younger') return generateAddition(age);
  const m1 = rand(2, 12);
  const m2 = rand(2, 12);
  const answer = m1 * m2;
  return {
    id: `mul-${m1}-${m2}`,
    question: `${m1} × ${m2} = ?`,
    answer,
    options: generateOptions(answer, Math.max(4, answer - 15), answer + 15),
    visual: '',
    category: 'multiplication'
  };
}

export function generateFractions(age) {
  if (age === 'younger') return generateAddition(age);
  const types = [
    { q: 'What is half of 10?', a: 5, viz: [1, 1, 0, 0], special: false },
    { q: 'What is half of 8?', a: 4, viz: [1, 1, 0, 0], special: false },
    { q: 'What is a quarter of 8?', a: 2, viz: [1, 0, 0, 0], special: false },
    { q: 'What is a quarter of 12?', a: 3, viz: [1, 0, 0, 0], special: false },
    { q: 'What is half of 20?', a: 10, viz: [1, 1, 0, 0], special: false },
    { q: 'What fraction is shaded? (2 out of 4)', a: '½', viz: [1, 1, 0, 0], special: true },
    { q: 'What is a third of 9?', a: 3, viz: [1, 0, 0], special: false },
    { q: 'What is half of 14?', a: 7, viz: [1, 1, 0, 0], special: false }
  ];
  const frac = types[rand(0, types.length - 1)];
  const visual = `<div class="fraction-visual">${frac.viz.map(v =>
    `<div class="fraction-piece ${v ? 'filled' : 'empty'}"></div>`
  ).join('')}</div>`;
  return {
    id: `frac-${frac.a}-${frac.q.length}`,
    question: frac.q,
    answer: frac.a,
    options: frac.special ? shuffle(['¼', '½', '¾', '⅓']) : generateOptions(frac.a, Math.max(1, frac.a - 5), frac.a + 5),
    visual,
    category: 'fractions'
  };
}

export function generateNumberPath(age) {
  const isYounger = age === 'younger';
  const start = rand(1, isYounger ? 5 : 20);
  const step = isYounger ? 1 : [1, 2, 5, 10][rand(0, 3)];
  const pathLength = 5;
  const missingIndex = rand(1, pathLength - 2);
  const path = Array.from({ length: pathLength }, (_, i) => start + i * step);
  const answer = path[missingIndex];
  return {
    id: `path-${start}-${step}-${missingIndex}`,
    question: 'What number is missing?',
    answer,
    options: generateOptions(answer, Math.max(1, answer - 5), answer + 5),
    visual: `<div class="number-path">${path.map((n, i) =>
      `<div class="path-num ${i === missingIndex ? 'missing' : 'filled'}">${i === missingIndex ? '?' : n}</div>`
    ).join('')}</div>`,
    category: 'numberPath'
  };
}

export function generateShapes(age) {
  const shapes = [
    { name: 'triangle', sides: 3, emoji: '🔺' },
    { name: 'square', sides: 4, emoji: '🟦' },
    { name: 'pentagon', sides: 5, emoji: '⬠' },
    { name: 'hexagon', sides: 6, emoji: '⬡' }
  ];
  const shape = shapes[rand(0, shapes.length - 1)];
  return {
    id: `shape-${shape.name}`,
    question: `How many sides does a ${shape.name} have?`,
    answer: shape.sides,
    options: generateOptions(shape.sides, 3, 8),
    visual: `<div class="visual-aid shape-emoji">${shape.emoji}</div>`,
    category: 'shapes'
  };
}

export function generateWordProblem(age) {
  if (age === 'younger') {
    const a = rand(1, 5);
    const b = rand(1, 5);
    const templates = [
      { q: `Tiernan has ${a} toy cars. Emma gives him ${b} more. How many does he have now?`, a: a + b },
      { q: `There are ${a + b} birds. ${b} fly away. How many are left?`, a: a },
      { q: `Emma picks ${a} flowers, then ${b} more. How many flowers?`, a: a + b }
    ];
    const t = templates[rand(0, templates.length - 1)];
    return {
      id: `wp-young-${t.a}-${a}-${b}`,
      question: t.q,
      answer: t.a,
      options: generateOptions(t.a, Math.max(1, t.a - 3), t.a + 5),
      visual: '',
      category: 'wordProblems'
    };
  }
  const problems = [
    { q: 'Emma has 12 stickers. She gives 5 to her friend. How many does she have left?', a: 7 },
    { q: 'There are 8 birds in a tree. 3 more birds join them. How many birds are there now?', a: 11 },
    { q: 'A baker makes 24 cupcakes. She puts them equally into 4 boxes. How many are in each box?', a: 6 },
    { q: 'Tom has 3 bags with 5 apples in each. How many apples does he have?', a: 15 },
    { q: 'A book has 50 pages. Sarah has read 28 pages. How many pages are left?', a: 22 },
    { q: 'There are 6 children. Each child has 2 pencils. How many pencils altogether?', a: 12 }
  ];
  const wp = problems[rand(0, problems.length - 1)];
  return {
    id: `wp-old-${wp.a}-${rand(1, 9999)}`,
    question: wp.q,
    answer: wp.a,
    options: generateOptions(wp.a, Math.max(1, wp.a - 8), wp.a + 8),
    visual: '',
    category: 'wordProblems'
  };
}

export function generateForCategory(category, age) {
  switch (category) {
    case 'counting': return generateCounting(age);
    case 'addition': return generateAddition(age);
    case 'subtraction': return generateSubtraction(age);
    case 'multiplication': return generateMultiplication(age);
    case 'fractions': return generateFractions(age);
    case 'numberPath': return generateNumberPath(age);
    case 'shapes': return generateShapes(age);
    case 'wordProblems': return generateWordProblem(age);
    default: return generateAddition(age);
  }
}
