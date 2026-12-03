"""Musik + SFX sintesis (orisinal, bebas hak cipta) untuk video Capone, lalu mix dengan VO.
Pemakaian:
  python3 tools/make_audio_capone.py --vo public/vo.wav --out audio/ --dur 599.3
Output: audio/music.wav, audio/sfx.wav, audio/mix.wav
Instrumen & teknik mixing diadaptasi dari make_audio.py skill kartun-tebal (ducking 70%, soft clip, ~-14 LUFS).
Cue diambil dari storyboard (waktu detik = waktu VO). Sebagian SFX kecil (stempel, flash kamera, coret, koran)
diambil otomatis dari kode shot (a(detik) di src/cap/shots*.tsx)."""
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

# ================= MUSIK =================
music = np.zeros((N, 2), np.float32)

def pads(t0, t1, chords, bar, cutoff=1300, gain=0.5, a=None, r=None):
    t, i = t0, 0
    while t < t1 - 0.05:
        d = min(bar, t1 - t) + 0.6
        place(music, pad(chords[i % len(chords)], d, cutoff, a if a is not None else min(0.8, bar * 0.3), r if r is not None else 0.7), t, gain)
        t += bar; i += 1

def groove(t0, t1, bpm, chords, gain=1.0, swing=0.16, walk=True, kick_g=0.5, snare_g=0.25, hat_g=0.18, pad_g=0.25, pad_cut=1200, stabs=False):
    beat = 60 / bpm; n = int((t1 - t0) / beat)
    for i in range(n):
        at = t0 + i * beat; ch = chords[(i // 4) % len(chords)]; b = i % 4
        if b in (0, 2): place(music, kick(kick_g), at, gain)
        if b in (1, 3): place(music, brush(snare_g * 1.4), at, gain)
        place(music, hat(hat_g), at + beat * (0.5 + swing), gain)
        place(music, ride(hat_g * 0.6), at, gain)
        if walk:
            seq = [ch[0], ch[1], ch[2], ch[1]]
            place(music, pluck_bass(midi(nm(seq[b]) - 12), beat * 1.05, 0.55), at, gain)
        if b == 0:
            place(music, pad(ch, beat * 4 + 0.3, pad_cut, 0.08, 0.3), at, gain * pad_g)
            if stabs and (i // 4) % 2 == 1: place(music, brass(ch, 0.45, 0.35), at + beat * (1.5 + swing), gain)

def mbox(t0, t1, step, scale, gain=0.3, seed=1, oct_shift=0):
    r = np.random.default_rng(seed); k = len(scale) // 2; t = t0
    while t < t1:
        k = int(np.clip(k + r.integers(-2, 3), 0, len(scale) - 1))
        place(music, musicbox(midi(nm(scale[k]) + oct_shift), amp=gain * 0.7), t)
        t += step * (2 if r.random() < 0.2 else 1)

def pulse(t0, t1, bpm, note, g0=0.25, g1=0.45, kick_every=0):
    beat = 60 / bpm / 2; n = int((t1 - t0) / beat)
    for i in range(n):
        k = i / max(1, n - 1); at = t0 + i * beat
        place(music, pluck_bass(nf(note), beat * 1.2, g0 + (g1 - g0) * k), at)
        if kick_every and i % kick_every == 0: place(music, kick(0.4 + 0.3 * k), at)

def drone(t0, t1, notes, cutoff=420, gain=0.5):
    d = t1 - t0; y = pad(notes, d, cutoff, a=min(2.0, d / 3), r=min(2.5, d / 3))
    y *= 1 + 0.15 * np.sin(2 * np.pi * 0.13 * t_arr(d)); place(music, y, t0, gain)

def heartbeat(t0, t1, bpm, gain=0.6):
    beat = 60 / bpm; t = t0
    while t < t1:
        place(music, lp(kick(1), 180), t, gain); place(music, lp(kick(0.7), 160), t + 0.22, gain); t += beat

def swell(at, d=1.2, gain=0.3):  # reverse swell
    x = hp(noise(d), 1500) * np.linspace(0, 1, int(d * SR)) ** 3; place(music, x, at - d, gain)

Dm, Gm, A7, Bb, F, C, Am = ['D3', 'F3', 'A3', 'C4'], ['G2', 'Bb2', 'D3', 'F3'], ['A2', 'C#3', 'E3', 'G3'], ['Bb2', 'D3', 'F3', 'A3'], ['F2', 'A2', 'C3', 'E3'], ['C3', 'E3', 'G3', 'Bb3'], ['A2', 'C3', 'E3', 'G3']
E7 = ['E2', 'G#2', 'B2', 'D3']
DMIN = ['D5', 'E5', 'F5', 'G5', 'A5', 'Bb5', 'C#6', 'D6']
FMAJ = ['F5', 'G5', 'A5', 'C6', 'D6', 'F6']

# --- Pembuka 0-43.6
groove(0.0, 13.1, 100, [Dm, Gm, A7, Dm], gain=0.9, stabs=True)
pads(13.1, 21.0, [Bb, A7], 3.9, 900, 0.5); pulse(13.1, 21.0, 100, 'D2', 0.25, 0.5, kick_every=4)
place(music, stab(['D2', 'A2', 'D3', 'F3'], 2.4, 0.6), 17.7); place(music, stab(['Bb1', 'F2', 'D3', 'F3'], 2.6, 0.7), 20.3)
drone(21.0, 28.4, ['D2', 'A2'], 380, 0.6); heartbeat(21.0, 28.4, 58, 0.35)
pads(28.4, 34.1, [Gm, A7], 2.85, 1000, 0.45)
for i in range(11): place(music, pizz(nf(['D4', 'F4', 'A4', 'G4'][i % 4]), 0.3), 28.6 + i * 0.5)
pads(34.1, 41.6, [Dm, Bb, Gm, A7], 1.9, 900, 0.38); mbox(34.4, 41.2, 0.62, DMIN, 0.17, seed=3)
swell(43.6, 2.0, 0.35)
# --- Bab I Brooklyn 43.6-86.4
place(music, bell(nf('D6'), 2.5, 0.25), 43.7)
pads(44.0, 73.5, [F, Dm, Bb, C], 3.6, 1500, 0.42); mbox(46.4, 73.0, 0.72, FMAJ, 0.26, seed=5)
groove(73.5, 81.3, 104, [Dm, A7], gain=0.75, walk=True, kick_g=0.45)
place(music, stab(['D2', 'A2', 'D3'], 1.6, 0.6), 81.4)
pads(82.0, 86.4, [Gm, A7], 2.2, 900, 0.4)
# --- Bab II Torrio 86.4-113.2
groove(86.4, 104.0, 112, [Dm, Gm, C, A7], gain=0.85, stabs=True)
drone(104.0, 107.2, ['D2', 'A2'], 500, 0.5)
place(music, stab(['D2', 'A2', 'D3', 'F3', 'A3'], 2.6, 0.5), 107.3); pads(108.0, 113.2, [Bb, A7], 2.6, 1000, 0.42)
# --- Bab III Scarface 113.2-155.5
groove(113.4, 118.2, 108, [Dm, A7], gain=0.55, stabs=False, kick_g=0.35)
pulse(118.3, 128.3, 92, 'D2', 0.2, 0.5, kick_every=4); pads(118.3, 128.3, [Gm, A7], 5.0, 800, 0.4)
for at in (130.9, 131.9, 133.3): place(music, stab(['D2', 'G#2', 'D3'], 1.0, 0.42, 1100), at)
drone(134.0, 154.0, ['D2', 'A2', 'F3'], 600, 0.5); mbox(136.0, 153.5, 0.9, DMIN, 0.18, seed=9, oct_shift=-12)
swell(154.1, 1.4, 0.35); place(music, stab(['D2', 'A2', 'D3', 'F3', 'A3'], 2.4, 0.85), 154.1)
# --- Bab IV Sonny 155.5-171.9
pads(155.7, 171.9, [F, C, Dm, Bb], 2.05, 1100, 0.36); mbox(156.0, 171.4, 0.55, FMAJ, 0.18, seed=11)
for i, n in enumerate(['C6', 'F6', 'A6']): place(music, bell(nf(n), 2.2, 0.15), 164.8 + i * 0.3)
# --- Bab V Prohibition 171.9-209.9
pulse(172.0, 177.6, 110, 'A1', 0.25, 0.55, kick_every=4); pads(172.0, 177.6, [Dm, A7], 2.8, 900, 0.45)
swell(177.7, 1.2, 0.3); place(music, brass(['D3', 'F3', 'A3', 'D4'], 1.2, 0.6), 177.7)
groove(178.5, 209.7, 116, [Dm, Gm, C, F, Bb, Gm, A7, A7], gain=0.85, stabs=True)
# --- Bab VI Flowers 209.9-267.6
for i in range(int((225.3 - 210.2) / 0.32)):
    at = 210.2 + i * 0.32; place(music, pizz(nf(['D4', 'A3', 'F4', 'A3', 'E4', 'A3', 'C#4', 'A3'][i % 8]), 0.28), at)
pads(210.2, 225.3, [Dm, Gm, A7, Dm], 3.8, 800, 0.35)
pulse(225.4, 234.1, 96, 'D2', 0.25, 0.6, kick_every=4); place(music, stab(['D2', 'G#2', 'D3'], 1.4, 0.6), 229.7)
for i in range(4): place(music, bell(nf('D4'), 3.0, 0.17), 234.3 + i * 1.5)
pads(234.2, 242.2, [Dm, Gm], 4.0, 650, 0.37)
pulse(242.3, 248.5, 104, 'D2', 0.3, 0.6, kick_every=2)
drone(248.6, 253.1, ['D2', 'A2'], 500, 0.5)
pads(253.2, 260.8, [F, C, Bb, F], 1.9, 1100, 0.34)
groove(260.9, 267.4, 116, [Dm, Bb, A7], gain=0.7, stabs=False); place(music, brass(['D3', 'F3', 'A3', 'D4'], 1.4, 0.6), 265.7)
# --- Bab VII Boss 267.6-354.6
groove(267.8, 280.4, 116, [Dm, Gm, A7, Dm], gain=0.9, stabs=True)
pulse(280.5, 282.9, 116, 'D2', 0.4, 0.55)
groove(283.0, 294.6, 120, [F, Dm, Gm, C], gain=0.9, stabs=True)
pads(294.7, 304.6, [Dm, Bb, Gm, A7], 2.5, 900, 0.45); mbox(295.0, 304.0, 0.8, DMIN, 0.2, seed=13)
groove(304.7, 321.1, 116, [Dm, Gm, A7, Dm], gain=0.85, stabs=True); place(music, stab(['D2', 'A2', 'D3', 'F3', 'A3'], 2.0, 0.6), 311.6)
pulse(321.2, 339.4, 108, 'D2', 0.25, 0.4, kick_every=4); pads(321.2, 339.4, [Dm, Bb, Gm, A7], 4.55, 1000, 0.38)
groove(339.5, 344.6, 120, [F, C], gain=0.85, stabs=True)
drone(344.7, 354.5, ['D2', 'A2', 'F3'], 550, 0.4)
# CTA
for i in range(14): place(music, pizz(nf(['F4', 'A4', 'C5', 'A4'][i % 4]), 0.2), 354.8 + i * 0.45)
pads(355.0, 361.6, [F, C], 3.3, 1600, 0.35)
# --- Bab VIII Valentine 361.7-404.0
place(music, stab(['D2', 'G#2', 'D3'], 1.6, 0.6), 363.1)
pads(365.2, 369.2, [F, Bb], 2.0, 1500, 0.3); mbox(365.4, 369.0, 0.4, FMAJ, 0.2, seed=17)
pulse(369.3, 374.1, 120, 'D2', 0.3, 0.7, kick_every=2); heartbeat(369.3, 374.1, 100, 0.4)
drone(375.0, 388.0, ['D2', 'A2'], 420, 0.55); mbox(376.6, 387.6, 1.1, DMIN, 0.16, seed=19, oct_shift=-12)
pads(388.2, 394.4, [Gm, A7], 3.1, 900, 0.4)
pulse(394.5, 398.6, 104, 'D2', 0.4, 0.6, kick_every=2)
place(music, stab(['D1', 'D2', 'A2', 'D3', 'F3'], 3.2, 0.9, 1800), 401.2)
# --- Bab IX Akuntan 404.0-465.5
pulse(404.0, 417.2, 100, 'D2', 0.25, 0.35, kick_every=4)
for i in range(int((417.2 - 404.0) / 0.3)): place(music, pizz(nf(['A4', 'F4', 'D4', 'F4', 'G4', 'E4'][i % 6]), 0.18), 404.0 + i * 0.3)
groove(417.3, 422.4, 120, [Dm, A7], gain=0.8, stabs=True)
pads(422.5, 426.6, [Dm, Gm], 2.05, 700, 0.35)
pulse(426.7, 442.6, 110, 'D2', 0.22, 0.55, kick_every=4); pads(426.7, 442.6, [Dm, Bb, Gm, A7], 4.0, 1000, 0.35)
for i in range(int((442.6 - 426.7) / 0.27)): place(music, pizz(nf(['D5', 'A4', 'F4', 'A4'][i % 4]), 0.14), 426.7 + i * 0.27)
drone(442.7, 451.2, ['D2', 'A2'], 500, 0.5); place(music, stab(['D2', 'A2', 'D3', 'F3'], 2.0, 0.5), 446.2)
place(music, stab(['D1', 'D2', 'A2', 'D3'], 2.0, 0.55, 1100), 451.3)
groove(452.8, 459.7, 116, [F, C], gain=0.6, stabs=False)
place(music, stab(['D2', 'A2', 'D3'], 1.4, 0.7), 460.9); pulse(462.0, 465.4, 132, 'D2', 0.3, 0.5)
# --- Bab X Nomor 85 465.5-532.9
drone(465.6, 476.1, ['D2', 'A2'], 450, 0.55); for_bells = [(466.0, 'D5'), (471.7, 'A4'), (474.6, 'F4')]
for at, n in for_bells: place(music, bell(nf(n), 3.0, 0.22), at)
drone(476.2, 483.3, ['D2', 'A2', 'E3'], 520, 0.5)
place(music, stab(['D1', 'D2', 'A2', 'D3', 'F3'], 2.4, 0.8, 1400), 483.5)
drone(487.0, 496.6, ['D2', 'A2'], 300, 0.28)
mbox(496.8, 504.8, 1.2, DMIN, 0.2, seed=23, oct_shift=-12); drone(496.8, 505.0, ['D2', 'F2'], 400, 0.4)
drone(505.0, 521.1, ['D2', 'G#2', 'D3'], 380, 0.55); heartbeat(505.0, 521.1, 52, 0.35)
place(music, stab(['D2', 'G#2', 'D3'], 1.4, 0.5, 1200), 514.1)
pads(521.2, 527.8, [Dm, Gm], 3.3, 700, 0.35); mbox(521.4, 527.6, 0.9, DMIN, 0.14, seed=29)
swell(529.6, 1.6, 0.2); pads(529.6, 532.9, [F, ['F3', 'A3', 'C4', 'E4']], 1.65, 1500, 0.32)
# --- Bab XI Palm Island 532.9-574.1
place(music, bell(nf('F5'), 2.5, 0.22), 533.0)
pads(533.0, 547.7, [F, Am, Bb, C], 3.65, 1500, 0.4); mbox(533.2, 547.3, 0.75, FMAJ, 0.17, seed=31)
pads(547.8, 557.0, [Dm, Bb, Gm, A7], 2.3, 900, 0.4)
for i in range(16): place(music, piano(nf(['D4', 'F4', 'A4', 'E4'][i % 4]), 1.6, 0.18), 548.0 + i * 0.56)
drone(557.0, 563.8, ['D2', 'A2', 'F3'], 600, 0.42)
drone(564.9, 567.7, ['D2'], 300, 0.3)
swell(569.9, 2.0, 0.35); place(music, stab(['D1', 'D2', 'A2', 'D3', 'F3', 'A3'], 2.6, 0.85), 569.9)
groove(570.6, 574.0, 116, [Dm, A7], gain=0.7, stabs=True)
# --- Penutup 574.1-599.3
pads(574.1, 583.7, [Dm, Bb, F, A7], 2.4, 1100, 0.42)
for i, n in enumerate(['D5', 'F5', 'A5', 'D6']): place(music, bell(nf(n), 2.0, 0.12), 578.4 + i * 0.12)
place(music, bell(nf('A5'), 2.2, 0.2), 584.5); place(music, stab(['D1', 'D2', 'A2', 'D3'], 2.0, 0.7, 1300), 586.0)
groove(587.0, 593.0, 100, [Dm, Bb, A7], gain=0.6, stabs=False, kick_g=0.35)
pads(593.0, 595.0, [Gm, A7], 1.0, 1200, 0.35)
place(music, stab(['D2', 'A2', 'D3', 'F3', 'A3', 'E4'], 3.0, 0.85), 595.1)
for i, n in enumerate(['D6', 'A6', 'F6']): place(music, bell(nf(n), 3.0, 0.2), 595.1 + i * 0.14)
pads(595.3, 599.3, [['D3', 'A3', 'F4', 'E4']], 4.0, 1600, 0.35, a=0.3, r=2.5)
music = reverb(music, 2.4, 0.28)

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

# --- transisi halus di setiap potongan shot + kartu bab (dari Film.tsx)
film = open(os.path.join(args.root, 'src/Film.tsx')).read()
shot_t = [float(m) for m in re.findall(r'\[([\d.]+), [A-F]q?\.S\w+\]', film)]
chap_t = [float(m) for m in re.findall(r"\[([\d.]+), '[IVX]+'", film)]
QUIET = [(485.8, 486.5), (562.5, 568.0), (398.6, 401.1)]
for k, t in enumerate(shot_t[1:]):
    if any(a <= t <= b for a, b in QUIET): continue
    place(sfx, pan(whoosh(0.45, 300, 2200, 1), 0.5 if k % 2 else -0.5), t - 0.22, 0.05)
for t in chap_t:
    at = t + 4 / 30; place(sfx, boom(1.6, 1, 42), at, 0.35); place(sfx, whoosh(0.8, 200, 3000, 1), at - 0.3, 0.12)

# --- SFX otomatis dari overlay di kode shot
auto = []
for p in sorted(glob.glob(os.path.join(args.root, 'src/cap/shots*.tsx'))):
    for line in open(p).read().split('\n'):
        ts = [float(x) for x in re.findall(r'\ba\(([\d.]+)\)', line)]
        if not ts: continue
        kind = None
        if re.search(r'<Flash|\bfl = \[|flash=', line): kind = 'flash'
        elif '<Remember' in line: kind = 'stamp'
        elif '<Cross' in line: kind = 'slash'
        elif '<Newspaper' in line: kind = 'paper'
        elif '<NameLabel' in line or '<Tag' in line: kind = 'swish'
        elif '<Big' in line or '<Quote' in line: kind = 'pop'
        elif '<Counter' in line: kind = 'count'
        elif '<Chalkboard' in line: kind = 'chalk'
        if kind: auto += [(t, kind) for t in ts]
auto.sort(); last = {}
for t, kind in auto:
    if t - last.get(kind, -9) < 0.2 or any(a <= t <= b for a, b in QUIET): continue
    last[kind] = t
    if kind == 'flash': place(sfx, pan(camflash(1), rng.uniform(-0.6, 0.6)), t, 0.22)
    elif kind == 'stamp': place(sfx, stamp(1), t, 0.4)
    elif kind == 'slash': place(sfx, whoosh(0.25, 2000, 6000, 1), t, 0.25)
    elif kind == 'paper': place(sfx, pan(rustle(0.45, 1), rng.uniform(-0.5, 0.5)), t, 0.25); place(sfx, whoosh(0.4, 500, 3000, 1), t - 0.15, 0.1)
    elif kind == 'swish': place(sfx, whoosh(0.35, 800, 3500, 1), t - 0.1, 0.09)
    elif kind == 'pop': place(sfx, blip(500, 800, 1), t, 0.07); place(sfx, whoosh(0.3, 600, 2500, 1), t - 0.12, 0.06)
    elif kind == 'count':
        for i in range(20): place(sfx, tick(1), t + i * 0.06, 0.12)
    elif kind == 'chalk': place(sfx, scribble(1.5, 1), t, 0.12)

# --- SFX khusus per adegan
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def S(x, at, g, p=0.0): place(sfx, pan(x, p) if p else x, at, g)
# pembuka
S(camflash(1), 9.6, 0.14, -0.4); S(camflash(1), 10.1, 0.12, 0.4); S(camflash(1), 10.7, 0.12, 0.1)
S(boom(1.4, 1, 45), 17.7, 0.3); S(boom(2.0, 1, 38), 20.3, 0.4)
S(add(metal(0.6, 220, 1), boom(0.8, 0.8, 40)), 21.05, 0.35)  # pintu sel
for i in range(6): S(tick(1), 30.9 + i * 0.25, 0.12)
S(rustle(1.2, 1), 31.7, 0.18)
S(waves(7.0, 1), 34.1, 0.06); S(gull(1), 35.5, 0.03, 0.5)
S(whoosh(1.8, 6000, 200, 1, 0.8), 41.6, 0.13)  # putar balik
# Bab I
S(rustle(0.5, 1), 62.8, 0.1); S(scribble(1.2, 1), 63.2, 0.06)
for i in range(10): S(metal(0.05, 1800, 1), 65.5 + i * 0.18, 0.05)  # mesin jahit
S(thump(1), 76.6, 0.3); S(thump(1), 81.4, 0.45); S(add(metal(0.4, 300, 1), boom(0.6, 0.7, 60)), 83.3, 0.3)
# Bab II-III
S(crash(1), 102.7, 0.12)
S(lp(noise(4.6), 600) * env(int(4.6 * SR), 0.6, 0.8), 113.6, 0.08)  # bar ramai
S(metal(0.5, 3800, 1), 128.4, 0.3, 0.3)  # pisau lipat
for at in (130.9, 131.9, 133.3): S(whoosh(0.22, 3000, 7000, 1), at - 0.05, 0.13); S(thump(1), at, 0.2)
# Bab IV
S(rustle(0.6, 1), 160.0, 0.08)
# Bab V
S(crash(1), 178.0, 0.2)
for i in range(5): S(metal(0.3, 900 + i * 60, 1), 184.3 + i * 0.15, 0.12)  # botol
S(lp(noise(3.0), 400) * env(int(3.0 * SR), 0.4, 0.5), 191.0, 0.1)  # truk
for i, at in enumerate((198.9, 199.6, 200.4)): S(rustle(0.4, 1), at, 0.18, -0.5 + i * 0.5)
# Bab VI
S(rustle(0.8, 1), 211.4, 0.12)
S(creak(1.2, 1), 227.4, 0.18)
for at in (230.6, 230.9, 231.2): S(thump(1), at, 0.22)
for i in range(5): S(thump(1), 245.9 + i * 0.16, 0.25, rng.uniform(-0.3, 0.3))  # lima tembakan, teredam
S(jingle(1), 254.0, 0.12); S(foghorn(2.4, 1), 255.3, 0.06); S(waves(4.0, 1), 255.0, 0.04)
S(jingle(1), 262.4, 0.12)
# Bab VII
for i in range(4): S(rustle(0.3, 1), 275.0 + i * 0.6, 0.08)
S(whoosh(0.6, 400, 4000, 1), 285.8, 0.2); S(knock(1), 286.4, 0.35)  # lemparan bola
S(rustle(0.4, 1), 288.8, 0.15)
for i in range(8): S(metal(0.2, 600 + 40 * i, 1), 300.0 + i * 0.45, 0.06)  # sendok sup
S(stamp(1), 311.4, 0.3)
S(creak(1.0, 1), 321.7, 0.18)
S(lp(noise(5.0), 180) * env(int(5.0 * SR), 0.5, 0.8), 324.3, 0.25)  # mesin mobil berat
S(boom(1.2, 1, 50), 334.7, 0.3)
S(bell(nf('E7'), 1.2, 1), 340.9, 0.08)  # kilau cincin
# Bab VIII Valentine
S(glass(1), 363.1, 0.25)
S(lp(noise(4.0), 300) * env(int(4.0 * SR), 0.4, 0.4), 369.4, 0.12)
S(lp(noise(1.2), 200) * env(int(1.2 * SR), 0.3, 0.3), 372.4, 0.15)  # mobil polisi palsu
fr = [0, 3, 6, 9, 13, 17, 22, 28]
for k in fr: S(thump(1), 374.2 + k / 30, 0.3, rng.uniform(-0.4, 0.4))
S(stamp(1), 377.3, 0.4)
for i, at in enumerate((379.9, 380.5, 381.0, 381.6)): S(rustle(0.4, 1), at, 0.2, -0.6 + i * 0.4)
for at in (385.1, 386.1, 387.2): S(boom(0.9, 1, 55), at, 0.3)
for i in range(int((394.4 - 388.3) / 0.5)): S(tick(1), 388.3 + i * 0.5, 0.1)
S(glass(1), 396.8, 0.18); S(crash(1), 396.9, 0.1)
S(boom(3.0, 1, 34), 401.2, 0.6)
# Bab IX
for i in range(6): S(metal(0.08, 2600, 1), 404.4 + i * 0.13, 0.1, 0.7 if i % 2 else -0.7)  # peluru memantul
S(typewriter(14, 1), 407.6, 0.12)
for i in range(4): S(whoosh(0.25, 1200, 3000, 1), 412.4 + i * 1.0, 0.06)
for i in range(9): S(crash(1), 417.5 + i * 0.6, 0.2, rng.uniform(-0.6, 0.6)); S(splash(1), 417.6 + i * 0.6, 0.08)
for at in (421.0, 421.3, 421.7): S(camflash(1), at, 0.13, 0.6)
for i in range(int((426.6 - 422.6) / 0.6)): S(rustle(0.25, 1), 422.8 + i * 0.6, 0.06)  # balik halaman
for i in range(6): S(rustle(0.3, 1), 427.6 + i * 0.4, 0.1)
S(scribble(2.4, 1), 430.5, 0.1)
S(rustle(1.0, 1), 434.4, 0.12); S(jingle(1), 438.8, 0.1)
for i in range(10): S(rustle(0.2, 1), 440.6 + i * 0.2, 0.07)
S(knock(1), 446.2, 0.4); S(knock(1), 446.45, 0.3)
S(boom(2.2, 1, 36), 451.3, 0.35)
for at in (453.9, 454.3, 454.9, 456.0, 456.6, 458.0): S(camflash(1), at, 0.22, rng.uniform(-0.7, 0.7))
S(knock(1), 460.9, 0.32); S(boom(1.0, 1, 60), 460.9, 0.18)
S(train(1.6, 1), 462.0, 0.1); S(whistle(1.0, 1), 462.3, 0.035)
for i in range(6): S(metal(0.1, 500, 1) + lp(noise(0.1), 900) * 0.4, 463.5 + i * 0.33, 0.06)  # mesin cetak
# Bab X
S(metal(0.5, 200, 1), 465.9, 0.15)
S(whoosh(0.6, 300, 1800, 1), 467.0, 0.2); S(camflash(1), 467.1, 0.2); S(whoosh(0.3, 2000, 6000, 1), 467.3, 0.2); S(whoosh(0.3, 2000, 6000, 1), 468.2, 0.2)
S(stamp(1), 469.4, 0.35); S(stamp(1), 471.7, 0.3); S(stamp(1), 473.6, 0.35)
for i in range(5): S(knock(1), 474.6 + i * 0.17, 0.15)
S(waves(7.2, 1), 476.2, 0.07); S(wind(7.2, 1), 476.2, 0.05); S(foghorn(2.6, 1), 476.3, 0.07)
S(lp(noise(7.0), 150) * env(int(7.0 * SR), 0.5, 0.5), 476.2, 0.15)  # mesin perahu
S(boom(2.0, 1, 40), 483.5, 0.45)
# --- adegan hening 486-496.7: pintu sel + suasana penjara (VO kosong di sini)
S(boom(2.6, 1, 34), 486.6, 0.75); S(metal(1.6, 180, 1) * 3, 486.6, 0.4); S(metal(0.9, 420, 1) * 2, 486.62, 0.3)
S(lp(noise(10.0), 250) * env(int(10.0 * SR), 0.8, 1.0), 486.8, 0.07)  # dengung ruang
for at in (488.3, 490.1, 491.6, 493.4, 495.0, 496.2): S(drip(1), at, 0.18, 0.3)
for at, p in ((489.0, -0.8), (492.4, 0.7), (494.6, -0.4)): S(metal(0.8, rng.uniform(250, 420), 1) * 1.5, at, 0.12, p)
S(foghorn(2.8, 1), 490.6, 0.08)
for i in range(34): S(scribble(0.12, 1), 488.0 + i * (7.6 / 34), 0.08)  # turus di dinding
S(stamp(1), 497.7, 0.2); S(whoosh(0.25, 2000, 6000, 1), 497.65, 0.25); S(whoosh(0.25, 2000, 6000, 1), 499.75, 0.25)
S(beep(0.4, 440, 1) * 0.3, 499.0, 0.15)
S(boom(0.6, 1, 60), 501.6, 0.2); S(sweep(0.6, 1), 502.8, 0.15)
S(whisper(8.0, 1), 505.0, 0.05)
S(rustle(0.4, 1), 509.1, 0.12)
S(glass(1), 517.0, 0.17); S(glass(1), 517.2, 0.12)
S(whoosh(1.2, 800, 200, 1), 518.6, 0.15); S(boom(1.4, 1, 30), 520.1, 0.3)
for i in range(6): S(sweep(0.55, 1), 522.6 + i * 0.6, 0.14, -0.6 + i * 0.25)
S(whisper(2.4, 1), 525.7, 0.12, -0.5)
S(creak(2.2, 1), 529.6, 0.11); S(metal(0.8, 260, 1), 529.6, 0.1)
# Bab XI
S(waves(14.0, 1), 533.0, 0.055); S(gull(1), 534.2, 0.025, 0.6); S(gull(1), 535.9, 0.02, -0.4)
S(lp(noise(5.0), 300) * env(int(5.0 * SR), 0.5, 0.5), 538.0, 0.02)
for i in range(3): S(knock(1) * 0.6, 539.6 + i * 0.32, 0.12, 0.6)  # langkah Sonny
for i in range(6): S(blip(1200, 900, 1, 0.05), 542.6 + i * 0.1, 0.05)  # nama berkedip
S(waves(1.6, 1), 543.9, 0.06); S(splash(1), 544.6, 0.05)
S(rustle(0.8, 1), 545.5, 0.15); S(jingle(1) * 0.5, 547.1, 0.2)
S(bell(nf('A6'), 1.4, 1), 547.9, 0.04)
S(stamp(1), 551.9, 0.12)
S(rustle(0.5, 1), 557.2, 0.15); S(blip(500, 800, 1), 558.5, 0.08); S(blip(500, 800, 1), 560.5, 0.08)
for i in range(int(563.8 - 557.0)): S(beep(0.11, 1000, 1), 557.0 + i * 1.0 + 0.53, 0.04)  # EKG mengikuti detak di layar
S(beep(2.6, 1000, 1), 563.85, 0.035)
S(lp(noise(2.8), 300) * env(int(2.8 * SR), 0.6, 0.8), 564.9, 0.04)
for i in range(7): S(whoosh(0.3, 600, 3000, 1), 569.75 + i * 0.2, 0.08, -0.6 + i * 0.2); S(stamp(1) * 0.5, 569.9 + i * 0.2, 0.15)
# Penutup
S(rustle(0.4, 1), 576.5, 0.1); S(jingle(1), 578.4, 0.14)
for i in range(4): S(knock(1) * 0.5, 580.2 + i * 0.35, 0.12, 0.3 + i * 0.15)
S(rustle(0.5, 1), 581.4, 0.12)
S(whoosh(0.5, 3000, 600, 1), 584.0, 0.15); S(metal(0.8, 1800, 1), 584.5, 0.12)
for i in range(4): S(whoosh(0.35, 400, 2500, 1), 585.4 + i * 0.25, 0.1)
S(lp(noise(3.5), 400) * env(int(3.5 * SR), 0.5, 0.8), 587.0, 0.05)  # kota malam
for i in range(3): S(boom(0.8, 1, 60), 590.6 + 0.13 + i * 0.33, 0.15)
S(typewriter(19, 1, 0.065), 593.3, 0.1)
S(boom(2.4, 1, 36), 595.1, 0.5)
sfx = reverb(sfx, 1.2, 0.16, damp=6000)

# ================= MIX =================
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', OUT + 'vo44.wav', '-af', 'acompressor=threshold=0.08:ratio=3:attack=8:release=180:knee=4:makeup=2.5,alimiter=limit=0.9:level=false:latency=true', OUT + 'vo_comp.wav'], check=True)
sr_vo, vo = wavfile.read(OUT + 'vo_comp.wav'); vo = vo.astype(np.float64) / 32768.0
if vo.ndim == 2: vo = vo.mean(1)
vo = vo / (np.abs(vo).max() + 1e-9) * 0.85
VO = np.zeros(N); VO[: min(N, len(vo))] = vo[:N]
e = np.abs(VO); e = lp(e, 6, 1); e = e / (e.max() + 1e-9)
act = np.clip(e * 6, 0, 1); act = lp(act, 3, 1); act = np.clip(act, 0, 1)
duck = 1 - 0.7 * act
tt = np.arange(N) / SR
# adegan hening Alcatraz: musik ditekan agar SFX penjara yang bercerita
quiet = np.ones(N); quiet[(tt > 486.4) & (tt < 496.6)] = 0.55; quiet = lp(quiet, 2, 1)
def norm_rms(x, target_db):
    r = np.sqrt((x.astype(np.float64) ** 2).mean() + 1e-12); return x * (10 ** (target_db / 20) / r)
music = norm_rms(music, -25)
sfx = sfx * 0.9
raw = np.stack([VO, VO], 1) + music * (duck * quiet)[:, None] + sfx * (1 - 0.45 * act)[:, None]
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
wavfile.write(OUT + 'vo_only.wav', SR, (np.clip(VO * g, -1, 1) * 32767).astype(np.int16))
print('ok', 'auto-sfx', len(auto), 'cuts', len(shot_t), 'chapters', len(chap_t))
