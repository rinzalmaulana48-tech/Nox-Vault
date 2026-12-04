"""Audio v2 Capone: 3 musik latar dari pengguna (assets/music) + SFX sintesis, mix dengan VO.
Pemakaian:  python3 tools/make_audio_capone2.py --vo public/vo.wav --out audio2/ --dur 599.3
Peta musik: Speakeasy Shadows 0-178.9 | Prohibition Swing 178.4-354.3 | Speakeasy (mulai detik 52.5) 354.3-465.6 |
Cellblock Echoes 465.0-599.3. Crossfade 1.5-2 dtk, musik di-duck 70% saat VO (sama seperti v1), master -14 LUFS.
SFX otomatis dibaca dari src/v2/s*.tsx (Stamp, Cross, Newspaper, FlashW, LocTag, NameTitle, Word, Arrow, Bubble)."""
import argparse, subprocess, os, re, glob
import numpy as np
from scipy import signal
from scipy.io import wavfile

ap = argparse.ArgumentParser()
ap.add_argument('--vo', required=True); ap.add_argument('--out', default='audio/'); ap.add_argument('--dur', type=float, required=True)
ap.add_argument('--root', default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
args = ap.parse_args()
SR = 44100
DUR = args.dur
N = int(SR * DUR)
rng = np.random.default_rng(7)
OUT = args.out.rstrip('/') + '/'
os.makedirs(OUT, exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', args.vo, '-ar', '44100', '-ac', '1', '-c:a', 'pcm_s16le', OUT + 'vo44.wav'], check=True)

def t_arr(d): return np.arange(int(SR * d)) / SR
def place(buf, x, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf) or i < 0: return
    x = x[: len(buf) - i]
    if x.ndim == 1 and buf.ndim == 2: x = np.stack([x, x], 1)
    buf[i:i + len(x)] += (x * gain).astype(buf.dtype)
def env(n, a=0.01, r=0.2, curve=1.0):
    e = np.ones(n); na, nr = max(1, min(n, int(a * SR))), max(1, min(n, int(r * SR)))
    e[:na] = np.linspace(0, 1, na) ** curve; e[-nr:] *= np.linspace(1, 0, nr) ** curve; return e
def bp(x, lo, hi, order=2): return signal.sosfilt(signal.butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return signal.sosfilt(signal.butter(order, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return signal.sosfilt(signal.butter(order, f, 'highpass', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(SR * d))
def midi(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11}
def nm(s): name, octv = s[:-1], int(s[-1]); return 12 * (octv + 1) + NOTE[name]
def nf(s): return midi(nm(s))
def pan(x, p): return np.stack([x * np.sqrt((1 - p) / 2), x * np.sqrt((1 + p) / 2)], 1)

def reverb(x, secs=2.4, wet=0.3, damp=4000):
    n = int(SR * secs)
    ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n)); ir = lp(ir, damp); ir /= np.sqrt((ir ** 2).sum())
    y = np.stack([signal.oaconvolve(x[:, c], ir if c == 0 else np.roll(ir, 113))[: len(x)] for c in range(2)], 1)
    return (x * (1 - wet) + y * wet * 1.6).astype(np.float32)

# ---------------- instrumen ----------------
def saw(f, d, nh=18, det=0.0):
    t = t_arr(d); y = np.zeros_like(t)
    for k in range(1, nh + 1):
        if f * k > 9000: break
        y += np.sin(2 * np.pi * f * (1 + det) * k * t) / k
    return y
def pad(notes, d, cutoff=1400, a=1.2, r=1.5):
    y = np.zeros(int(SR * d))
    for n in notes:
        f = nf(n)
        for det in (-0.004, 0, 0.0045): y += saw(f, d, nh=10, det=det)
    return lp(y, cutoff, 2) * env(len(y), a, r) / (len(notes) * 3)
def musicbox(f, d=1.6, amp=1.0):
    t = t_arr(d)
    y = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 6) + 0.18 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 9))
    return y * np.exp(-t * 2.6) * env(len(t), 0.003, 0.2) * amp
def bell(f, d=2.5, amp=1.0):
    t = t_arr(d); parts = [(1, 1, 1.8), (2.76, 0.5, 3), (5.4, 0.25, 5), (8.93, 0.12, 7)]
    return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * dcy) for m, a, dcy in parts) * env(len(t), 0.002, 0.3) * amp
def kick(amp=1.0):
    t = t_arr(0.45); f = 48 + 110 * np.exp(-t * 28); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * amp
def brush(amp=1.0, d=0.18):
    t = t_arr(d); return bp(noise(d), 2000, 9000) * np.exp(-t * 16) * env(len(t), 0.01, 0.05) * amp
def snare(amp=1.0):
    t = t_arr(0.25); return (bp(noise(0.25), 1500, 7000) * np.exp(-t * 18) * 0.8 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * 0.5) * amp
def hat(amp=1.0):
    t = t_arr(0.06); return hp(noise(0.06), 7000) * np.exp(-t * 70) * amp
def ride(amp=1.0):
    t = t_arr(0.5); return (hp(noise(0.5), 5000) * np.exp(-t * 9) * 0.5 + sum(np.sin(2 * np.pi * f * t) for f in (3150, 4410, 5230)) * np.exp(-t * 7) * 0.08) * amp
def pluck_bass(f, d=0.5, amp=1.0):
    t = t_arr(d); y = saw(f, d, nh=12)
    y = lp(y, 900) * (0.4 + 0.6 * np.exp(-t * 9)) + lp(y, 300) * 0.5
    return y * np.exp(-t * 3.0) * env(len(t), 0.004, 0.06) * amp
def stab(notes, d=2.2, amp=1.0, cut=2600):
    y = sum(saw(nf(n), d, nh=24) for n in notes) / len(notes); t = t_arr(d)
    return lp(y, cut) * np.exp(-t * 1.6) * env(len(t), 0.004, 0.4) * amp
def brass(notes, d=0.5, amp=1.0):  # stab ala brass jazz (filter terbuka cepat)
    t = t_arr(d); y = sum(saw(nf(n), d, nh=20, det=0.002 * i) for i, n in enumerate(notes)) / len(notes)
    y = lp(y, 2200) * (0.3 + 0.7 * np.minimum(1, t / 0.04)) * np.exp(-t * 2.2)
    return y * env(len(t), 0.02, 0.12) * amp
def pizz(f, amp=1.0):
    t = t_arr(0.35); y = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) + 0.15 * np.sin(2 * np.pi * 3 * f * t)
    return y * np.exp(-t * 14) * env(len(t), 0.002, 0.05) * amp
def piano(f, d=1.4, amp=1.0):
    t = t_arr(d); y = sum((0.6 ** (k - 1)) * np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * t) * np.exp(-t * (1.6 + k * 0.8)) for k in range(1, 7))
    return y * env(len(t), 0.003, 0.25) * amp


# ================= MUSIK (file pengguna) =================
def load_track(name):
    x = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(args.root, 'assets/music', name + '.mp3'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(x, np.float32).reshape(-1, 2).astype(np.float64)
    r = np.sqrt((a ** 2).mean()); return a / (r + 1e-9) * 10 ** (-16 / 20)   # samakan kerasnya tiap lagu
TR = {k: load_track(k) for k in ('speakeasy_shadows', 'prohibition_swing', 'cellblock_echoes')}
music = np.zeros((N, 2))
# (lagu, mulai di video, offset dalam lagu, selesai di video, fade-in, fade-out)
CUES = [('speakeasy_shadows', 0.0, 0.0, 178.9, 0.0, 1.5),
        ('prohibition_swing', 178.4, 0.0, 354.3, 1.5, 1.2),
        ('speakeasy_shadows', 354.0, 52.5, 466.4, 2.0, 1.8),
        ('cellblock_echoes', 465.0, 0.0, DUR, 1.5, 4.0)]
for name, t0, off, t1, fi, fo in CUES:
    tr = TR[name]; i0 = int(t0 * SR); n = min(int((t1 - t0) * SR), len(tr) - int(off * SR), N - i0)
    seg = tr[int(off * SR): int(off * SR) + n].copy(); g = np.ones(n)
    if fi > 0: k = int(fi * SR); g[:k] = np.linspace(0, 1, k)
    if fo > 0: k = int(fo * SR); g[-k:] = np.minimum(g[-k:], np.linspace(1, 0, k))
    music[i0:i0 + n] += seg * g[:, None]
# jeda ajakan komentar & momen hening: musik lebih pelan
tt0 = np.arange(N) / SR
mg = np.ones(N)
for a_, b_, v in ((354.6, 361.6, 0.55), (486.4, 496.6, 0.6), (562.3, 567.6, 0.5)):
    mg[(tt0 > a_) & (tt0 < b_)] = v
mg = lp(mg, 1.5, 1); music *= mg[:, None]

# ================= SFX =================
sfx = np.zeros((N, 2), np.float32)
def whoosh(d, f0, f1, amp, q=0.6):
    x = noise(d); t = t_arr(d); out = np.zeros_like(x); blk = 1024
    for i in range(0, len(x), blk):
        k = i / len(x); fc = f0 * (f1 / f0) ** k; lo, hi = max(40, fc * (1 - q)), min(18000, fc * (1 + q))
        seg = bp(x[max(0, i - 4096):i + blk], lo, hi); out[i:i + blk] = seg[-len(x[i:i + blk]):]
    return out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5 * amp
def rustle(d, amp):
    x = bp(noise(d), 900, 7000); e = np.abs(lp(noise(d), 18)); e /= e.max() + 1e-9
    return x * e * env(len(x), 0.03, 0.15) * amp
def scribble(d, amp):
    x = bp(noise(d), 2200, 6000); t = t_arr(d)
    strokes = (0.5 + 0.5 * np.sin(2 * np.pi * (9 + 3 * np.sin(2 * np.pi * 0.7 * t)) * t)) ** 2
    return x * strokes * env(len(t), 0.05, 0.15) * amp
def metal(d, f, amp):
    t = t_arr(d); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 40) * amp
def creak(d, amp):
    t = t_arr(d); f = 95 + 40 * np.sin(2 * np.pi * 0.6 * t)
    x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * t)))
    return bp(x, 350, 2200) * env(len(t), 0.1, 0.3) * amp
def boom(d=2.0, amp=1.0, f0=38):
    t = t_arr(d); return np.sin(2 * np.pi * np.cumsum(f0 + 90 * np.exp(-t * 9)) / SR) * np.exp(-t * 2.2) * amp
def thump(amp=1.0):  # dentuman teredam (tembakan di luar layar, tanpa realisme)
    t = t_arr(0.35); return (lp(noise(0.35), 500) * np.exp(-t * 22) * 0.8 + np.sin(2 * np.pi * np.cumsum(60 + 80 * np.exp(-t * 30)) / SR) * np.exp(-t * 12)) * amp
def stamp(amp=1.0):
    t = t_arr(0.4); return (boom(0.4, 0.9, 55) + bp(noise(0.4), 300, 3000) * np.exp(-t * 35) * 0.6) * amp
def camflash(amp=1.0):
    t = t_arr(0.5); pop_ = hp(noise(0.5), 1500) * np.exp(-t * 60)
    whine = np.sin(2 * np.pi * np.cumsum(2500 + 3500 * t / 0.5) / SR) * np.exp(-t * 6) * 0.12
    return (pop_ + whine) * amp
def blip(f0=600, f1=950, amp=1.0, d=0.12):
    t = t_arr(d); return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR) * np.exp(-t * 25) * amp
def glass(amp=1.0):
    t = t_arr(0.9); x = hp(noise(0.9), 3000) * np.exp(-t * 14)
    for f in rng.uniform(3000, 8000, 6): x += np.sin(2 * np.pi * f * t) * np.exp(-t * rng.uniform(5, 12)) * 0.15
    return x * amp
def knock(amp=1.0):  # palu hakim / kayu
    t = t_arr(0.25); return (bp(noise(0.25), 500, 2500) * np.exp(-t * 40) + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) * 0.8) * amp
def drip(amp=1.0):
    t = t_arr(0.12); return np.sin(2 * np.pi * np.cumsum(900 + 1400 * t / 0.12) / SR) * np.exp(-t * 40) * amp
def foghorn(d=2.4, amp=1.0):
    t = t_arr(d); x = saw(98, d, nh=14) + saw(104, d, nh=14); return lp(x, 700) * env(len(t), 0.25, 0.6) * amp
def gull(amp=1.0):
    t = t_arr(0.45); f = 1400 + 900 * np.sin(np.pi * t / 0.45); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.05, 0.15) * amp
def waves(d, amp=1.0):
    t = t_arr(d); x = lp(noise(d), 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.12 * t - 1.5)) ** 2; return x * env(len(t), 1.0, 1.0) * amp
def wind(d, amp=1.0): return whoosh(d, 400, 650, 1, 0.8) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t_arr(d))) * amp
def tick(amp=1.0): return metal(0.04, 3400, 1) * amp + hp(noise(0.04), 5000) * np.exp(-t_arr(0.04) * 120) * amp * 0.5
def beep(d=0.12, f=1000, amp=1.0): t = t_arr(d); return np.sin(2 * np.pi * f * t) * env(len(t), 0.005, 0.02) * amp
def train(d, amp=1.0):
    t = t_arr(d); ch = bp(noise(d), 200, 1500) * (0.3 + 0.7 * (np.sin(2 * np.pi * 3.2 * t) > 0.6)); return ch * env(len(t), 0.3, 0.4) * amp
def whistle(d=1.2, amp=1.0):
    t = t_arr(d); return (np.sin(2 * np.pi * 740 * t) + np.sin(2 * np.pi * 880 * t) + 0.3 * bp(noise(d), 600, 1200)) * env(len(t), 0.05, 0.3) * amp
def sweep(d=0.6, amp=1.0): return bp(noise(d), 1500, 6000) * np.sin(np.pi * t_arr(d) / d) ** 2 * amp
def whisper(d, amp=1.0):
    t = t_arr(d); return bp(noise(d), 600, 3500) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 2.3 * t))) * env(len(t), 0.4, 0.6) * amp
def crash(amp=1.0):
    t = t_arr(0.8); return (bp(noise(0.8), 250, 3500) * np.exp(-t * 8) + boom(0.8, 0.6, 50)) * amp
def splash(amp=1.0): t = t_arr(0.7); return bp(noise(0.7), 400, 5000) * np.exp(-t * 6) * env(len(t), 0.02, 0.2) * amp
def jingle(amp=1.0):
    x = np.zeros(int(0.6 * SR))
    for k in range(6): i = int(rng.uniform(0, 0.35) * SR); y = metal(0.15, rng.uniform(2200, 4200), 1); x[i:i + len(y)] += y[: len(x) - i]
    return x * amp
def typewriter(n, amp=1.0, gap=0.07):
    x = np.zeros(int((n * gap + 0.2) * SR))
    for k in range(n): i = int(k * gap * SR); y = hp(noise(0.03), 2500) * np.exp(-t_arr(0.03) * 150); x[i:i + len(y)] += y
    return x * amp


# --- daftar shot v2 + isi kode tiap shot
SH = []          # (mulai, nama komponen)
BODY = {}
for p in sorted(glob.glob(os.path.join(args.root, 'src/v2/s[0-9].tsx'))):
    s = open(p).read()
    for m in re.finditer(r'const (\w+): React\.FC<SP> = ', s):
        nxt = re.search(r'\n(const \w+[:=]|export const ROWS|function )', s[m.end():])
        BODY[m.group(1)] = s[m.end(): m.end() + (nxt.start() if nxt else len(s))]
    rows = s[s.index('export const ROWS'):]
    SH += [(float(t), c) for t, c in re.findall(r'\[([\d.]+), (\w+)\]', rows)]
SH.sort()
cuts = [t for t, _ in SH]
chap = [t for t, c in SH if re.fullmatch(r'C\d+', c)]
QUIET = [(486.4, 496.7), (562.3, 567.7)]
for k, t in enumerate(cuts[1:]):
    if any(a <= t <= b for a, b in QUIET) or t in chap: continue
    place(sfx, pan(whoosh(0.4, 300, 2200, 1), 0.5 if k % 2 else -0.5), t - 0.2, 0.035)
for t in chap:
    place(sfx, boom(1.6, 1, 42), t + 0.1, 0.32); place(sfx, whoosh(0.8, 200, 3000, 1), t - 0.3, 0.1)

def ev(expr, t0):
    expr = expr.strip()
    m = re.fullmatch(r'a\(([\d.]+)\)(\s*-\s*(\d+))?', expr)
    if m: return float(m.group(1)) - (int(m.group(3)) / 30 if m.group(3) else 0)
    m = re.fullmatch(r'T\(([\d.]+)\)', expr)
    if m: return t0 + float(m.group(1))
    if re.fullmatch(r'\d+', expr): return t0 + int(expr) / 30
    return None
auto = []
for i, (t0, c) in enumerate(SH):
    b = BODY.get(c, ''); t1 = SH[i + 1][0] if i + 1 < len(SH) else DUR
    def add_(kind, expr):
        t = ev(expr, t0)
        if t is not None and t0 - 0.05 <= t < t1: auto.append((t, kind))
    for tag, kind in (('Stamp', 'stamp'), ('Cross', 'slash'), ('Newspaper', 'paper'), ('LocTag', 'swish'), ('NameTitle', 'title'), ('Word', 'pop'), ('Arrow', 'swish'), ('Bubble', 'blip')):
        for m in re.finditer(r'<' + tag + r'\b[^>]*?\bat=\{([^}]+?)\}', b): add_(kind, m.group(1))
    for m in re.finditer(r'<FlashW\b[^>]*?at=\{\[([^\]]+)\]\}', b):
        for e_ in m.group(1).split(','):
            if 'fl' not in e_: add_('flash', e_)
    for m in re.finditer(r'const (?:fl|shots|cuts) = \[([^\]]+)\]', b):
        for e_ in m.group(1).split(','): add_('flash', e_)
auto.sort(); last = {}
for t, kind in auto:
    if t - last.get(kind, -9) < 0.25 or any(a <= t <= b for a, b in QUIET): continue
    last[kind] = t
    if kind == 'flash': place(sfx, pan(camflash(1), rng.uniform(-0.6, 0.6)), t, 0.2)
    elif kind == 'stamp': place(sfx, stamp(1), t, 0.38)
    elif kind == 'slash': place(sfx, whoosh(0.25, 2000, 6000, 1), t, 0.24)
    elif kind == 'paper': place(sfx, pan(rustle(0.45, 1), rng.uniform(-0.5, 0.5)), t, 0.22); place(sfx, whoosh(0.4, 500, 3000, 1), t - 0.15, 0.08)
    elif kind == 'swish': place(sfx, whoosh(0.35, 800, 3500, 1), t - 0.1, 0.07)
    elif kind == 'title': place(sfx, whoosh(0.4, 400, 3000, 1), t - 0.15, 0.1); place(sfx, boom(0.7, 1, 70), t, 0.16)
    elif kind == 'pop': place(sfx, blip(500, 800, 1), t, 0.06); place(sfx, whoosh(0.3, 600, 2500, 1), t - 0.12, 0.05)
    elif kind == 'blip': place(sfx, blip(700, 1000, 1, 0.08), t, 0.05)

def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def S(x, at, g, p=0.0): place(sfx, pan(x, p) if p else x, at, g)
START = {c: t for t, c in SH}; MISSING = set()
def F(c, fr=0):
    if c not in START: MISSING.add(c); return -100.0
    return START[c] + fr / 30
# --- SFX khusus (waktu = awal shot + frame lokal, mengikuti animasi v2)
S(lp(noise(4.0), 500) * env(int(4.0 * SR), 0.6, 0.8), 0.0, 0.05)                  # kota malam
S(rustle(0.5, 1), F('O04', 20), 0.14)                                               # amplop berpindah
S(waves(5.0, 1), F('O15'), 0.06); S(gull(1), F('O15', 30), 0.03, 0.5)
S(whoosh(1.6, 6000, 200, 1, 0.8), F('O19') - 0.3, 0.12)
for i in range(8): S(metal(0.05, 1800, 1), F('B09', 4) + i * 0.2, 0.05)            # mesin jahit
for i in range(5): S(metal(0.12, 2600, 1), F('B10') + i * 8 / 30, 0.08)            # koin
S(thump(1), F('B13', 11), 0.35)                                                     # tinju
S(thump(1), 80.9, 0.45); S(add(metal(0.4, 300, 1), boom(0.6, 0.7, 60)), F('B17', 4), 0.2)
S(add(metal(0.4, 500, 1), crash(1) * 0.3), F('T07') + 0.95, 0.15)                   # pistol didorong
S(lp(noise(5.6), 600) * env(int(5.6 * SR), 0.6, 0.8), F('H01'), 0.07)             # bar ramai
S(metal(0.5, 3800, 1), F('H06', 20), 0.28, 0.3)                                     # pisau lipat
for fr in (6, 16, 26): S(whoosh(0.22, 3000, 7000, 1), F('H07', fr) - 0.05, 0.14); S(thump(1), F('H07', fr), 0.2)
S(rustle(0.6, 1), F('M04'), 0.08); S(scribble(1.4, 1), F('M04', 4), 0.08)
S(lp(noise(2.0), 800) * env(int(2.0 * SR), 0.3, 0.6), F('V02'), 0.1); S(whistle(1.0, 1), F('V02', 20), 0.03)
S(splash(1), F('V04', 12), 0.08)
for i in range(3): S(knock(1) * 0.7, F('V05', 2) + i * 0.18, 0.15)                 # ketukan pintu
S(creak(1.0, 1), F('V07'), 0.15)
S(lp(noise(5.0), 500) * env(int(5.0 * SR), 0.6, 0.8), F('V06'), 0.06)
S(lp(noise(1.2), 250) * env(int(1.2 * SR), 0.3, 0.3), F('V10'), 0.15)
S(rustle(0.4, 1), F('V12', 20), 0.15)
S(rustle(0.8, 1), F('F04'), 0.1)
S(lp(noise(2.4), 300) * env(int(2.4 * SR), 0.3, 0.6), F('F05'), 0.12)
S(creak(1.2, 1), F('F07', 10), 0.15)
S(rustle(0.4, 1), F('F09', 4), 0.1)
for k, fr in enumerate((6, 14, 22, 30, 38)): S(thump(1), F('F10', fr), 0.24, -0.5 if k % 2 == 0 else 0.5)
for k, fr in enumerate((2, 8, 14, 20, 26)): S(thump(1), F('F16', fr), 0.3, 0.2); S(metal(0.12, 2600, 1), F('F16', fr) + 0.35, 0.05, -0.3)
for fr in (8, 22, 36): S(thump(1), F('F15', fr), 0.25, 0.4)
S(jingle(1), F('F19', 20), 0.13); S(foghorn(2.4, 1), F('F20'), 0.06); S(waves(3.6, 1), F('F20'), 0.04)
for i in range(14): S(tick(1), F('F24') + i * 0.09, 0.1)
S(lp(noise(5.0), 700) * env(int(5.0 * SR), 0.5, 0.8), F('K07'), 0.07); S(whoosh(0.6, 400, 4000, 1), F('K07', 22), 0.18)
S(rustle(0.4, 1), F('K08', 12), 0.14)
for i in range(6): S(metal(0.2, 600 + 40 * i, 1), F('K12') + i * 0.35, 0.06)
S(typewriter(40, 1, 0.07), F('K15', 6), 0.1)
S(lp(noise(3.0), 180) * env(int(3.0 * SR), 0.5, 0.8), F('K21'), 0.2)
for fr in (10, 22, 34): S(knock(1), F('K22', fr), 0.28)
S(lp(noise(2.6), 180) * env(int(2.6 * SR), 0.5, 0.8), F('K24'), 0.25)
S(bell(nf('E7'), 1.2, 1), F('K26', 4), 0.07)
S(lp(noise(4.0), 700) * env(int(4.0 * SR), 0.5, 0.8), F('K28'), 0.06)
for fr in (4, 12, 18, 26, 32, 40, 46): S(whoosh(0.12, 3000, 800, 1), F('K31', fr), 0.07, rng.uniform(-0.6, 0.6))
S(boom(1.4, 1, 40), F('K31', 50), 0.2)
S(lp(noise(1.2), 200) * env(int(1.2 * SR), 0.3, 0.3), F('Q04'), 0.15)
for fr in (12, 34, 56): S(thump(1), F('Q06', fr), 0.3, rng.uniform(-0.4, 0.4))
for at in ('Q11', 'Q12', 'Q13'): S(boom(0.9, 1, 55), F(at), 0.28)
for i in range(12): S(thump(1), F('Q12', 1) + i * 0.055, 0.1, rng.uniform(-0.5, 0.5))
for i in range(12): S(rustle(0.08, 1), F('Q15') + i * 8 / 30, 0.1)
S(glass(1), F('Q16', 20), 0.2)
S(boom(3.0, 1, 34), F('Q19'), 0.5)
for i in range(14): S(tick(1) * 0.8, F('A06') + i * 4 / 30, 0.12)
S(crash(1), F('A07', 6), 0.12); S(crash(1), F('A07', 50), 0.12)
for i in range(6): S(rustle(0.25, 1), F('A11') + i * 0.35, 0.07)
S(scribble(2.0, 1), F('A14', 4), 0.07)
S(knock(1), F('A22', 8), 0.45); S(boom(1.6, 1, 36), F('A22', 8), 0.3)
S(metal(0.4, 900, 1), F('A26', 4), 0.15)
S(train(1.8, 1), F('A27'), 0.1); S(whistle(1.0, 1), F('A27', 10), 0.03)
S(metal(0.5, 200, 1), F('P01'), 0.12)
S(rustle(0.6, 1), F('P02', 8), 0.12)
S(whoosh(0.4, 3000, 600, 1), F('P05', 19), 0.12)
S(boom(0.9, 1, 55), F('P05', 22), 0.25)
S(waves(6.0, 1), F('P06'), 0.07); S(wind(6.0, 1), F('P06'), 0.05); S(foghorn(2.6, 1), F('P06', 10), 0.07)
S(lp(noise(5.0), 150) * env(int(5.0 * SR), 0.5, 0.5), F('P07'), 0.14)
S(boom(2.0, 1, 40), F('P08', 4), 0.4)
# --- adegan hening (tanpa VO): langkah, pintu sel dibanting, tetesan, goresan turus
for i in range(6): S(knock(1) * 0.5, F('P10', 4) + i * 0.33, 0.12, -0.2 + i * 0.08)
S(boom(2.6, 1, 34), F('P11', 12), 0.75); S(metal(1.6, 180, 1) * 3, F('P11', 12), 0.4); S(metal(0.9, 420, 1) * 2, F('P11', 12) + 0.02, 0.3)
S(lp(noise(8.0), 250) * env(int(8.0 * SR), 0.8, 1.0), F('P12'), 0.07)
for at in (0.6, 2.1, 3.9, 5.6): S(drip(1), F('P12') + at, 0.16, 0.3)
for i in range(6): S(scribble(0.15, 1), F('P13') + i * 10 / 30, 0.12)
S(foghorn(2.8, 1), F('P14'), 0.07)
S(sweep(0.6, 1), F('P17', 4), 0.12); S(sweep(0.6, 1), F('P17', 34), 0.12)
S(whisper(8.0, 1), F('P19'), 0.05)
S(lp(noise(4.0), 500) * env(int(4.0 * SR), 0.5, 0.8), F('P20'), 0.05)
S(glass(1), F('P22', 14), 0.2); S(glass(1), F('P22', 18), 0.12)
S(whoosh(1.2, 800, 200, 1), F('P23'), 0.12)
for i in range(5): S(sweep(0.55, 1), F('P25') + i * 0.6, 0.12, -0.6 + i * 0.25)
S(whisper(2.4, 1), F('P26'), 0.1, 0.5)
S(creak(2.2, 1), F('P27'), 0.1); S(metal(0.8, 260, 1), F('P27', 10), 0.1)
S(waves(8.0, 1), F('L01'), 0.05); S(gull(1), F('L01', 20), 0.025, 0.6)
for i in range(3): S(knock(1) * 0.6, F('L03') + i * 0.32, 0.12, -0.5)
S(waves(1.4, 1), F('L05'), 0.06); S(splash(1), F('L05', 20), 0.04)
S(rustle(0.6, 1), F('L06'), 0.14)
S(rustle(0.5, 1), F('L10'), 0.12)
S(blip(500, 800, 1), F('L12', 30), 0.1)   # klik lampu
S(lp(noise(3.0), 600) * env(int(3.0 * SR), 0.5, 0.8), F('L14'), 0.05)
S(rustle(0.4, 1), F('L16'), 0.1); S(jingle(1), F('L17', 20), 0.13)
S(metal(0.8, 1800, 1), F('L19', 44), 0.15); S(boom(0.9, 1, 50), F('L19', 44), 0.2)
S(typewriter(14, 1, 0.07), F('L22', 22), 0.08)
S(boom(2.4, 1, 36), F('L22'), 0.4)
sfx = reverb(sfx, 1.2, 0.16, damp=6000)

# ================= MIX =================
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', OUT + 'vo44.wav', '-af', 'acompressor=threshold=0.08:ratio=3:attack=8:release=180:knee=4:makeup=2.5,alimiter=limit=0.9:level=false:latency=true', OUT + 'vo_comp.wav'], check=True)
sr_vo, vo = wavfile.read(OUT + 'vo_comp.wav'); vo = vo.astype(np.float64) / 32768.0
if vo.ndim == 2: vo = vo.mean(1)
vo = vo / (np.abs(vo).max() + 1e-9) * 0.85
VO = np.zeros(N); VO[: min(N, len(vo))] = vo[:N]
e = np.abs(VO); e = lp(e, 6, 1); e = e / (e.max() + 1e-9)
# detektor bicara: RMS 20 ms dalam dB, ditahan (max) 0.6 dtk ke depan & belakang agar duck sudah turun sebelum kata pertama
from scipy.ndimage import maximum_filter1d
H = SR // 50; nb = N // H
rdb = 20 * np.log10(np.sqrt((VO[: nb * H].reshape(nb, H) ** 2).mean(1)) + 1e-9)
a_ = np.clip((rdb - (np.median(rdb[rdb > -60]) - 22)) / 8, 0, 1)
a_ = maximum_filter1d(a_, 30)
act = np.interp(np.arange(N), np.arange(nb) * H + H / 2, a_); act = np.clip(lp(act, 4, 1), 0, 1)
duck = 1 - 0.7 * act
tt = np.arange(N) / SR
# adegan hening Alcatraz: musik ditekan agar SFX penjara yang bercerita
quiet = np.ones(N)
def norm_rms(x, target_db):
    r = np.sqrt((x.astype(np.float64) ** 2).mean() + 1e-12); return x * (10 ** (target_db / 20) / r)
music = norm_rms(music, -24.5)
# ruang untuk suara: saat VO aktif, pita bicara musik (300-3500 Hz) dipotong lebih dalam
band = signal.sosfiltfilt(signal.butter(2, [300, 3500], 'bandpass', fs=SR, output='sos'), music, axis=0)
music = music - band * (0.6 * act)[:, None]
sfx = sfx * 0.9
raw = np.stack([VO, VO], 1) + music * (duck * quiet)[:, None] + sfx * (1 - 0.6 * act)[:, None]
fade = np.ones(N); fade[-int(1.5 * SR):] = np.linspace(1, 0, int(1.5 * SR))
wavfile.write(OUT + '_raw.wav', SR, (raw * fade[:, None]).astype(np.float32))
def master(gdb, out):
    af = f'volume={gdb:.2f}dB,alimiter=limit=0.93:attack=4:release=80:level=false:latency=true'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', OUT + '_raw.wav', '-af', af, '-c:a', 'pcm_s16le', out], check=True)
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128=peak=sample', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1])
gdb = 0.0
for it in range(4):
    L, pk = master(gdb, OUT + 'mix.wav'); print('pass', it, 'gain dB', round(gdb, 2), 'LUFS', L, 'peak dBFS', pk)
    if abs(L + 14) < 0.3: break
    gdb += -14 - L
os.remove(OUT + '_raw.wav')
g = 10 ** (gdb / 20)
for name, x in (('music', music), ('sfx', sfx)):
    y = x / max(1e-9, np.abs(x).max()) * 0.95
    wavfile.write(OUT + name + '.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
# simpan bed (musik+sfx setelah ducking, sebelum VO) untuk cek keseimbangan
bed = (raw - np.stack([VO, VO], 1)) * g
wavfile.write(OUT + 'bed.wav', SR, (np.clip(bed.mean(1), -1, 1) * 32767).astype(np.int16))
wavfile.write(OUT + 'bed_music.wav', SR, (np.clip((music * (duck * quiet)[:, None]).mean(1) * g, -1, 1) * 32767).astype(np.int16))
wavfile.write(OUT + 'vo_only.wav', SR, (np.clip(VO * g, -1, 1) * 32767).astype(np.int16))
print('missing shots', sorted(MISSING))
print('ok', 'auto-sfx', len(auto), 'cuts', len(cuts), 'chapters', len(chap))
