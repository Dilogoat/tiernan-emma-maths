import { makeQuizGame, pick, wrongChoices } from '/shared/quiz-game.js';

const ANIMALS = [
  { emoji: '🐮', sound: 'Moo', wrong: ['Woof', 'Meow', 'Oink'] },
  { emoji: '🐶', sound: 'Woof', wrong: ['Moo', 'Quack', 'Baa'] },
  { emoji: '🐱', sound: 'Meow', wrong: ['Woof', 'Moo', 'Ribbit'] },
  { emoji: '🐷', sound: 'Oink', wrong: ['Moo', 'Neigh', 'Cluck'] },
  { emoji: '🐑', sound: 'Baa', wrong: ['Oink', 'Quack', 'Roar'] },
  { emoji: '🦆', sound: 'Quack', wrong: ['Moo', 'Woof', 'Hiss'] },
  { emoji: '🐸', sound: 'Ribbit', wrong: ['Moo', 'Baa', 'Tweet'] },
  { emoji: '🦁', sound: 'Roar', wrong: ['Moo', 'Meow', 'Oink'] },
];

export const initGame = makeQuizGame({
  hint: 'What sound does it make?',
  makeQuestion: () => {
    const a = pick(ANIMALS);
    return {
      prompt: 'Pick the sound!',
      emoji: a.emoji,
      answer: a.sound,
      choices: wrongChoices(a.sound, [a.sound, ...a.wrong]),
    };
  },
});
