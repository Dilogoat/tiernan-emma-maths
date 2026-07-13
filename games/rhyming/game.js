import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const RHYMES = [
  { word: 'CAT', rhyme: 'HAT', wrong: ['DOG', 'SUN', 'BED'] },
  { word: 'DOG', rhyme: 'LOG', wrong: ['CAT', 'HAT', 'RUN'] },
  { word: 'STAR', rhyme: 'CAR', wrong: ['MOON', 'TREE', 'FISH'] },
  { word: 'BEE', rhyme: 'TREE', wrong: ['CAT', 'CAR', 'HAT'] },
  { word: 'NIGHT', rhyme: 'LIGHT', wrong: ['DARK', 'DAY', 'SUN'] },
  { word: 'RAIN', rhyme: 'TRAIN', wrong: ['SUN', 'SNOW', 'WIND'] },
  { word: 'CAKE', rhyme: 'LAKE', wrong: ['PIE', 'BREAD', 'SOUP'] },
  { word: 'KING', rhyme: 'RING', wrong: ['CROWN', 'QUEEN', 'CASTLE'] },
];

export const initGame = makeQuizGame({
  hint: 'Which word rhymes?',
  makeQuestion: () => {
    const r = pick(RHYMES);
    return {
      prompt: r.word,
      answer: r.rhyme,
      choices: wrongChoices(r.rhyme, [r.rhyme, ...r.wrong]),
    };
  },
});
