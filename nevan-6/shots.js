// Nevan turns 6 — 0 to 6, Kerala → Singapore → Australia. 80s cel anime, one shot function per scene.
import { K, W, H, plate, show, inCam, bust, rect, glow, grime, win, screen, chrome, caption, clamp, lerp, ss, eo, seg, st, blink,
  cel, poly, line, airbrush, vgrad, rgba, mix, hash, rng, TAU, pal, LWK } from './kit.js';
import { baby } from './cast.js';
import { candle, bigPhone } from './props.js';
import { speedLines, flare } from './engine/fx.js';

let A = {}, T, HT;
const R_ = id => T.shotRange(id), U = (id, t) => { const [a, b] = R_(id); return clamp((t - a) / (b - a)); };
const GOLD = { cols: [[0, '#fff4c8'], [.46, '#ffffff'], [.5, '#7a4a10'], [.7, '#e8a030'], [.9, '#ffd060'], [1, '#fff0b0']], neon: '#ff9a2a' };
const PINK = { cols: [[0, '#d8f4ff'], [.46, '#ffffff'], [.5, '#3a2a7a'], [.68, '#c04aba'], [.86, '#ff8ac0'], [1, '#ffe08a']], neon: '#ff4aa8' };

export async function setup({ TL }) {
  T = TL; HT = TL.HIT; K.TL = TL;
  A.sky = plate(W, H, (g, e) => {                       // starry night over Kerala palms
    vgrad(g, 0, 0, W, H, [[0, '#060a24'], [.6, '#1a1a4a'], [1, '#2a1a3a']]);
    const R = rng(3); for (let i = 0; i < 260; i++) { const x = R() * W, y = R() * H * .75, r = R() < .1 ? 3 : 1.4; g.fillStyle = rgba('#ffffff', .5 + R() * .5); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (r > 2) { e.fillStyle = '#ffffff'; e.beginPath(); e.arc(x, y, 4, 0, TAU); e.fill(); } }
    airbrush(g, 760, 300, 120, 120, '#fff6d8', .9, .3); glow(null, e, 760, 300, 260, '#fff0c0', .6);
    for (const [x, s] of [[120, 1.2], [880, 1]]) { line(g, [[x, H], [x + 40 * s, 1200]], '#0a0a18', 24 * s); for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * .45; cel(g, [[x + 40 * s, 1200], [x + 40 * s + Math.cos(a) * 280 * s, 1200 + Math.sin(a) * 160 * s + 130 * s], [x + 40 * s + Math.cos(a) * 170 * s, 1240 + Math.sin(a) * 80 * s]], { f: '#0a0a18', l: '#04040a', lw: 2 }); } }
    vgrad(g, 0, 1640, W, 280, [[0, '#0a0a18'], [1, '#04040a']]);
  });
  A.church = plate(W, H, (g, e) => {                    // a Kerala church, flowers and candles
    vgrad(g, 0, 0, W, H, [[0, '#f8eed8'], [.6, '#e8d4b0'], [1, '#a88a60']]);
    cel(g, [[340, 1100], [340, 420], [540, 220], [740, 420], [740, 1100]], { f: '#fff8e8', s: '#e0d4b8', so: [-10, 0], l: '#8a7a5a', lw: 4 });
    vgrad(g, 380, 440, 320, 640, [[0, '#ffd890'], [1, '#f0a868']]); glow(null, e, 540, 700, 400, '#ffd890', .5);
    rect(g, 520, 330, 40, 160, { f: '#c8a040', l: '#5a3a08', lw: 3 }); rect(g, 470, 380, 140, 36, { f: '#c8a040', l: '#5a3a08', lw: 3 });
    for (const x of [140, 940]) { rect(g, x - 10, 880, 20, 200, { f: '#f8f4e8', l: '#8a8470', lw: 2 }); g.fillStyle = '#ffd060'; g.beginPath(); g.ellipse(x, 868, 12, 20, 0, 0, TAU); g.fill(); glow(null, e, x, 860, 90, '#ffc060', .9); }
    for (let i = 0; i < 16; i++) { const f = new Path2D(); f.arc(80 + i * 62, 130 + Math.sin(i) * 20, 22, 0, TAU); cel(g, f, { f: ['#ffffff', '#f8c8d8', '#ffe8a0'][i % 3], l: '#a08a6a', lw: 1.5 }); }
    rect(g, 0, 1240, W, 680, { f: '#c84a3a', s: '#8a2a20', so: [0, -30], l: '#3a0a06', lw: 3 });
  });
  A.room = plate(W, H, (g, e) => {                      // Kerala home: orange laterite wall, wooden door, Sacred-Heart style frame light
    vgrad(g, 0, 0, W, H, [[0, '#e8946a'], [1, '#c8704a']]);
    for (let y = 0; y < 1300; y += 110) for (let x = (y / 110 % 2) * 90; x < W; x += 180) { g.strokeStyle = rgba('#8a3a1a', .35); g.lineWidth = 3; g.strokeRect(x, y, 180, 110); }
    rect(g, 620, 160, 380, 1100, { f: '#7a3e18', s: '#5a2a10', so: [-16, 0], h: '#a85a28', ho: [6, 0], l: '#2a1004', lw: 4 });
    for (const [y, h] of [[220, 380], [660, 520]]) rect(g, 670, y, 280, h, { f: '#8a4a20', s: '#6a3414', so: [-8, -8], l: '#2a1004', lw: 3 });
    rect(g, 140, 220, 300, 200, { f: '#5a3a1a', l: '#1a0a04', lw: 4 }); vgrad(g, 160, 240, 260, 160, [[0, '#4a6aa8'], [1, '#c8d8f0']]); glow(g, e, 290, 320, 200, '#fff0c0', .3, .4);
    glow(g, e, 300, 120, 600, '#ffd8a0', .35, .3);
    rect(g, 0, 1260, W, 660, { f: '#8a2a20', s: '#6a1e16', so: [0, -30], h: '#b84a3a', ho: [0, 6], l: '#2a0804', lw: 3 });
  });
  A.hosp = plate(W, H, (g, e) => {                      // hospital room, morning sun
    vgrad(g, 0, 0, W, H, [[0, '#f0ece4'], [1, '#d0c8bc']]); win(g, e, 560, 160, 420, 600, 'day', { frame: '#c8c0b4', seed: 21, lw: 14 }); glow(g, e, 770, 460, 600, '#fff4d0', .4, .5);
    rect(g, 0, 1300, W, 620, { f: '#b8c8d0', l: '#4a5a62', lw: 3 });
  });
  A.sg = plate(W, H, (g, e) => {                        // Singapore flat at night: the skyline through the glass
    vgrad(g, 0, 0, W, H, [[0, '#1a1e3a'], [1, '#2a2440']]);
    win(g, e, 60, 120, 960, 900, 'dusk', { frame: '#2a2a38', seed: 33, hbar: false });
    const R = rng(34); for (let i = 0; i < 9; i++) { const x = 100 + i * 100, h = 200 + R() * 360; g.fillStyle = mix('#14183a', '#2a2a5a', R()); g.fillRect(x, 1010 - h, 80, h); for (let k = 0; k < 14; k++) if (R() < .5) { const wx = x + 8 + R() * 60, wy = 1010 - h + 10 + R() * (h - 30); g.fillStyle = '#ffd88a'; g.fillRect(wx, wy, 8, 10); e.fillStyle = rgba('#ffd88a', .6); e.fillRect(wx, wy, 8, 10); } }
    cel(g, poly([[420, 560], [700, 540], [720, 580], [400, 596]]), { f: '#3a3a5a', l: '#0a0a1a', lw: 2 });   // a boat-shaped rooftop across three towers
    for (const x of [440, 540, 640]) rect(g, x, 590, 60, 420, { f: '#2a2c4a', l: '#0a0a1a', lw: 2 });
    rect(g, 0, 1240, W, 680, { f: '#3a3448', l: '#0e0c14', lw: 3 });
  });
  A.aus = plate(W, H, (g, e) => {                       // Australian suburb: big sky, gum trees, a new house
    vgrad(g, 0, 0, W, H, [[0, '#4aa8f0'], [.6, '#bce4ff'], [1, '#f4e4b8']]);
    for (let i = 0; i < 4; i++) { const cx = 120 + i * 280, cy = 220 + (i % 2) * 90; airbrush(g, cx, cy, 160, 50, '#ffffff', .85, .6); airbrush(g, cx + 70, cy - 30, 110, 46, '#ffffff', .85, .6); }
    airbrush(g, 900, 160, 90, 90, '#fffbe0', 1, .3); glow(null, e, 900, 160, 260, '#fff4b0', .7);
    for (const [x, s] of [[150, 1.2], [960, 1]]) { line(g, [[x, 1300], [x - 20 * s, 700]], '#e8e0d0', 30 * s); for (let k = 0; k < 6; k++) { const p = new Path2D(); p.ellipse(x - 20 * s + (hash(k) - .5) * 260 * s, 660 + (hash(k * 3) - .5) * 160 * s, 130 * s, 80 * s, 0, 0, TAU); cel(g, p, { f: '#7a9a6a', s: '#5a7a4e', so: [0, 14], l: '#2a3a20', lw: 2 }); } }
    cel(g, poly([[300, 860], [540, 680], [780, 860]]), { f: '#8a4a3a', s: '#6a3428', so: [10, 0], l: '#2a100a', lw: 3 });
    rect(g, 330, 860, 420, 400, { f: '#f4ece0', s: '#d0c4b0', so: [-12, 0], l: '#5a5040', lw: 3 }); rect(g, 500, 1020, 110, 240, { f: '#7a3e1e', l: '#2a1004', lw: 3 }); rect(g, 380, 920, 90, 90, { f: '#9ac8e8', l: '#3a4a5a', lw: 3 }); rect(g, 640, 920, 90, 90, { f: '#9ac8e8', l: '#3a4a5a', lw: 3 });
    rect(g, 0, 1260, W, 660, { f: '#7ab85a', s: '#5a9a44', so: [0, -20], l: '#2a4a1a', lw: 3 });
    cel(g, poly([[860, 1000], [960, 1100], [860, 1200], [760, 1100]]), { f: '#f4d030', l: '#3a2a04', lw: 4 }); line(g, [[860, 1200], [860, 1300]], '#6a6a70', 10);
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(850, 1100, 34, 22, -.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(878, 1070, 10, 18, .3, 0, TAU); g.fill(); line(g, [[830, 1112], [808, 1150]], '#1a1a1a', 7); line(g, [[860, 1118], [870, 1150]], '#1a1a1a', 6);   // kangaroo sign
  });
  A.nursery = plate(W, H, (g, e) => {                   // soft pink nursery, stars on the wall
    vgrad(g, 0, 0, W, H, [[0, '#f8dce8'], [1, '#e8b8c8']]);
    const R = rng(44); for (let i = 0; i < 30; i++) { const x = R() * W, y = R() * 1200, r = 10 + R() * 14; g.fillStyle = rgba('#fff4b0', .8); star(g, x, y, r); e.fillStyle = rgba('#fff0a0', .4); star(e, x, y, r); }
    rect(g, 0, 1300, W, 620, { f: '#d8a8b8', l: '#6a3a48', lw: 3 });
  });
  A.wed2 = plate(W, H, (g, e) => {                      // Raymond & Anila's wedding hall: gold drapes, fairy lights
    vgrad(g, 0, 0, W, H, [[0, '#3a1a3a'], [.6, '#6a2a4a'], [1, '#2a1020']]);
    for (let i = 0; i < 9; i++) { const x = i * 135; cel(g, [[x, 0], [x + 135, 0], [x + 110, 1100], [x + 24, 1100]], { f: i % 2 ? '#e8c070' : '#f4dca0', s: '#b88a40', so: [-14, 0], l: '#5a3a10', lw: 2 }); }
    for (let i = 0; i < 60; i++) { const x = hash(i) * W, y = 60 + hash(i * 3) * 900; g.fillStyle = '#fff4c0'; g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); e.fillStyle = '#ffe080'; e.beginPath(); e.arc(x, y, 7, 0, TAU); e.fill(); }
    rect(g, 0, 1200, W, 720, { f: '#8a1a2a', s: '#5a0e1a', so: [0, -30], l: '#2a0408', lw: 3 });
  });
  A.door = plate(W, H, (g, e) => {                      // the Australian front door, Christmas wreath
    vgrad(g, 0, 0, W, H, [[0, '#f4f0e8'], [1, '#d8d0c4']]);
    rect(g, 300, 100, 480, 1300, { f: '#7a3418', s: '#5a240e', so: [-14, 0], h: '#a8502a', ho: [6, 0], l: '#2a0c04', lw: 4 }); rect(g, 360, 180, 360, 160, { f: '#c8dce8', l: '#3a4a5a', lw: 3 });
    const wr = new Path2D(); wr.arc(540, 520, 130, 0, TAU); wr.arc(540, 520, 74, 0, TAU, true); cel(g, wr, { f: '#2a7a3a', s: '#1a5a26', so: [0, 10], l: '#0a2a10', lw: 3 });
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, b = new Path2D(); b.arc(540 + Math.cos(a) * 102, 520 + Math.sin(a) * 102, 12, 0, TAU); cel(g, b, { f: k % 2 ? '#e8c040' : '#d82a2a', l: '#4a2a04', lw: 1.5 }); }
    cel(g, poly([[500, 400], [580, 400], [560, 440], [520, 440]]), { f: '#e8c040', l: '#5a3a04', lw: 2 }); g.fillStyle = '#ffe080'; g.font = 'italic 800 40px Kanit'; g.textAlign = 'center'; g.fillText('Merry Christmas', 540, 530);
    rect(g, 0, 1400, W, 520, { f: '#c8c0b4', l: '#5a5248', lw: 3 });
  });
  A.wall = plate(W, H, (g, e) => { vgrad(g, 0, 0, W, H, [[0, '#f2f0ec'], [1, '#d8d4ce']]); rect(g, 0, 1460, W, 460, { f: '#e4e0da', l: '#8a8680', lw: 3 }); });
  A.party = plate(W, H, (g, e) => {                     // the birthday party: bunting, balloons, a big "6"
    vgrad(g, 0, 0, W, H, [[0, '#2a3a7a'], [.6, '#4a3a8a'], [1, '#2a1a4a']]);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const x = i * 94, y = 80 + r * 120 + Math.sin(i / 11 * Math.PI) * 60; cel(g, poly([[x, y], [x + 90, y], [x + 45, y + 80]]), { f: ['#ff5a5a', '#ffd23a', '#3ac8f0', '#7ae05a', '#c86af0'][(i + r) % 5], l: '#1a1030', lw: 2 }); }
    for (const [x, y, c] of [[110, 520, '#ff5a8a'], [230, 420, '#3ac8f0'], [880, 460, '#ffd23a'], [990, 560, '#7ae05a'], [800, 360, '#c86af0']]) { line(g, [[x, y + 70], [x + 20, 900]], '#e8e8f0', 2); const b = new Path2D(); b.ellipse(x, y, 60, 74, 0, 0, TAU); cel(g, b, { f: c, s: mix(c, '#000000', .3), so: [-10, -10], h: mix(c, '#ffffff', .6), hi: [[[x - 30, y - 40], [x - 14, y - 50], [x - 22, y - 20]]], l: mix(c, '#000000', .6), lw: 2 }); }
    glow(g, e, 540, 700, 700, '#ffd890', .25, .25);
    rect(g, 0, 1300, W, 620, { f: '#5a3a2a', s: '#3a2418', so: [0, -30], l: '#1a0a06', lw: 3 });
  });
  return {};
}
function star(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
const tt = t => st(t), bob = (t, k = 6, sp = 5) => Math.sin(st(t) * sp) * k;
function yearCard(g, e, t, a, txt, sub) {   // the year plate: a chrome number sliding in on the tape
  const k = seg(t, a + .1, a + .5), out = seg(t, a + 3.2, a + 3.6);
  if (k <= 0 || out >= 1) return; g.save(); g.globalAlpha = 1 - out; g.translate(lerp(-400, 0, eo(k)), 0);
  g.fillStyle = rgba('#140a24', .62); g.beginPath(); g.roundRect(120, 220, W - 240, sub ? 220 : 150, 24); g.fill(); g.strokeStyle = rgba('#ffd27a', .8); g.lineWidth = 4; g.stroke();
  chrome(g, e, txt, W / 2, 330, 120, GOLD); if (sub) { g.font = '700 44px "Barlow SC"'; g.textAlign = 'center'; g.fillStyle = '#fff4d0'; g.strokeStyle = '#1a0e20'; g.lineWidth = 8; g.lineJoin = 'round'; g.strokeText(sub, W / 2, 410); g.fillText(sub, W / 2, 410); }
  g.restore();
}
function confetti(g, e, t, n = 90, seed = 0, a = 1) {
  for (let i = 0; i < n; i++) { const sp = 160 + hash(i * 1.7 + seed) * 200, x = hash(i * 3.3 + seed) * W + Math.sin(st(t) * 3 + i) * 30, y = ((hash(i * 4.1 + seed) * H + st(t) * sp) % (H + 100)) - 50;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(st(t) * 4 + i); g.fillStyle = ['#ff5a5a', '#ffd23a', '#3ac8f0', '#7ae05a', '#c86af0', '#ffffff'][i % 6]; g.fillRect(-9, -5, 18, 10); g.restore(); }
}
function heart(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -8, -12, -30, 0, -14); g.bezierCurveTo(12, -30, 26, -8, 0, 10); g.fill(); g.restore(); }

const SH = {
  intro(t, g, e) {
    const u = U('intro', t); show(g, e, A.sky, { z: lerp(1.15, 1, ss(u)), y: lerp(780, 960, ss(u)) });
    const k = seg(t, .4, 2.6), sx = lerp(1000, 540, eo(k)), sy = lerp(120, 760, eo(k));   // a shooting star lands in the middle
    if (k > 0) { g.save(); g.strokeStyle = rgba('#fff4c0', .7); g.lineWidth = 6; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 160 * (1 - k), sy - 120 * (1 - k)); g.stroke(); g.restore(); g.fillStyle = '#fff8d8'; star(g, sx, sy, 26 + 30 * k); e.fillStyle = '#ffe890'; star(e, sx, sy, 40 + 40 * k); flare(e, sx, sy, .2 + k * .3, '#ffe8a0'); }
    if (t > HT.title) { const n = Math.min(5, Math.floor((t - HT.title) * 10)); chrome(g, e, 'NEVAN'.slice(0, n), W / 2, 1160, 220, GOLD);
      g.save(); g.globalAlpha = seg(t, HT.title + .6, HT.title + 1); g.font = '700 54px "Barlow SC"'; g.letterSpacing = '10px'; g.textAlign = 'center'; g.fillStyle = '#fff0c8'; g.fillText('0  →  6  ·  A JOURNEY', W / 2, 1260); g.restore(); }
    return { post: { power: Math.min(1, t / .6) }, sub: { hide: t > 6.2 } };
  },
  wedding(t, g, e) {
    const [a] = R_('wedding'), u = U('wedding', t), cam = { z: lerp(1, 1.1, ss(u)), y: lerp(1000, 960, u) }; show(g, e, A.church, cam);
    inCam(g, cam, A.church, g2 => {
      bust(g2, null, 'iluGroom', 'warm', 380, 1080 + bob(t, 3), 1.9, { expr: 'grin', look: [.6, -.1], blink: blink(tt(t), 2), light: [1, -.8] });
      bust(g2, null, 'annBride', 'warm', 700, 1110 + bob(t + 1, 3), 1.8, { mirror: true, expr: 'smile', look: [.6, -.1], blink: blink(tt(t), 5), light: [-1, -.8] });
    });
    for (let i = 0; i < 40; i++) { const x = hash(i) * W + Math.sin(st(t) * 2 + i) * 30, y = ((hash(i * 7) * H + (t - a) * (100 + hash(i * 3) * 120)) % H); g.fillStyle = ['#ffffff', '#ffc8d8', '#fff0a0'][i % 3]; g.beginPath(); g.ellipse(x, y, 9, 6, i, 0, TAU); g.fill(); }
    heart(g, 540, lerp(900, 760, u), 2 + Math.sin(st(t) * 6) * .2, rgba('#ff6a8a', seg(t, a + 2, a + 3)));
    yearCard(g, e, t, a, '2019', 'KERALA');
    return { post: { tint: [1.03, .98, .94] } };
  },
  birth(t, g, e) {
    const [a] = R_('birth'), u = U('birth', t), close = t < a + 5.2;
    if (close) { show(g, e, A.hosp, { z: 1.5, y: 900 }); glow(null, e, 540, 760, 300, '#fff8e0', .25); baby(g, pal('nevan2', 'warm'), 540, lerp(1020, 980, u), 2.3, { cars: 1, smile: st(t, 8) > a + 3 }); for (let i = 0; i < 6; i++) { const ph = ((t - a) * .4 + i / 6) % 1; g.fillStyle = rgba('#fff4b0', Math.sin(ph * Math.PI)); star(g, 540 + Math.cos(i * 1.7) * 360, 900 - ph * 600, 16); } }
    else { const cam = { z: 1.15, y: 960 }; show(g, e, A.hosp, cam); inCam(g, cam, A.hosp, g2 => {
      bust(g2, null, 'iluWhite', 'warm', 320, 1000, 1.9, { expr: 'warm', look: [.7, .8], blink: blink(tt(t), 3), light: [1, -.8] });
      bust(g2, null, 'ann', 'warm', 700, 1020, 1.85, { mirror: true, expr: 'warm', look: [.5, .8], blink: blink(tt(t), 6), light: [-1, -.8] });
      baby(g2, pal('nevan2', 'warm'), 540, 1420, 1.3, { blanket: ['#f8f4ee', '#d0c8bc', '#6a6458'], rot: -.3 }); }); }
    yearCard(g, e, t, a, '05 · 12 · 2020', 'NEVAN IS BORN');
    return { post: { tint: [1.04, 1, .95], expo: 1.05 } };
  },
  grand(t, g, e) {
    const [a] = R_('grand'), u = U('grand', t), cam = { z: lerp(1.05, 1.15, u), y: 980 }; show(g, e, A.room, cam);
    inCam(g, cam, A.room, g2 => {
      bust(g2, null, 'pappa', 'warm', 330, 1000 + bob(t, 2), 1.85, { expr: 'grin', look: [.6, .7], blink: blink(tt(t), 4), light: [1, -.8] });
      bust(g2, null, 'mummy', 'warm', 740, 1020 + bob(t + 2, 2), 1.85, { mirror: true, expr: 'warm', look: [.6, .7], blink: blink(tt(t), 7), light: [-1, -.8] });
      baby(g2, pal('nevan2', 'warm'), 540, 1380, 1.2, { cars: 1, smile: true, rot: Math.sin(st(t) * 2) * .06 }); });
    const k = seg(t, a + 2.5, a + 4.5); if (k > 0) { glow(g, e, 540, 1200, 300 + k * 900, '#fff0b0', .35 * k, .5 * k); }
    return { post: { tint: [1.04, .98, .92], expo: 1.04 + seg(t, a + 2.5, a + 4.5) * .05 } };
  },
  sgcall(t, g, e) {
    const [a] = R_('sgcall'), cam = { z: 1.05, y: 940 }; show(g, e, A.sg, cam);
    inCam(g, cam, A.sg, g2 => {
      bust(g2, null, 'raymond', 'night', 330, 1080 + bob(t, 4, 7), 1.8, { expr: 'grin', look: [.6, .5], blink: blink(tt(t), 2), light: [1, .5], rim: '#7aa0ff' });
      bust(g2, null, 'reynold', 'night', 760, 1100 + bob(t + 1, 4, 7), 1.8, { mirror: true, expr: 'grin', look: [.6, .5], blink: blink(tt(t), 8), light: [-1, .5], rim: '#7aa0ff' }); });
    bigPhone(g, e, 'sgp', 540, 1470, 340, (x, w, h) => { vgrad(x, 0, 0, w, h, [[0, '#e8946a'], [1, '#c8704a']]); baby(x, pal('nevan2', 'warm'), w / 2, h * .55, .95, { cars: 1, smile: true }); x.fillStyle = '#fff'; x.font = '700 30px "Barlow SC"'; x.textAlign = 'left'; x.fillText('Kerala ♥', 18, 40); }, { glow: .5 });
    caption(g, e, 'Singapore', 260, seg(t, a + .2, a + .5) * (1 - seg(t, a + 3, a + 3.3)));
    return { post: { tint: [.98, .98, 1.04] } };
  },
  sing(t, g, e) {
    const [a] = R_('sing'), cut = a + 3.2;
    if (t < cut) {   // a first birthday cake, then the plane
      show(g, e, A.room, { z: 1.3, y: 1100 }); cake(g, e, 540, 1240, 1.1, 1, t);
      bust(g, e, 'nevan2', 'warm', 540, 760, 1.5, { expr: 'grin', look: [0, .8], blink: blink(tt(t), 2) });
      yearCard(g, e, t, a, 'AGE 1', '2021');
      return { post: { tint: [1.03, .98, .94] } };
    }
    if (t < cut + 1.6) { plane(g, e, t, cut, '#f4a868', '#ffd8a0'); return { post: {} }; }
    const cam = { z: 1.05, y: 960 }; show(g, e, A.sg, cam);
    inCam(g, cam, A.sg, g2 => {
      bust(g2, null, 'raymond', 'night', 260, 1060, 1.8, { expr: 'grin', look: [.7, .3], blink: blink(tt(t), 3), light: [1, -.4], rim: '#ffb07a' });
      bust(g2, null, 'reynold', 'night', 820, 1080, 1.8, { mirror: true, expr: 'grin', look: [.7, .3], blink: blink(tt(t), 5), light: [-1, -.4], rim: '#ffb07a' });
      bust(g2, null, 'nevan2', 'night', 540, 1220 - Math.abs(Math.sin(st(t) * 4)) * 60, 1.4, { expr: 'grin', look: [0, -.2], blink: blink(tt(t), 1), light: [0, -1], rim: '#ffd890' }); });   // tossed up and caught
    return { post: { tint: [.99, .98, 1.03] } };
  },
  aus(t, g, e) {
    const [a] = R_('aus'), cut = a + 2.4;
    if (t < cut) { plane(g, e, t, a, '#4aa8f0', '#d8f0ff'); yearCard(g, e, t, a, '2023', 'HELLO, AUSTRALIA'); return { post: {} }; }
    const u = seg(t, cut, R_('aus')[1]), cam = { z: lerp(1, 1.08, u), y: 1000 }; show(g, e, A.aus, cam);
    inCam(g, cam, A.aus, g2 => {
      bust(g2, null, 'ilu', 'day', 270, 1340, 1.7, { expr: 'grin', look: [.5, -.2], blink: blink(tt(t), 3), light: [1, -1] });
      bust(g2, null, 'ann', 'day', 800, 1360, 1.65, { mirror: true, expr: 'grin', look: [.5, -.2], blink: blink(tt(t), 6), light: [-1, -1] });
      bust(g2, null, 'nevan3', 'day', 540, 1500 + bob(t, 10, 9), 1.35, { expr: 'grin', look: [0, -.3], blink: blink(tt(t), 1), light: [0, -1] }); });
    return { post: { expo: 1.05, sat: 1.08 } };
  },
  nevaya(t, g, e) {
    const [a] = R_('nevaya'), u = U('nevaya', t), cam = { z: lerp(1, 1.12, ss(u)), y: 980 }; show(g, e, A.nursery, cam);
    inCam(g, cam, A.nursery, g2 => {
      bust(g2, null, 'nevan3', 'warm', 540, 900, 2.0, { expr: u > .5 ? 'grin' : 'shock', E: u > .5 ? {} : { mouth: 'smileopen' }, look: [0, .9], blink: blink(tt(t), 2), light: [0, -1] });
      baby(g2, pal('nevaya', 'warm'), 540, 1340, 1.35, { blanket: ['#f8b8d0', '#d888a8', '#6a2a44'], smile: true }); });
    for (let i = 0; i < 5; i++) { const ph = ((t - a) * .5 + i / 5) % 1; heart(g, 300 + i * 120, 1200 - ph * 700, 1.4, rgba('#ff6a9a', Math.sin(ph * Math.PI) * .9)); }
    yearCard(g, e, t, a, '07 · 01 · 2024', 'BIG BROTHER!');
    return { post: { tint: [1.04, .98, 1.0] } };
  },
  rwed(t, g, e) {
    const [a] = R_('rwed'), u = U('rwed', t), kid = t > a + 4.6;
    if (!kid) { const cam = { z: lerp(1, 1.06, u), y: 980 }; show(g, e, A.wed2, cam); inCam(g, cam, A.wed2, g2 => {
      bust(g2, null, 'raymondGroom', 'warm', 380, 1080 + bob(t, 3), 1.9, { expr: 'grin', look: [.6, -.1], blink: blink(tt(t), 2), light: [1, -.8] });
      bust(g2, null, 'anilaBride', 'warm', 700, 1110 + bob(t + 1, 3), 1.8, { mirror: true, expr: 'smile', look: [.6, -.1], blink: blink(tt(t), 4), light: [-1, -.8] }); });
      yearCard(g, e, t, a, '2025', 'RAYMOND ♥ ANILA'); }
    else { show(g, e, A.wed2, { z: 1.3, y: 900 }); const sway = Math.sin(st(t, 8) * 4) * .08;
      bust(g, e, 'nevanBow', 'warm', 540, 1060, 2.6, { expr: 'grin', look: [0, 0], blink: blink(tt(t), 2), light: [0, -1], rot: sway });
      for (let i = 0; i < 8; i++) { const ph = ((t - a) * .7 + i / 8) % 1; g.fillStyle = rgba('#ffe080', Math.sin(ph * Math.PI)); star(g, 540 + Math.cos(i * 2.1) * 400, 700 + Math.sin(i * 1.3) * 300, 14 + ph * 10); } }
    confetti(g, e, t, 50, 3, .8);
    return { post: { tint: [1.04, .97, .94] } };
  },
  calls(t, g, e) {
    const [a] = R_('calls'); vgrad(g, 0, 0, W, H, [[0, '#14182a'], [1, '#0a0c16']]);
    const tiles = [['KERALA', A.room, [['pappa', 'warm', 150], ['mummy', 'warm', 380]]], ['SINGAPORE', A.sg, [['reynold', 'night', 250]]], ['AUSTRALIA', A.aus, [['iluWhite', 'day', 130], ['nevaya', 'day', 290], ['nevan3', 'day', 420]]], ['RAYMOND & ANILA', A.wed2, [['raymond', 'warm', 150], ['anila', 'warm', 380]]]];
    tiles.forEach(([lab, P, ppl], i) => { const x0 = 40 + (i % 2) * 510, y0 = 160 + Math.floor(i / 2) * 640, w = 490, h = 620, k = eo(seg(t, a + .2 + i * .4, a + .6 + i * .4)); if (k <= 0) return;
      g.save(); g.globalAlpha = k; g.beginPath(); g.roundRect(x0, y0, w, h, 26); g.clip(); g.drawImage(P.c, 200, 600, 700, 900, x0, y0, w, h);
      ppl.forEach(([who, li, px], j) => bust(g, null, who, li, x0 + px, y0 + 420 + (who.startsWith('nev') ? 60 : 0) + bob(t + i + j, 3), who.startsWith('nev') ? .95 : 1.1, { expr: 'grin', mirror: px > w / 2, look: [0, 0], blink: blink(tt(t), i * 3 + j) }));
      g.fillStyle = rgba('#000000', .45); g.fillRect(x0, y0 + h - 70, w, 70); g.fillStyle = '#ffffff'; g.font = '700 36px "Barlow SC"'; g.textAlign = 'left'; g.fillText(lab + '  ♥', x0 + 22, y0 + h - 24); g.restore();
      g.strokeStyle = '#3aee8a'; g.lineWidth = 5; g.beginPath(); g.roundRect(x0, y0, w, h, 26); g.stroke(); });
    g.fillStyle = '#e8402a'; g.beginPath(); g.arc(540, 1530, 50, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.font = '700 40px "Barlow SC"'; g.textAlign = 'center'; g.fillText('FAMILY CALL  ♥', 540, 120);
    return { post: {}, sub: { top: 1600 } };
  },
  xmas(t, g, e) {
    const [a] = R_('xmas'), u = U('xmas', t), cam = { z: lerp(1.04, 1.0, u), y: 960 }; show(g, e, A.door, cam);
    inCam(g, cam, A.door, g2 => {   // the family selfie at the door: three rows
      const back = [['pappa', 300], ['mummy', 540], ['iluWhite', 790]], mid = [['reynoldWhite', 150], ['annRed', 420], ['anilaRed', 930]], front = [['raymondGlass', 260], ['nevayaRed', 600], ['nevan3', 800]];
      back.forEach(([w, x], i) => bust(g2, null, w, 'day', x, 900, 1.05, { expr: 'grin', mirror: x > 540, look: [0, 0], blink: blink(tt(t), i + 1) }));
      mid.forEach(([w, x], i) => bust(g2, null, w, 'day', x, 1110, 1.15, { expr: 'grin', mirror: x > 540, look: [0, 0], blink: blink(tt(t), i + 5) }));
      front.forEach(([w, x], i) => bust(g2, null, w, 'day', x, w.startsWith('nev') ? 1380 : 1330, w.startsWith('nev') ? .95 : 1.3, { expr: 'grin', mirror: x > 540, look: [0, 0], blink: blink(tt(t), i + 9) })); });
    if (t > a + 3.4 && t < a + 3.6) { g.save(); g.fillStyle = rgba('#ffffff', .85); g.fillRect(0, 0, W, H); g.restore(); }   // camera flash
    for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = ((hash(i * 5) * H + (t - a) * 90) % H); g.fillStyle = rgba('#ffffff', .8); g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); }
    return { post: { tint: [1.02, .99, .97] } };
  },
  roar(t, g, e) {
    const [a] = R_('roar'), r = t >= HT.roar, cam = { z: r ? 1.25 : lerp(1, 1.08, U('roar', t)), y: 1000 }; show(g, e, A.wall, cam);
    if (r) speedLines(g, Math.floor(t * 12), { type: 'radial', cx: 620, cy: 820, col: '#6a8a5a', n: 100, a: .5 * (1 - seg(t, HT.roar + .8, HT.roar + 1.6)) });
    inCam(g, cam, A.wall, g2 => {
      bust(g2, null, 'nevayaHood', 'day', 330, 1180, 1.35, { expr: r ? 'grin' : 'smile', look: [.8, -.3], blink: blink(tt(t), 4) });
      bust(g2, null, 'nevanDino', 'day', 680, 1080 - (r ? 30 : 0), 1.75, { mirror: true, expr: r ? 'angry' : 'grin', E: r ? { mouth: 'shout', brow: [4, -6, 1] } : {}, look: [.3, 0], blink: r ? false : blink(tt(t), 2), rot: r ? Math.sin(st(t, 24) * 30) * .03 : 0 }); });
    if (r) { g.save(); g.translate(Math.sin(st(t, 24) * 40) * 6, 0); chrome(g, e, 'ROARR!!', W / 2, 520, 170, { cols: [[0, '#e8ffd8'], [.46, '#ffffff'], [.5, '#1a4a14'], [.7, '#6aaa4a'], [.9, '#c8f06a'], [1, '#fff08a']], neon: '#3aff6a' }); g.restore(); }
    if (t >= HT.roar && t < HT.roar + 2 / 24) { g.save(); g.globalCompositeOperation = 'difference'; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); }
    return { post: { expo: 1.05, sat: 1.06 } };
  },
  school(t, g, e) {
    const [a] = R_('school'), u = U('school', t), cam = { z: lerp(1, 1.1, ss(u)), y: lerp(1000, 940, u) }; show(g, e, A.wall, cam);
    inCam(g, cam, A.wall, g2 => {
      bust(g2, null, 'nevaya', 'day', 330, 1260, 1.25, { expr: 'grin', look: [.8, -.8], blink: blink(tt(t), 4) });
      bust(g2, null, 'nevanSchool', 'day', 660, 1100, 1.8, { mirror: true, expr: 'grin', look: [0, 0], blink: blink(tt(t), 1) });
      cel(g2, [[820, 1320], [940, 1320], [960, 1560], [800, 1560]], { f: '#1a5a2a', s: '#0e3a1a', so: [-10, 0], h: '#3a8a4a', ho: [5, 0], l: '#06200c', lw: 3 }); });   // school bag
    yearCard(g, e, t, a, '2026', 'FIRST DAY OF SCHOOL');
    for (let i = 0; i < 6; i++) { const ph = ((t - a) * .6 + i / 6) % 1; g.fillStyle = rgba('#ffd23a', Math.sin(ph * Math.PI)); star(g, 200 + i * 140, 700 - ph * 300, 18); }
    return { post: { expo: 1.05, sat: 1.06 } };
  },
  bday(t, g, e) {
    const [a] = R_('bday'), lit = t < HT.blow, wide = t > HT.blow - 1.4, u = U('bday', t);
    const cam = wide ? { z: lerp(1.0, 1.06, seg(t, HT.blow, HT.hbEnd)), y: 960 } : { z: lerp(1.5, 1.3, seg(t, a, HT.blow - 1.4)), y: 1100 };
    show(g, e, A.party, cam);
    inCam(g, cam, A.party, g2 => {
      if (wide) { const row = [['pappa', 120], ['mummy', 300], ['iluWhite', 780], ['ann', 960]], row2 = [['reynoldWhite', 190], ['raymond', 440], ['anila', 640], ['nevaya', 890]];
        row.forEach(([w, x], i) => bust(g2, null, w, 'warm', x, 900 + bob(t + i, 4, 8), 1.15, { expr: 'grin', mirror: x > 540, look: [x > 540 ? .6 : .6, .3], blink: blink(tt(t), i + 1) }));
        row2.forEach(([w, x], i) => bust(g2, null, w, 'warm', x, 1060 + bob(t + i + 3, 4, 8), w === 'nevaya' ? .95 : 1.2, { expr: 'grin', mirror: x > 540, look: [.6, .3], blink: blink(tt(t), i + 5) })); }
      bust(g2, null, 'nevanParty', 'warm', 540, 1120 + (wide ? bob(t, 6, 10) : 0), wide ? 1.5 : 1.9, { expr: lit && t > HT.blow - 1 ? 'shock' : 'grin', E: lit && t > HT.blow - 1 ? { mouth: 'oh' } : {}, look: [0, wide ? 0 : .8], blink: blink(tt(t), 2), light: [0, 1], rim: '#ffd890' });
      cake(g2, e, 540, 1520, 1.25, 6, t, !lit); });
    if (t > HT.blow && t < HT.blow + 2 / 24) { g.save(); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.restore(); }
    if (!lit) { confetti(g, e, t, 140, 7); const k = seg(t, HT.blow + .3, HT.blow + 1.2);
      if (k > 0) { const n = Math.min(14, Math.floor((t - HT.blow - .3) * 14)); chrome(g, e, 'HAPPY BIRTHDAY'.slice(0, n), W / 2, 330, 88, PINK); chrome(g, e, 'NEVAN!', W / 2, 520, 180, GOLD); g.save(); g.globalAlpha = seg(t, HT.blow + 1.2, HT.blow + 1.6); g.font = 'italic 900 64px Kanit'; g.textAlign = 'center'; g.fillStyle = '#fff4c0'; g.strokeStyle = '#1a0e20'; g.lineWidth = 10; g.lineJoin = 'round'; g.strokeText('YOU ARE 6 TODAY', W / 2, 620); g.fillText('YOU ARE 6 TODAY', W / 2, 620); g.restore(); } }
    return { post: { expo: 1.05, sat: 1.08, tint: [1.04, .98, .94] }, sub: { top: wide ? 1700 : undefined } };
  },
  end(t, g, e) {
    const [a] = R_('end'), u = U('end', t); show(g, e, A.sky, { z: 1, y: 960 });
    g.fillStyle = '#fff8d8'; star(g, 540, 360, 40); e.fillStyle = '#ffe890'; star(e, 540, 360, 60); flare(e, 540, 360, .8, '#ffe8a0');
    const names = ['With love from', 'Pappa & Mummy', 'Ilu & Ann Leethu', 'Raymond & Anila', 'Reynold', 'and your little sister Nevaya'];
    names.forEach((s, i) => { const k = seg(t, a + .3 + i * .5, a + .8 + i * .5); if (k <= 0) return; g.save(); g.globalAlpha = k; g.textAlign = 'center'; g.font = i === 0 ? 'italic 600 46px "Barlow SC"' : '700 58px "Barlow SC"'; g.fillStyle = i === 0 ? '#c8d0ff' : '#fff4d0'; g.fillText(s, W / 2, 640 + i * 96); g.restore(); });
    if (t > a + 3.8) { const k = seg(t, a + 3.8, a + 4.4); g.save(); g.globalAlpha = k; chrome(g, e, '05 · 12 · 2026', W / 2, 1320, 90, GOLD); g.restore(); }
    for (let i = 0; i < 4; i++) heart(g, 240 + i * 200, 1480 + Math.sin(st(t) * 3 + i) * 14, 1.6, rgba('#ff6a9a', seg(t, a + 4.4, a + 5)));
    return { post: { expo: 1.03 }, sub: { hide: true } };
  },
};
function plane(g, e, t, a, c0, c1) {   // little jet across a big sky (side tracking)
  vgrad(g, 0, 0, W, H, [[0, c0], [1, c1]]); const k = seg(t, a, a + 2.2);
  for (let i = 0; i < 6; i++) { const x = ((hash(i) * W * 1.6 - k * 1400 * (1 + i % 2)) % (W * 1.6) + W * 1.6) % (W * 1.6) - 200, y = 300 + hash(i * 3) * 1200; airbrush(g, x, y, 200, 60, '#ffffff', .8, .6); }
  const x = lerp(-200, W + 200, k), y = lerp(1100, 800, k); g.save(); g.translate(x, y); g.rotate(-.12);
  cel(g, [[-180, -10], [150, -24], [200, 0], [150, 24], [-180, 14]], { f: '#f4f6fa', s: '#b8c0d0', so: [0, 8], l: '#3a4458', lw: 3 }); cel(g, poly([[-30, 0], [40, 0], [-60, 110], [-100, 110]]), { f: '#d8dce6', l: '#3a4458', lw: 3 }); cel(g, poly([[-150, -8], [-120, -8], [-170, -80], [-190, -80]]), { f: '#e8402a', l: '#3a0a04', lw: 3 });
  for (let i = 0; i < 6; i++) { g.fillStyle = '#3a6ab0'; g.beginPath(); g.arc(-60 + i * 34, -6, 7, 0, TAU); g.fill(); } g.restore();
  g.save(); g.strokeStyle = rgba('#ffffff', .7); g.lineWidth = 10; g.beginPath(); g.moveTo(x - 180, y + 20); g.lineTo(x - 900, y + 120); g.stroke(); g.restore();
}
function cake(g, e, x, y, s, n, t, out = false) {   // a two-tier cake with n candles
  g.save(); g.translate(x, y); g.scale(s, s);
  rect(g, -220, 40, 440, 160, { f: '#f8e4c8', s: '#d8bc98', so: [-14, 0], l: '#6a4a2a', lw: 3 }); rect(g, -150, -80, 300, 130, { f: '#f8b8d0', s: '#d888a8', so: [-12, 0], l: '#6a2a44', lw: 3 });
  for (let i = 0; i < 9; i++) { const d = new Path2D(); d.ellipse(-200 + i * 50, 46, 26, 18, 0, 0, Math.PI); cel(g, d, { f: '#ffffff', l: '#a8a0a0', lw: 1.4 }); }
  for (let i = 0; i < 6; i++) { const b = new Path2D(); b.arc(-130 + i * 52, -10, 8, 0, TAU); cel(g, b, { f: ['#ff5a5a', '#3ac8f0', '#ffd23a'][i % 3], l: '#2a1a1a', lw: 1 }); }
  for (let i = 0; i < n; i++) { const cx = n === 1 ? 0 : -110 + i * (220 / (n - 1)); rect(g, cx - 8, -150, 16, 70, { f: ['#3ac8f0', '#ffd23a', '#ff5a8a', '#7ae05a', '#c86af0', '#ff8a3a'][i % 6], l: '#2a1a2a', lw: 1.6 });
    if (!out) { const fl = 1 + Math.sin(st(t, 12) * 9 + i) * .15; g.fillStyle = '#ffe060'; g.beginPath(); g.ellipse(cx, -168, 9, 16 * fl, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, -164, 4, 7, 0, 0, TAU); g.fill(); }
    else { g.strokeStyle = rgba('#d8d8e0', .6); g.lineWidth = 4; g.beginPath(); g.moveTo(cx, -156); g.quadraticCurveTo(cx + 20, -200, cx - 10, -250 - Math.sin(st(t) * 4 + i) * 10); g.stroke(); } }
  g.restore();
  if (e && !out) for (let i = 0; i < n; i++) { const cx = x + (n === 1 ? 0 : -110 + i * (220 / (n - 1))) * s; glow(null, e, cx, y - 168 * s, 70 * s, '#ffc040', .9); }
}

export function frame(t, g, e) {
  const i = T.shotAt(t), id = T.SHOTS[i][0];
  return SH[id](t, g, e) || {};
}
