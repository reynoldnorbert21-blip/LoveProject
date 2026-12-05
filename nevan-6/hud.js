// English narration subtitles on the tape: cream-yellow, thick dark outline.
import { W, H } from './engine/cel.js';
function wrap(c, text, maxW) { const words = text.split(' '), out = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
export function spans(TL, D) { const L = TL.LINES; return L.map(([id, t0, en], i) => ({ id, en, a: t0 - .1, b: Math.min(i + 1 < L.length ? L[i + 1][1] - .1 : TL.DUR, t0 + Math.max((D[id] || 3) + .6, 2)) })); }
export function hud(c, t, S, o = {}) {
  c.clearRect(0, 0, W, H); if (o.hide) return;
  const v = S.find(s => t >= s.a && t < s.b); if (!v) return;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 50px "Barlow SC"';
  const L = wrap(c, v.en, W - 140), lh = 60; let y = (o.top ?? (H - 170 - L.length * lh)) + lh / 2;
  for (const s of L) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = 3; c.strokeStyle = '#140a1c'; c.lineWidth = 10; c.strokeText(s, W / 2, y); c.shadowColor = 'transparent'; c.fillStyle = '#fff4c0'; c.fillText(s, W / 2, y); y += lh; }
  c.restore();
}
