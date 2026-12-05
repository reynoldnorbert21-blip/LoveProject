// Nevan turns 6 — scene and narration timing (seconds).
export const W = 1080, H = 1920, DUR = 149;
export const SHOTS = [['intro', 0], ['wedding', 7.2], ['birth', 16.4], ['grand', 25.6], ['sgcall', 32.0], ['sing', 39.2], ['aus', 49.4], ['nevaya', 60.4], ['rwed', 69.8], ['calls', 80.4], ['xmas', 90.2], ['roar', 96.6], ['school', 105.0], ['bday', 112.6], ['end', 141.0]];
export const shotAt = t => { let k = 0; for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i][1]) k = i; return k; };
export const shotRange = id => { const i = SHOTS.findIndex(s => s[0] === id); return [SHOTS[i][1], i + 1 < SHOTS.length ? SHOTS[i + 1][1] : DUR]; };
export const LINES = [
  ['n01', 1.2, 'This is the story of a little star… named Nevan.', 'ഇത് ഒരു കുഞ്ഞു നക്ഷത്രത്തിന്റെ കഥയാണ്... അവന്റെ പേര്, നെവൻ.'],
  ['n02', 7.8, 'It all began in Kerala, in 2019… when Ilu married Ann Leethu.', 'എല്ലാം തുടങ്ങിയത് 2019-ൽ, കേരളത്തിൽ... ഇലുവും ആൻ ലീത്തുവും വിവാഹിതരായപ്പോൾ.'],
  ['n03', 17.0, 'And on the 5th of December, 2020… our little star arrived. Nevan Ildephonse.', 'പിന്നെ, 2020 ഡിസംബർ 5-ന്... നമ്മുടെ കുഞ്ഞു നക്ഷത്രം വന്നു. നെവൻ ഇൽഡെഫോൺസ്.'],
  ['n04', 26.0, 'Pappa and Mummy held him close. The whole house filled with light.', 'പപ്പയും മമ്മിയും അവനെ നെഞ്ചോട് ചേർത്തു. വീട് മുഴുവൻ വെളിച്ചം നിറഞ്ഞു.'],
  ['n05', 32.4, "Far away in Singapore, Raymond and Reynold couldn't stop smiling at the screen.", 'അങ്ങ് ദൂരെ സിംഗപ്പൂരിൽ, റെയ്മണ്ടും റെയ്നോൾഡും ഫോൺ സ്ക്രീനിൽ നോക്കി ചിരിച്ചുകൊണ്ടേയിരുന്നു.'],
  ['n06', 39.8, 'After his first birthday, Nevan flew to Singapore… his uncles got a brand new best friend!', 'ഒന്നാം പിറന്നാൾ കഴിഞ്ഞ്, നെവൻ സിംഗപ്പൂരിലേക്ക് പറന്നു... അങ്കിൾമാർക്ക് ഒരു പുതിയ ബെസ്റ്റ് ഫ്രണ്ടിനെ കിട്ടി!'],
  ['n07', 50.0, 'In 2023, a new adventure! Nevan, Ilu and Ann Leethu… off to Australia.', '2023-ൽ, ഒരു പുതിയ യാത്ര! നെവനും ഇലുവും ആൻ ലീത്തുവും... ഓസ്ട്രേലിയയിലേക്ക്.'],
  ['n08', 61.0, 'On 7 January 2024… Nevan became a big brother! Hello, little Nevaya!', '2024 ജനുവരി 7-ന്... നെവൻ ഒരു ചേട്ടനായി! ഹലോ, കുഞ്ഞു നെവായ!'],
  ['n09', 70.4, 'In 2025, Raymond married Anila… and our little gentleman shone in his red bow tie!', '2025-ൽ, റെയ്മണ്ട് അനിലയെ കല്യാണം കഴിച്ചു... നമ്മുടെ കുഞ്ഞു ജെന്റിൽമാൻ ചുവന്ന ബോ ടൈ കെട്ടി തിളങ്ങി!'],
  ['n10', 81.0, 'Kerala, Singapore, Australia… miles apart, but always one family on one screen.', 'കേരളം, സിംഗപ്പൂർ, ഓസ്ട്രേലിയ... കിലോമീറ്ററുകൾ അകലെ, പക്ഷേ എന്നും ഒരൊറ്റ സ്ക്രീനിൽ, ഒരൊറ്റ കുടുംബം.'],
  ['n11', 90.8, 'And at Christmas, the whole family came together, under one roof.', 'ക്രിസ്മസിന്, കുടുംബം മുഴുവൻ ഒരു കൂരയ്ക്ക് കീഴിൽ ഒത്തുചേർന്നു.'],
  ['n12', 97.2, 'He grew… taller, braver, and louder… ROAR!', 'അവൻ വളർന്നു... ഉയരം വെച്ചു, ധൈര്യം വെച്ചു, ശബ്ദവും കൂടി... ROAR!'],
  ['n13', 105.6, 'This year, Nevan started school… big hat and all!', 'ഈ വർഷം, നെവൻ സ്കൂളിൽ പോയിത്തുടങ്ങി... വലിയ തൊപ്പിയൊക്കെ വെച്ച്!'],
  ['n14', 114.6, 'Today our little star turns six! Happy birthday, Nevan… we love you so, so much.', 'ഇന്ന് നമ്മുടെ കുഞ്ഞു നക്ഷത്രത്തിന് ആറ് വയസ്സ്! ഹാപ്പി ബർത്ത്ഡേ, നെവൻ... ഞങ്ങൾ നിന്നെ ഒരുപാട്, ഒരുപാട് സ്നേഹിക്കുന്നു.'],
];
export const HIT = { title: 4.2, roar: 103.5, blow: 124.6, hb: 125.6, hbEnd: 140.4 };
