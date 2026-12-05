// Nevan turns 6 — scene and narration timing (seconds).
export const W = 1080, H = 1920, DUR = 149;
export const SHOTS = [['intro', 0], ['wedding', 7.2], ['birth', 16.4], ['grand', 25.6], ['sgcall', 32.0], ['sing', 39.2], ['aus', 49.4], ['nevaya', 60.4], ['rwed', 69.8], ['calls', 80.4], ['xmas', 90.2], ['roar', 96.6], ['school', 105.0], ['bday', 112.6], ['end', 141.0]];
export const shotAt = t => { let k = 0; for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i][1]) k = i; return k; };
export const shotRange = id => { const i = SHOTS.findIndex(s => s[0] === id); return [SHOTS[i][1], i + 1 < SHOTS.length ? SHOTS[i + 1][1] : DUR]; };
export const LINES = [
  ['n01', 1.2, 'This is the story of a little star… named Nevan.'],
  ['n02', 7.8, 'It all began in Kerala, in 2019… when Ilu chettan married Annleethu.'],
  ['n03', 17.0, 'And on the 5th of December, 2020… our little star arrived. Nevan Ildephonse.'],
  ['n04', 26.0, 'Pappa and Mummy held him close, and the whole house filled with light.'],
  ['n05', 32.4, "Far away in Singapore, Raymond and Reynold couldn't stop smiling at the screen."],
  ['n06', 39.8, 'After his first birthday, Nevan flew to Singapore… and his uncles got a brand new best friend.'],
  ['n07', 50.0, 'In 2023, a new adventure! Nevan, Ilu and Annleethu packed their bags… for Australia.'],
  ['n08', 61.0, 'On the 7th of January, 2024… Nevan became a big brother. Hello, little Nevaya!'],
  ['n09', 70.4, 'In 2025, Raymond married Anila… and our little gentleman wore his best red bow tie.'],
  ['n10', 81.0, 'Kerala, Singapore, Australia… miles apart, but always one family on one screen.'],
  ['n11', 90.8, 'And at Christmas, the whole family came together, under one roof.'],
  ['n12', 97.2, 'He grew taller… braver… and louder. ROAR!'],
  ['n13', 105.6, 'And this year, Nevan started school… big hat and all.'],
  ['n14', 114.6, 'Today, our little star turns six! Happy birthday, Nevan… we love you to the moon and back.'],
];
export const HIT = { title: 4.2, roar: 102.6, blow: 124.6, hb: 125.6, hbEnd: 140.4 };
