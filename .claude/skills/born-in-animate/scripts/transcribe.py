"""Transkrip voiceover -> vo_words.json (timestamp per kata) untuk sinkron adegan & subtitle.
Pemakaian: python3 transcribe.py vo.wav src/vo_words.json [model]
Butuh: pip install faster-whisper ; akses ke huggingface.co (unduh model sekali)."""
import json, subprocess, sys, tempfile, os
import numpy as np
from faster_whisper import WhisperModel
src, dst = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'small.en'
raw = tempfile.mktemp(suffix='.raw')
# decode lewat ffmpeg (hindari bug PyAV pada beberapa versi)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', '16000', '-ac', '1', '-f', 'f32le', raw], check=True)
audio = np.fromfile(raw, dtype=np.float32); os.remove(raw)
m = WhisperModel(model, device='cpu', compute_type='int8')
segs, _ = m.transcribe(audio, word_timestamps=True, beam_size=5)
words = []
for s in segs:
    print(f'[{s.start:6.2f}-{s.end:6.2f}] {s.text}')
    words += [dict(w=w.word.strip(), s=round(w.start, 2), e=round(w.end, 2)) for w in s.words]
json.dump(words, open(dst, 'w'))
print(len(words), 'kata ->', dst, '| durasi audio', round(len(audio) / 16000, 2), 's')
