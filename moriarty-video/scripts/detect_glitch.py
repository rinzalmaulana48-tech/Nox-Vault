"""Deteksi frame rusak (glitch "ubin berulang" dari renderer) pada folder frame JPEG.
Pemakaian:
  ffmpeg -i out/video_hq.mp4 -vf scale=384:216 -q:v 3 /tmp/chk/f%04d.jpeg
  python3 detect_glitch.py /tmp/chk   -> harus "bad: 0"
Frame rusak = sangat beda dari frame sebelum & sesudahnya padahal keduanya mirip."""
import numpy as np, sys, glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/*.jpeg'))
imgs=[np.asarray(Image.open(f).convert('L').resize((192,108)),dtype=np.float32) for f in fs]
bad=0
for i in range(1,len(imgs)-1):
    dp=np.abs(imgs[i]-imgs[i-1]).mean(); dn=np.abs(imgs[i]-imgs[i+1]).mean(); dpn=np.abs(imgs[i-1]-imgs[i+1]).mean()
    if dp>6 and dn>6 and dpn<min(dp,dn)*0.6: bad+=1
print(len(fs),'frames, bad:',bad)
