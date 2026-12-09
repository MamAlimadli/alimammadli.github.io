export const guardDistance = 51;
export const professorDistance = 110;

export const npcConfigs = [
  { id: 'guard', row: 0, position: { x: 808, y: 890 } },
  { id: 'student1', row: 1, speed: 0.75, pause: [3000, 7000], pauseChance: 0.24 },
  { id: 'student2', row: 2, speed: 0.8, mayReverse: true },
  { id: 'laptop', row: 3, position: { x: 710, y: 529.4 }, seatHeight: 16 },
  { id: 'professor', row: 4, speed: 0.6, label: 'Ismail M.' },
  { id: 'headphones1', row: 5, speed: 0.7, pause: [900, 2200], pauseChance: 0.28 },
  { id: 'headphones2', row: 6, speed: 0.75 },
];
