# Nevan turns 6 — original score + narration mix.  usage: LIB=<library> python score.py  ->  out/mix.wav
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB', '/home/user/lemomo-ai/lemo-opuscar'); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, add, limit, compress, noise, bp, lp, hp, click, whoosh, thump, ding, t_
DUR = 149.0; N = int(DUR * SR) + SR; S.seed(6); rng = np.random.default_rng(6)
SH = dict(intro=0, wedding=7.2, birth=16.4, grand=25.6, sgcall=32.0, sing=39.2, aus=49.4, nevaya=60.4, rwed=69.8, calls=80.4, xmas=90.2, roar=96.6, school=105.0, bday=112.6, end=141.0)
LINES = {'n01': 1.2, 'n02': 7.8, 'n03': 17.0, 'n04': 26.0, 'n05': 32.4, 'n06': 39.8, 'n07': 50.0, 'n08': 61.0, 'n09': 70.4, 'n10': 81.0, 'n11': 90.8, 'n12': 97.2, 'n13': 105.6, 'n14': 114.6}
ROAR, BLOW, HB = 103.5, 124.6, 125.6
m = []
def N_(t, inst, p, d, v, pan=0., g=1.):
    if 0 <= t < DUR: m.append((t, inst, p, d, v, pan, g))
def chord(t, inst, ps, d, v, g=.5, spread=.5):
    for k, p in enumerate(ps): N_(t, inst, p, d, v, -spread / 2 + spread * k / max(1, len(ps) - 1), g)
CH = {'G': ['G3', 'B3', 'D4'], 'D': ['F#3', 'A3', 'D4'], 'C': ['G3', 'C4', 'E4'], 'Em': ['G3', 'B3', 'E4'], 'Am': ['A3', 'C4', 'E4'], 'B7': ['F#3', 'A3', 'D#4']}
BASS = {'G': 'G2', 'D': 'D2', 'C': 'C2', 'Em': 'E2', 'Am': 'A2', 'B7': 'B1'}

# —— intro: a harp opening, the falling star ——
for i, p in enumerate(['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'G5']): N_(.3 + i * .22, 'harp', p, 2.5, .45, -.4 + i * .12, .55)
for i, p in enumerate(['D6', 'B5', 'G5', 'D5']): N_(2.2 + i * .1, 'glockenspiel', p, 1, .35, .3, .4)
chord(.2, 'violins', ['G4', 'B4', 'D5'], 6.6, .22, .3); N_(.2, 'cellos', 'G2', 6.6, .25, 0, .35)
N_(4.2, 'tubular_bells', 'G4', 3, .4, 0, .4)

# —— the lullaby (3/4, G major) under the wedding, the birth and Pappa & Mummy ——
LUL = [('B4', 2), ('A4', .5), ('G4', .5), ('D5', 3), ('C5', 1), ('B4', 1), ('A4', 1), ('G4', 3), ('E4', 1), ('F#4', 1), ('G4', 1), ('A4', 1), ('B4', 1), ('C5', 1), ('B4', 1), ('A4', 1), ('G4', 1), ('A4', 3)]
LUL2 = LUL[:-1] + [('G4', 3)]
def lullaby(t0, t1, lead='piano', beat=60 / 84, v=.45, box=False):
    t = t0; prog = ['G', 'D', 'C', 'G', 'C', 'D', 'Em', 'D', 'G', 'D', 'C', 'G', 'Em', 'C', 'D', 'G']; bar = 0
    while t < t1 - .1:
        c = prog[bar % len(prog)]
        N_(t, 'contrabass_pizz' if box else 'cellos', BASS[c], 3 * beat if not box else .6, .35, 0, .45)
        for k in range(3): N_(t + k * beat, 'harp', CH[c][k], 1.6, .3, -.3 + k * .3, .4)
        if not box: chord(t, 'violas', CH[c], 3 * beat * 1.02, .16, .26)
        bar += 1; t += 3 * beat
    t = t0
    for rep in range(4):
        for p, b in (LUL if rep % 2 == 0 else LUL2):
            if t >= t1 - .2: return
            N_(t, lead, p, b * beat * 1.05, v, .1, .6)
            if box: N_(t, 'glockenspiel', p.replace('4', '5'), .8, v * .55, .2, .4)
            t += b * beat
lullaby(SH['wedding'] + .2, SH['sgcall'] - .2, 'flute', v=.4)
for i, p in enumerate(['G5', 'B5', 'D6', 'G6']): N_(SH['birth'] + .4 + i * .15, 'glockenspiel', p, 1.4, .3, .2, .35)   # the arrival twinkle
lullaby(SH['sgcall'], SH['sing'] - .1, 'glockenspiel', v=.4, box=True)

# —— the journey (4/4, 104 bpm): ukulele, marimba, pizz bass, light kit ——
JB = 60 / 104
JMEL = [('D5', 1), ('B4', .5), ('D5', .5), ('E5', 1), ('D5', 1), ('B4', 1.5), ('A4', .5), ('G4', 2), ('A4', 1), ('B4', .5), ('D5', .5), ('E5', 1), ('G5', 1), ('F#5', 2), ('D5', 2),
        ('E5', 1), ('D5', .5), ('B4', .5), ('A4', 1), ('B4', 1), ('G4', 1.5), ('E4', .5), ('D4', 2), ('E4', 1), ('G4', 1), ('A4', 1), ('B4', 1), ('G4', 4)]
def journey(t0, t1, drums=True, mel='marimba', v=.42, prog=('G', 'D', 'Em', 'C')):
    t = t0; bar = 0
    while t < t1 - .1:
        c = prog[bar % len(prog)]
        for k in range(8):
            tt = t + k * JB / 2
            if tt >= t1: break
            if k in (0, 3, 4, 6): chord(tt, 'ukulele', CH[c], .4, .36 if k in (0, 4) else .26, .45, .4)
            if k in (0, 4): N_(tt, 'contrabass_pizz', BASS[c], .5, .5, 0, .7)
            if k == 6: N_(tt, 'contrabass_pizz', BASS[c].replace('2', '3'), .4, .36, 0, .6)
            if drums:
                if k in (0, 4): N_(tt, 'bass_drum', None, None, .42, 0, .5)
                if k in (2, 6): N_(tt, 'snare', None, None, .26, 0, .4)
        bar += 1; t += 4 * JB
    t = t0 + 4 * JB
    while t < t1 - 1:
        for p, b in JMEL:
            if t >= t1 - .3: return
            N_(t, mel, p, b * JB, v, .15, .55); t += b * JB
for a, b in [(SH['sing'] + .1, SH['sing'] + 3.2)]: chord(a, 'piano', ['G4', 'B4', 'D5'], 1.6, .3, .45)                   # the first-birthday cake
for i, p in enumerate(['G4', 'B4', 'D5', 'G5']): N_(SH['sing'] + .3 + i * .3, 'glockenspiel', p, .8, .35, 0, .4)
journey(SH['sing'] + 3.2, SH['nevaya'] - .1)
lullaby(SH['nevaya'], SH['rwed'] - .1, 'glockenspiel', v=.42, box=True)                                                # baby sister: the music box
journey(SH['rwed'], SH['calls'] - .1, mel='flute', v=.38)
for k in range(4): N_(SH['rwed'] + 4.6 + k * .12, 'trumpet_stac', ['G4', 'B4', 'D5', 'G5'][k], .3, .35, 0, .45)        # the little gentleman's entrance

# —— one family on one screen, and Christmas ——
XB = 60 / 92
for i, c in enumerate(['G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D', 'G', 'C', 'D', 'G']):
    t = SH['calls'] + i * 4 * XB
    if t >= SH['roar'] - .2: break
    chord(t, 'violins', [p.replace('3', '4').replace('4', '5', 1) if False else p for p in CH[c]], 4 * XB * 1.02, .2, .35); N_(t, 'cellos', BASS[c], 4 * XB, .3, 0, .45)
    for k in range(4): N_(t + k * XB, 'harp', CH[c][k % 3].replace('3', '4'), 1.2, .25, .2, .35)
    if t >= SH['xmas']:
        for k in range(8): N_(t + k * XB / 2, 'hand_chimes', CH[c][k % 3].replace('3', '5').replace('4', '5'), .5, .22, .3, .3)
lullaby(SH['calls'] + 4 * XB, SH['xmas'] - .2, 'oboe', beat=XB, v=.32)

# —— ROAR: a creeping dinosaur, then the hit ——
for i in range(12):
    t = SH['roar'] + .3 + i * .42
    if t >= ROAR - .1: break
    N_(t, 'tuba_stac', ['E2', 'G2', 'E2', 'B1'][i % 4], .3, .5, 0, .6); N_(t + .21, 'bassoon_stac', ['E3', 'G3', 'A3', 'B3'][i % 4], .2, .4, .2, .5)
N_(ROAR, 'timpani', 'E2', 2, .9, 0, .9); N_(ROAR, 'crash', None, None, .6, 0, .6); N_(ROAR, 'gran_cassa', None, None, .8, 0, .7); chord(ROAR, 'horn', ['E3', 'B3', 'E4'], 1.4, .55, .6)

# —— first day of school: a little march ——
MB = 60 / 116
for i in range(14):
    t = SH['school'] + i * 2 * MB
    if t >= SH['bday'] - .2: break
    c = ['G', 'D', 'G', 'C', 'G', 'D', 'G', 'G'][i % 8]
    N_(t, 'contrabass_pizz', BASS[c], .4, .45, 0, .6); N_(t + MB, 'contrabass_pizz', BASS[c].replace('2', '3'), .3, .3, 0, .5)
    chord(t, 'ukulele', CH[c], .3, .3, .4); chord(t + MB, 'ukulele', CH[c], .3, .24, .4)
    N_(t, 'snare', None, None, .22, 0, .35); N_(t + MB, 'snare', None, None, .16, 0, .3)
MARCH = [('G5', .5), ('G5', .5), ('A5', .5), ('B5', .5), ('G5', 1), ('D5', 1), ('E5', .5), ('F#5', .5), ('G5', .5), ('A5', .5), ('B5', 2)]
t = SH['school'] + 2 * MB
for rep in range(3):
    for p, b in MARCH:
        if t < SH['bday'] - .3: N_(t, 'piccolo', p, b * MB, .32, .1, .4)
        t += b * MB

# —— the birthday: strings rise under "today, our little star turns six", candles out, Happy Birthday ——
chord(SH['bday'] + .2, 'violins', ['G4', 'B4', 'D5'], 6, .22, .35); chord(SH['bday'] + 6.2, 'violins', ['A4', 'C5', 'E5'], 6, .26, .35)
N_(SH['bday'] + .2, 'cellos', 'G2', 6, .3, 0, .45); N_(SH['bday'] + 6.2, 'cellos', 'A2', 6, .32, 0, .45)
for i in range(16): N_(SH['bday'] + .4 + i * .7, 'harp', ['G4', 'B4', 'D5', 'G5', 'D5', 'B4', 'A4', 'C5'][i % 8], 1.4, .26, .2, .35)
N_(BLOW - .4, 'sus_cymbal', None, None, .45, 0, .45); N_(BLOW, 'crash', None, None, .55, 0, .55)
for i, p in enumerate(['G5', 'B5', 'D6', 'G6', 'B6']): N_(BLOW + i * .08, 'glockenspiel', p, 1.2, .4, .3, .45)
HBB = (HB_END := 140.4 - HB) / 25
HBM = [('D4', .75), ('D4', .25), ('E4', 1), ('D4', 1), ('G4', 1), ('F#4', 2), ('D4', .75), ('D4', .25), ('E4', 1), ('D4', 1), ('A4', 1), ('G4', 2),
       ('D4', .75), ('D4', .25), ('D5', 1), ('B4', 1), ('G4', 1), ('F#4', 1), ('E4', 2), ('C5', .75), ('C5', .25), ('B4', 1), ('G4', 1), ('A4', 1), ('G4', 3)]
HBC = [('G', 3), ('D', 3), ('D', 3), ('G', 3), ('G', 3), ('C', 3), ('G', 1.5), ('D', 1.5), ('G', 3)]   # chords per bar from the pickup
t = HB
for p, b in HBM:
    for inst, oc, vv in [('piano', 0, .5), ('glockenspiel', 1, .32), ('violins', 1, .22)]:
        q = p[:-1] + str(int(p[-1]) + oc); N_(t, inst, q, b * HBB * 1.05, vv, .1, .55)
    t += b * HBB
t = HB + HBB
for c, bb in HBC:
    for k in range(int(bb)):
        tt = t + k * HBB
        N_(tt, 'contrabass_pizz' if k else 'cellos', BASS[c], HBB, .4 if k == 0 else .3, 0, .55); chord(tt, 'ukulele', CH[c], .4, .3 if k == 0 else .2, .4)
        if k == 0: N_(tt, 'bass_drum', None, None, .35, 0, .45)
        else: N_(tt, 'snare', None, None, .18, 0, .3)
    t += bb * HBB
chord(HB_END := 140.4, 'violins', ['G4', 'B4', 'D5', 'G5'], 4, .3, .4); N_(140.4, 'cellos', 'G2', 4, .35, 0, .5); N_(140.4, 'crash', None, None, .4, 0, .4)
# —— the end card: the lullaby on the music box, softly ——
lullaby(SH['end'] + .6, DUR - 1.2, 'glockenspiel', v=.32, box=True)

S.ensure(sorted({e[1] for e in m}))
music = S.room(S.render(m, dur=N / SR, master=False).astype(np.float32), size=.6, mix=.24)
music *= 10 ** (-23 / 20) / (np.sqrt(np.mean(music ** 2)) + 1e-9)                       # music sits ~5 dB under the narration
lift = np.ones(N, np.float32); i0, i1 = int((BLOW - .5) * SR), int(141 * SR); lift[i0:i1] = 10 ** (4 / 20); lift = np.convolve(lift, np.ones(int(.3 * SR)) / int(.3 * SR), 'same'); music *= lift[:, None]   # the finale sings out

# —— sound design ——
fx = np.zeros((N, 2), np.float32)
add(fx, ding(1.0), 2.6, .25); add(fx, whoosh(1.2), .6, .2)
for t0 in [SH['sing'] + 3.2, SH['aus']]: add(fx, (lp(noise(2.2), 900) * np.sin(np.linspace(0, np.pi, int(2.2 * SR)))).astype(np.float32), t0, .35)   # the plane passing
add(fx, click(2.8, .9), SH['xmas'] + 3.4, .4)                                                                                                    # selfie
add(fx, whoosh(.6), BLOW - .1, .45); add(fx, thump(.35, 90), BLOW, .4)
for k in range(6): add(fx, click(1.2 + k * .3, .5), BLOW + .05 + k * .03, .25, (k - 2.5) * .25)                                                   # party poppers
for i in range(10): add(fx, (bp(noise(.25), 800, 3000) * np.exp(-np.linspace(0, 6, int(.25 * SR)))).astype(np.float32), 130 + i * 1.03, .06, (i % 2 - .5))   # clapping-ish

# —— narration ——
voice = np.zeros((N, 2), np.float32); duck = np.zeros(N)
for k, t0 in LINES.items():
    x, sr = sf.read(f'{HERE}/voice/{k}.wav', dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR:
        import soxr; x = soxr.resample(x, sr, SR).astype(np.float32)
    x = compress(x / (np.abs(x).max() + 1e-9), thr=.3, ratio=3.); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * .12
    add(voice, x, t0, 1., 0.); duck[int((t0 - .2) * SR):int((t0 + len(x) / SR + .3) * SR)] = 1
k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same'); g = (1 - duck * (1 - 10 ** (-9 / 20)))[:, None].astype(np.float32)
mix = music * g + fx * (1 - duck[:, None] * .3) + voice
mix = mix[:int(DUR * SR)]; fo = int(2.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = limit(mix.astype(np.float32), .9); os.makedirs(f'{HERE}/out', exist_ok=True)
sf.write(f'{HERE}/out/mix.wav', mix, SR); sf.write(f'{HERE}/out/music-only.wav', limit((music + fx)[:int(DUR * SR)].astype(np.float32), .9), SR)
print('ok', DUR, sorted({e[1] for e in m}))
