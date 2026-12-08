"""Selaraskan teks naskah asli ke timestamp whisper -> src/vo_words.json.
Ejaan & tanda baca dari naskah, waktu dari audio. Kata yang tak dikenali whisper diberi waktu interpolasi.
Pakai: python3 tools/align_script.py naskah.txt src/vo_words_raw.json src/vo_words.json [patch.json]"""
import difflib, json, re, sys

NUM = {'1929': 'nineteen twentynine', '1899': 'eighteen ninetynine', '1919': 'nineteen nineteen', '1920': 'nineteen twenty',
       '1924': 'nineteen twentyfour', '1931': 'nineteen thirtyone', '1934': 'nineteen thirtyfour', '1939': 'nineteen thirtynine',
       '1947': 'nineteen fortyseven', '2': 'two', '11': 'eleven', '17': 'seventeenth', '17th': 'seventeenth', '14th': 'fourteenth',
       '25': 'twentyfifth', '20': 'twenty', '48th': 'fortyeighth', '85': 'eightyfive', '40886': 'fortyeightyeightysix',
       'twenty-six': 'twentysix', 'forty-eighth': 'fortyeighth', 'hundred-dollar': 'hundred dollar',
       # ejaan naskah -> cara whisper menulisnya
       'mae': 'may', "o'banion": 'obanyon', 'gabriele': 'gabrielle', 'aldermen': 'alderman'}


def norm(tok):
    t = tok.lower().strip('.,?!;:"“”')
    t = NUM.get(t, t)
    t = NUM.get(t.replace('’', "'"), t)
    t = t.replace("'", '').replace('’', '').replace('-', '')
    return t.split()


def main(script_path, raw_path, out_path, patch_path=None):
    raw = json.load(open(raw_path))
    if patch_path:
        p = json.load(open(patch_path))
        raw = [w for w in raw if not (p['drop'][0] <= w['s'] < p['drop'][1])] + p['words']
        raw.sort(key=lambda w: w['s'])
    text = open(script_path).read()
    sw = text.split()
    # token-level: setiap kata naskah bisa jadi >1 token ter-normalisasi
    s_tok, s_idx = [], []
    for i, w in enumerate(sw):
        for t in norm(w):
            s_tok.append(t); s_idx.append(i)
    r_tok, r_idx = [], []
    for i, w in enumerate(raw):
        for t in norm(w['w']):
            r_tok.append(t); r_idx.append(i)
    sm = difflib.SequenceMatcher(None, s_tok, r_tok, autojunk=False)
    times = [None] * len(sw)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            i, j = s_idx[a + k], raw[r_idx[b + k]]
            if times[i] is None:
                times[i] = [j['s'], j['e']]
            else:
                times[i][1] = j['e']
    # interpolasi untuk kata tanpa pasangan
    i, missing = 0, 0
    while i < len(sw):
        if times[i] is not None:
            i += 1; continue
        j = i
        while j < len(sw) and times[j] is None:
            j += 1
        t0 = times[i - 1][1] if i > 0 else 0.0
        t1 = times[j][0] if j < len(sw) else t0 + 0.4 * (j - i)
        t0 = max(t0, t1 - 0.35 * (j - i))   # kata hilang menempel ke kata berikutnya, bukan ke jeda
        step = (t1 - t0) / (j - i)
        for k in range(i, j):
            times[k] = [round(t0 + step * (k - i), 2), round(t0 + step * (k - i + 1), 2)]
            missing += 1
        i = j
    words = [dict(w=w, s=round(t[0], 2), e=round(t[1], 2)) for w, t in zip(sw, times)]
    json.dump(words, open(out_path, 'w'))
    print(len(words), 'kata naskah,', missing, 'diinterpolasi ->', out_path)


if __name__ == '__main__':
    main(*sys.argv[1:])
