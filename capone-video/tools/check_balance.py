"""Cek keseimbangan VO vs bed (musik+SFX) di pita bicara 300-4000 Hz per 0.5 detik."""
import numpy as np, sys
from scipy.io import wavfile
from scipy import signal
D = (sys.argv[1] if len(sys.argv) > 1 else 'audio').rstrip('/') + '/'
sr, vo = wavfile.read(D + 'vo_only.wav'); _, bed = wavfile.read(D + 'bed.wav')
vo = vo.astype(float) / 32768; bed = bed.astype(float) / 32768
sos = signal.butter(4, [300, 4000], 'bandpass', fs=sr, output='sos')
v = signal.sosfilt(sos, vo); b = signal.sosfilt(sos, bed)
W = sr // 2; n = len(v) // W
rv = 20 * np.log10(np.sqrt((v[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12))
rb = 20 * np.log10(np.sqrt((b[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12))
med = np.median(rv[rv > -45]); act = rv > med - 8
d = rv - rb
print(f'VO speech windows: {act.sum()}/{n}; VO-over-bed median {np.median(d[act]):.1f} dB, p5 {np.percentile(d[act], 5):.1f}, min {d[act].min():.1f}')
bad = np.where(act & (d < 6))[0]
print('windows < 6 dB:', len(bad))
for i in bad: print(f'  {i * 0.5:.1f}s  {d[i]:.1f} dB')
