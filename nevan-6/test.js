import { W, H } from './engine/cel.js';
import { head, pal, baby } from './cast.js';
function cell(g, x, y, w, h, label, fn) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#e4dcd0'; g.fillRect(x, y, w, h); fn(); g.restore(); g.strokeStyle = '#8a8494'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, h - 2); g.fillStyle = '#3a3448'; g.font = '600 24px "Barlow SC"'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(label, x + 10, y + 8); }
export function test(g, e, t) {
  g.fillStyle = '#cfc8c0'; g.fillRect(0, 0, W, H);
  const L = [['pappa', 'smile'], ['mummy', 'warm'], ['ilu', 'grin'], ['ann', 'smile'], ['raymond', 'grin'], ['anila', 'smile'], ['reynold', 'smile'], ['raymondGlass', 'grin'], ['annBride', 'smile'], ['nevanBow', 'smile'], ['nevanDino', 'grin'], ['nevanSchool', 'grin'], ['nevaya', 'smile'], ['nevanParty', 'grin'], ['mummyGreen', 'grin'], ['baby', '']];
  L.forEach(([who, ex], i) => cell(g, (i % 4) * 270, Math.floor(i / 4) * 480, 270, 480, who, () => { const x = (i % 4) * 270 + 135, y = Math.floor(i / 4) * 480 + 210; g.save(); g.translate(x, y); g.scale(.85, .85);
    if (who === 'baby') baby(g, pal('nevan2', 'warm'), 0, 0, 1, { cars: 1 }); else head(g, pal(who, 'day'), { view: 'q', expr: ex }); g.restore(); }));
}
