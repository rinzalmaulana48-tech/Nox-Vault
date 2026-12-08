"""SRT dari src/vo_words.json: potong di akhir kalimat, jeda > 0.6 s, atau ~76 karakter; maks 2 baris @ 42 karakter."""
import json, sys, textwrap
ws = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'src/vo_words.json'))
out = sys.argv[2] if len(sys.argv) > 2 else 'out/capone_en.srt'
groups, cur = [], []
for i, w in enumerate(ws):
    cur.append(w)
    nxt = ws[i + 1] if i + 1 < len(ws) else None
    txt = ' '.join(x['w'] for x in cur)
    end_sent = w['w'][-1:] in '.?!'
    soft = w['w'][-1:] in ',;:' and len(txt) > 40
    if not nxt or end_sent or soft or nxt['s'] - w['e'] > 0.6 or len(txt) + len(nxt["w"]) > 76:
        groups.append(cur); cur = []
ts = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t % 3600 // 60, int(t % 60), round((t - int(t)) * 1000) % 1000)
with open(out, 'w') as fo:
    for k, g in enumerate(groups):
        s = g[0]['s']; e = g[-1]['e'] + 0.3
        if k + 1 < len(groups): e = min(e, groups[k + 1][0]['s'] - 0.02)
        lines = textwrap.wrap(' '.join(x['w'] for x in g), 42)
        fo.write('%d\n%s --> %s\n%s\n\n' % (k + 1, ts(s), ts(e), '\n'.join(lines)))
print(len(groups), 'cues ->', out)
