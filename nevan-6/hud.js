// English narration subtitles on the tape: cream-yellow, thick dark outline.
import { W, H } from './engine/cel.js';
function wrap(c, text, maxW) { const words = text.split(' '), out = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
export function spans(TL, D) { const L = TL.LINES; return L.map(([id, t0, en, ml], i) => ({ id, en, ml, a: t0 - .1, b: Math.min(i + 1 < L.length ? L[i + 1][1] - .1 : TL.DUR, t0 + Math.max((D[id] || 3) + .6, 2)) })); }
export function hud(c, t, S, o = {}) {
  c.clearRect(0, 0, W, H); if (o.hide) return;
  const v = S.find(s => t >= s.a && t < s.b); if (!v) return;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.font = '700 46px Manjari'; const M = v.ml ? wrap(c, v.ml, W - 140) : []; c.font = '600 40px "Barlow SC"'; const L = wrap(c, v.en, W - 160);
  let y = (o.top ?? (H - 150 - M.length * 60 - 12 - L.length * 50)) + 30;
  const draw = (s, font, col, lw) => { c.font = font; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = 3; c.strokeStyle = '#140a1c'; c.lineWidth = lw; c.strokeText(s, W / 2, y); c.shadowColor = 'transparent'; c.fillStyle = col; c.fillText(s, W / 2, y); };
  for (const s of M) { draw(s, '700 46px Manjari', '#fff0a0', 10); y += 60; }
  y += 12 - 5;
  for (const s of L) { draw(s, '600 40px "Barlow SC"', '#fff7d8', 8); y += 50; }
  c.restore();
}
