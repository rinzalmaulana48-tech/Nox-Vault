"""Al Capone 1929, full body, gaya 1 (semi-realis garis tipis).

Kepala dan leher diambil dari capone_styles.py (geometri bust yang diukur dari foto 1930),
lalu ditempel ke badan penuh di kanvas 1000 x 1780.
  transform kepala: X = 318 + 0.56 x, Y = 3.8 + 0.56 y  (koordinat bust 600 x 800)
Cahaya dari kiri atas, jadi bayangan cel selalu di sisi kanan / bawah tiap bentuk.

Pakai: python3 capone_fullbody.py <output.html> [font_dir]
"""
import re
import sys

import capone_styles as cs

S = cs.STYLES['semi']
OL = S['ol']
OW = 4.4          # garis luar di kanvas 1000 x 1780
FINE = 2.6        # garis detail
MX = 1014         # sumbu cermin: x' = MX - x  (tengah badan x = 507)
HX, HY, HS = 318, 3.8, 0.56
HEAD_T = f'translate({HX},{HY}) scale({HS})'
HEAD_OVER = dict(ow=7.8, fine=4.6)   # kepala diperkecil 0.56, jadi garisnya dipertebal
VH = 1780         # tinggi kanvas

GOLD, GOLD_SH = '#e0b04a', '#a8782a'
FLOWER, FLOWER_SH = '#c8283c', '#8a1626'
SHOE, SHOE_SH = '#ebe4d6', '#c4baa8'
CAP, CAP_SH = '#3c2418', '#24140c'


def tf(d, fx, fy):
    """Terapkan fx ke tiap x dan fy ke tiap y pada path absolut (pasangan x y)."""
    toks = re.findall(r'[A-Za-z]|-?\d+(?:\.\d+)?', d)
    out, n = [], 0
    for t in toks:
        if t.isalpha():
            out.append(t)
        else:
            v = float(t)
            out.append(f'{(fx(v) if n % 2 == 0 else fy(v)):.1f}'.rstrip('0').rstrip('.'))
            n += 1
    return ' '.join(out)


def bust(d):
    """Peta path dari koordinat bust ke kanvas badan penuh (sama dengan HEAD_T)."""
    return tf(d, lambda x: HX + HS * x, lambda y: HY + HS * y)


def mirror(d):
    """Cerminkan path absolut (M/L/C/Q/Z, pasangan x y) terhadap x = MX/2."""
    toks = re.findall(r'[A-Za-z]|-?\d+(?:\.\d+)?', d)
    out, n = [], 0
    for t in toks:
        if t.isalpha():
            out.append(t)
        else:
            v = float(t)
            if n % 2 == 0:
                v = MX - v
            out.append(f'{v:g}')
            n += 1
    return ' '.join(out)


# ---------------- geometri badan (kanvas 1000 x 1840) ----------------
JACKET = ("M440 322 C400 328 330 338 296 358 C278 370 268 396 270 432 L280 600 C284 680 292 800 296 930 "
          "C297 950 300 965 304 975 C380 984 450 990 507 992 C564 990 634 984 710 975 C714 965 717 950 718 930 "
          "C722 800 730 680 734 600 L744 432 C746 396 736 370 718 358 C684 338 614 328 574 322 Z")
SHIRT_V = "M434 314 L580 314 L540 470 L507 616 L474 470 Z"
COLLAR_L = bust(cs.COLLAR_L)
COLLAR_R = bust(cs.COLLAR_R)
TIE_KNOT = bust(cs.TIE_KNOT)
TIE = "M491 363 L515 363 L531 588 L507 616 L483 588 Z"
LAPEL_L = ("M442 320 L420 338 L404 404 L366 394 L380 434 C402 502 450 568 500 618 L512 604 "
           "C488 530 468 440 456 336 Z")
LAPEL_R = mirror(LAPEL_L)
CLOSURE = "M512 604 C516 700 518 860 520 990"
BUTTONS = [(458, 646), (556, 646), (458, 724), (556, 724), (458, 802), (556, 802)]
FLAP_L = "M318 818 L438 822 L437 852 L320 848 Z"
FLAP_R = mirror(FLAP_L)
BREAST_WELT = "M586 512 L668 502 L670 516 L588 526 Z"
POCKET_SQ = "M598 516 L606 486 L620 506 L634 480 L652 506 Z"

SLEEVE_L = ("M300 356 C272 362 250 392 248 436 L240 640 C238 700 246 800 260 900 L334 906 "
            "C330 820 326 740 328 660 L344 470 C346 420 332 372 300 356 Z")
HAND_DX, HAND_DY = 12, -4   # tangan & manset ikut ujung lengan
SLEEVE_R = mirror(SLEEVE_L)
ELBOW_L = ["M252 640 C268 648 284 650 300 646", "M262 664 C276 670 290 670 304 666"]
CUFF_L = "M247 898 L323 904 L322 928 L248 922 Z"
HAND_L = ("M252 922 L320 926 C330 952 334 986 326 1014 C320 1034 300 1042 286 1036 "
          "C270 1036 258 1024 254 1006 C246 978 244 948 252 922 Z")
THUMB_L = "M312 946 C332 952 342 974 336 996 C333 1006 322 1006 320 998 C322 982 318 968 306 960 Z"
FINGERS_L = ["M266 1000 C268 1014 272 1024 278 1030", "M284 1006 C286 1020 290 1030 296 1036",
             "M302 1004 C304 1018 306 1026 310 1032"]
KNUCKLE_L = "M260 966 C274 972 292 974 310 968"

TROUSER_L = "M312 930 L506 930 L506 1000 L484 1652 L334 1652 C326 1450 316 1180 312 930 Z"
TROUSER_R = mirror(TROUSER_L)
CREASE_L = "M412 994 L409 1616"
TURNUP_L = "M333 1618 L485 1618 L484 1652 L334 1652 Z"
FOOT_DX, FOOT_DY = -12, -60   # sepatu kiri bergeser keluar; kaki dipendekkan 60
SHOE_L = ("M352 1700 L484 1700 C496 1722 506 1748 502 1768 C498 1782 476 1788 420 1788 "
          "C370 1788 334 1784 326 1772 C318 1756 332 1728 352 1700 Z")
TOECAP_L = "M310 1764 C340 1734 380 1732 418 1744 C456 1732 490 1734 516 1758 L516 1810 L310 1810 Z"
SOLE_L = tf(SHOE_L, lambda x: x, lambda y: y + 8)


def body_svg(uid):
    defs, out = [], []
    add = out.append
    n = [0]

    def cid():
        n[0] += 1
        return f'{uid}c{n[0]}'

    def clip(d):
        i = cid()
        defs.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>')
        return f'clip-path="url(#{i})"'

    def outline(d, w=OW):
        add(f'<path d="{d}" fill="none" stroke="{OL}" stroke-width="{w}" stroke-linejoin="round"/>')

    def cel(d, base, sh, dx=-24, dy=-8, w=OW, inner=None, line=True):
        """Bentuk dengan bayangan cel sabit di kanan/bawah (cahaya dari kiri atas)."""
        c = clip(d)
        add(f'<path d="{d}" fill="{sh}"/>')
        add(f'<g {c}><path d="{d}" fill="{base}" transform="translate({dx},{dy})"/></g>')
        if inner:
            inner(c)
        if line:
            outline(d, w)
        return c

    def stroke(d, color=OL, w=FINE, op=1, extra=''):
        add(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" '
            f'stroke-linejoin="round" opacity="{op}" {extra}/>')

    # ---- latar ----
    defs.append(f'<linearGradient id="{uid}bg" x1="0" y1="0" x2="0" y2="1">'
                f'<stop offset="0" stop-color="{S["bg"][0]}"/><stop offset="1" stop-color="{S["bg"][1]}"/></linearGradient>')
    add(f'<rect x="0" y="0" width="1000" height="{VH}" fill="url(#{uid}bg)"/>')
    # siluet kota Chicago
    add('<path d="M0 1500 L0 1060 L60 1060 L60 980 L104 980 L104 860 L140 860 L140 820 L160 800 L180 820 '
        'L180 980 L230 980 L230 1120 L290 1120 L290 1500 Z M1000 1500 L1000 1000 L950 1000 L950 900 '
        'L920 870 L890 900 L890 1040 L840 1040 L840 1180 L760 1180 L760 1500 Z" fill="#2a1730" opacity="0.55"/>')
    for (x, y) in ((70, 1010), (118, 900), (118, 950), (956, 1050), (900, 950), (856, 1090)):
        add(f'<rect x="{x}" y="{y}" width="14" height="20" fill="#f0b25a" opacity="0.35"/>')
    # lantai
    add('<rect x="0" y="1580" width="1000" height="200" fill="#2a1730" opacity="0.35"/>')
    add('<ellipse cx="507" cy="1722" rx="290" ry="28" fill="#140c18" opacity="0.45"/>')

    # ---- celana & sepatu ----
    for tr, crease, turn in ((TROUSER_L, CREASE_L, TURNUP_L),
                             (TROUSER_R, mirror(CREASE_L), mirror(TURNUP_L))):
        c = cel(tr, S['suit'], S['suit_sh'], dx=-30, dy=0, line=False)
        for x in range(300, 724, 24):
            stroke(f'M{x} 920 L{x + 2} 1720', S['stripe'], 2.2, 0.8, c)
        stroke(crease, S['suit_sh'], 3)
        add(f'<path d="{turn}" fill="{S["suit_sh"]}" opacity="0.55" {c}/>')
        outline(turn, FINE)
        outline(tr)
    for i, (sh, cap) in enumerate(((SHOE_L, TOECAP_L), (mirror(SHOE_L), mirror(TOECAP_L)))):
        add(f'<g transform="translate({FOOT_DX if i == 0 else -FOOT_DX},{FOOT_DY})">')
        sole = SOLE_L if i == 0 else mirror(SOLE_L)
        add(f'<path d="{sole}" fill="#1d1418" stroke="{OL}" stroke-width="{OW}" stroke-linejoin="round"/>')
        c = cel(sh, SHOE, SHOE_SH, dx=-18, dy=-6, line=False)
        add(f'<g {c}><path d="{cap}" fill="{CAP_SH}"/><path d="{cap}" fill="{CAP}" transform="translate(-16,-3)"/></g>')
        stroke(cap, OL, FINE, 1, c)
        x = 352 if i == 0 else 600
        stroke(f'M{x} 1770 C{x + 16} 1765 {x + 34} 1765 {x + 50} 1768', '#8a6a52', 3.2, 0.9)  # kilap
        cap_edge = TOECAP_L.split(' L')[0] if i == 0 else mirror(TOECAP_L.split(' L')[0])
        stroke(tf(cap_edge, lambda v: v, lambda v: v + 9), '#e9dcc6', 2.2, 0.75, f'{c} stroke-dasharray="1 9"')
        outline(sh)
        add('</g>')

    # ---- jas ----
    cj = clip(JACKET)
    add(f'<path d="{JACKET}" fill="{S["suit_sh"]}"/>')
    add(f'<g {cj}><path d="{JACKET}" fill="{S["suit"]}" transform="translate(-34,-10)"/></g>')
    for x in range(262, 760, 24):
        stroke(f'M{x} 320 L{x + 4} 1000', S['stripe'], 2.2, 0.85, cj)
    # bayangan di bawah kerah & dada
    add(f'<g {cj}><path d="{LAPEL_L}" fill="{S["suit_sh"]}" transform="translate(8,10)"/>'
        f'<path d="{LAPEL_R}" fill="{S["suit_sh"]}" transform="translate(10,10)"/></g>')
    outline(JACKET)

    # kemeja + leher + kerah + dasi
    add(f'<path d="{SHIRT_V}" fill="{S["shirt"]}"/>')
    csv = clip(SHIRT_V)
    add(f'<path d="M434 314 L580 314 L576 352 C540 374 476 374 438 352 Z" fill="{S["shirt_sh"]}" {csv}/>')
    nd, no = cs.svg_for('semi', uid + 'n', parts='neck', raw=True, over=HEAD_OVER)
    defs.append(nd)
    add(f'<g transform="{HEAD_T}">{no}</g>')
    for col in (COLLAR_L, COLLAR_R):
        add(f'<path d="{col}" fill="{S["shirt"]}" stroke="{OL}" stroke-width="{FINE}" stroke-linejoin="round"/>')
    add(f'<path d="{COLLAR_R}" fill="{S["shirt_sh"]}" opacity="0.7" {clip(COLLAR_R)}/>')
    cel(TIE, S['tie'], S['tie_sh'], dx=-8, dy=0, w=FINE)
    ct = clip(TIE)
    for y in range(380, 620, 26):  # motif garis miring dasi
        stroke(f'M470 {y + 14} L545 {y - 14}', '#b03a4c', 3, 0.6, ct)
    outline(TIE, FINE)
    cel(TIE_KNOT, S['tie'], S['tie_sh'], dx=-6, dy=0, w=FINE)

    # kerah jas (peak lapel)
    cel(LAPEL_L, S['suit'], S['suit_sh'], dx=-10, dy=-4, inner=lambda c: [
        stroke(f'M{x} 320 L{x + 4} 640', S['stripe'], 2.2, 0.85, c) for x in range(358, 520, 24)])
    cel(LAPEL_R, S['suit'], S['suit_sh'], dx=-10, dy=-4, inner=lambda c: [
        stroke(f'M{x} 320 L{x + 4} 640', S['stripe'], 2.2, 0.85, c) for x in range(502, 660, 24)])
    stroke("M404 404 L380 434", OL, FINE)          # garis jahitan kerah
    stroke(mirror("M404 404 L380 434"), OL, FINE)

    # bunga anyelir di kerah kiri
    fx, fy = 414, 452
    stroke(f'M{fx + 2} {fy + 10} L{fx + 10} {fy + 30}', '#3e6a3a', 4)
    for (dx, dy, r) in ((-9, -4, 10), (8, -6, 10), (0, 7, 10), (-4, -12, 8), (10, 6, 8)):
        add(f'<circle cx="{fx + dx}" cy="{fy + dy}" r="{r}" fill="{FLOWER}" stroke="{OL}" stroke-width="{FINE * 0.8}"/>')
    add(f'<circle cx="{fx + 4}" cy="{fy + 2}" r="7" fill="{FLOWER_SH}"/>')
    for (dx, dy) in ((-6, -6), (4, -9), (-1, 3)):
        stroke(f'M{fx + dx} {fy + dy} l5 2', '#f06070', 2)

    # kancing double-breasted, garis tutup, saku
    stroke(CLOSURE, OL, FINE)
    for (x, y) in BUTTONS:
        add(f'<circle cx="{x}" cy="{y}" r="8.5" fill="{S["band"]}" stroke="{OL}" stroke-width="{FINE * 0.8}"/>')
        add(f'<circle cx="{x - 2.5}" cy="{y - 2.5}" r="2.2" fill="#6a6070"/>')
    for fl in (FLAP_L, FLAP_R):
        add(f'<path d="{fl}" fill="{S["suit"]}" stroke="{OL}" stroke-width="{FINE}" stroke-linejoin="round"/>')
        add(f'<g {clip(fl)}><path d="{fl}" fill="{S["suit_sh"]}" opacity="0.7" transform="translate(-10,14)"/></g>')
        add(f'<path d="{fl}" fill="none" stroke="{OL}" stroke-width="{FINE}" stroke-linejoin="round"/>')
    add(f'<path d="{POCKET_SQ}" fill="{S["shirt"]}" stroke="{OL}" stroke-width="{FINE}" stroke-linejoin="round"/>')
    add(f'<path d="{BREAST_WELT}" fill="{S["suit_sh"]}" stroke="{OL}" stroke-width="{FINE}" stroke-linejoin="round"/>')

    # ---- lengan, manset, tangan ----
    for side in ('L', 'R'):
        m = (lambda d: d) if side == 'L' else mirror
        sl = m(SLEEVE_L)
        c = cel(sl, S['suit'], S['suit_sh'], dx=-22, dy=-6, line=False)
        for x in (range(226, 360, 24) if side == 'L' else range(654, 790, 24)):
            stroke(f'M{x} 350 L{x - 6} 920', S['stripe'], 2.2, 0.85, c)
        outline(sl)
        for e in ELBOW_L:
            stroke(m(e), S['suit_sh'], 3)
        hx = HAND_DX if side == 'L' else -HAND_DX
        add(f'<g transform="translate({hx},{HAND_DY})">')
        cel(m(CUFF_L), S['shirt'], S['shirt_sh'], dx=-10, dy=0, w=FINE)
        cel(m(HAND_L), S['skin'], S['skin_sh'], dx=-14, dy=-4, w=FINE * 1.3)
        cel(m(THUMB_L), S['skin'], S['skin_sh'], dx=-6, dy=-2, w=FINE * 1.3)
        for fgr in FINGERS_L:
            stroke(m(fgr), OL, FINE * 0.8)
        stroke(m(KNUCKLE_L), S['skin_sh'], 3)
        add('</g>')

    # cincin berlian di kelingking tangan kanan Capone (kiri layar = tangan kanan? -> kanan layar = tangan kiri)
    rx, ry = 1014 - 262 - HAND_DX, 1004 + HAND_DY
    add(f'<rect x="{rx - 8}" y="{ry - 5}" width="18" height="10" rx="4" fill="{GOLD}" stroke="{OL}" stroke-width="{FINE * 0.8}"/>')
    add(f'<path d="M{rx + 1} {ry - 13} L{rx + 8} {ry - 5} L{rx + 1} {ry + 3} L{rx - 6} {ry - 5} Z" fill="#f4fbff" stroke="{OL}" stroke-width="{FINE * 0.7}"/>')
    for (a, b, c2, d2) in ((rx + 1, ry - 26, rx + 1, ry - 18), (rx + 12, ry - 18, rx + 18, ry - 24),
                           (rx - 10, ry - 18, rx - 16, ry - 24)):
        stroke(f'M{a} {b} L{c2} {d2}', '#fff6c8', 2.6)

    # ---- kepala ----
    hd, ho = cs.svg_for('semi', uid + 'h', parts='head', raw=True, over=HEAD_OVER)
    defs.append(hd)
    add(f'<g transform="{HEAD_T}">{ho}</g>')

    return defs, out


def svg(uid, w, h):
    defs, out = body_svg(uid)
    return (f'<svg viewBox="0 0 1000 {VH}" width="{w}" height="{h}" xmlns="http://www.w3.org/2000/svg">'
            f'<defs>{"".join(defs)}</defs>{"".join(out)}</svg>')


def page(font_dir):
    H = 1000
    W = round(H * 1000 / VH)
    bust = cs.svg_for('semi', 'b')
    swatches = [('Kulit', S['skin']), ('Jas pinstripe', S['suit']), ('Kemeja', S['shirt']), ('Dasi', S['tie']),
                ('Fedora', S['hat']), ('Pita topi', S['band']), ('Sepatu', SHOE), ('Ujung sepatu', CAP),
                ('Anyelir', FLOWER), ('Cincin emas', GOLD)]
    sw = ''.join(f'<div class="sw"><i style="background:{c}"></i><span>{n}</span></div>' for n, c in swatches)
    notes = [
        ('Fedora abu muda', 'pita gelap, lekuk di puncak'),
        ('Jas double-breasted', 'pinstripe navy, kerah runcing, 6 kancing'),
        ('Dasi merah anggur', 'motif garis miring, kemeja putih'),
        ('Bunga anyelir merah', 'di lubang kancing kerah'),
        ('Bekas luka 3 garis', 'pipi kiri Capone (kanan layar)'),
        ('Cerutu menyala', 'selalu di sudut mulut'),
        ('Cincin berlian', 'di kelingking, berkilau'),
        ('Celana lebar 1920-an', 'lipatan bawah (turn-up)'),
        ('Sepatu two-tone', 'krem + ujung wingtip cokelat'),
    ]
    nl = ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in notes)
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{font-family:LG; src:url("{font_dir}/luckiest-guy-latin-400-normal.woff2");}}
@font-face {{font-family:FR; font-weight:600; src:url("{font_dir}/fredoka-latin-600-normal.woff2");}}
html,body{{margin:0;width:1920px;height:1080px;background:linear-gradient(#ecd3ae,#e4c49a);font-family:FR;overflow:hidden}}
.wrap{{position:absolute;inset:0;display:flex;gap:48px;padding:36px 60px}}
.frame{{position:relative;border:5px solid #2a1d2c;border-radius:22px;overflow:hidden;background:#000}}
.frame svg{{display:block}}
.badge{{position:absolute;left:18px;top:16px;font-family:LG;font-size:24px;color:#fff3dc;background:#2a1d2cd0;padding:7px 14px;border-radius:10px}}
.right{{flex:1;display:flex;flex-direction:column}}
.head{{display:flex;align-items:center;gap:26px}}
h1{{font-family:LG;font-size:70px;color:#2a1d2c;margin:0;font-weight:400;line-height:1}}
.tag{{font-family:LG;font-size:26px;color:#fff3dc;background:#2a1d2c;padding:10px 20px;border-radius:14px}}
.mid{{display:flex;gap:40px;margin-top:26px}}
ul{{list-style:none;padding:0;margin:0}}
li{{display:flex;flex-direction:column;margin-bottom:13px;border-left:6px solid #a8466a;padding-left:14px}}
li b{{font-size:26px;color:#2a1d2c}} li span{{font-size:20px;color:#5a4636}}
.pal{{display:grid;grid-template-columns:repeat(5,1fr);gap:12px 16px;margin-top:30px}}
.sw{{display:flex;align-items:center;gap:10px;font-size:19px;color:#2a1d2c}}
.foot{{margin-top:auto;font-size:22px;color:#2a1d2c;background:#fff3dc80;border-radius:14px;padding:14px 20px;line-height:1.4}}
.sw i{{width:36px;height:36px;border-radius:9px;border:3px solid #2a1d2c;display:block;flex:none}}
</style></head><body><div class="wrap">
<div class="frame" style="width:{W}px;height:{H}px">{svg('f', W, H)}<div class="badge" style="font-size:19px">FULL BODY · DEPAN</div></div>
<div class="right">
<div class="head"><h1>AL CAPONE · 1929</h1><div class="tag">PREVIEW 4: GAYA 1 FULL BODY</div></div>
<div class="mid"><div class="frame" style="width:440px;height:587px">{bust}<div class="badge">CLOSE-UP</div></div>
<ul>{nl}</ul></div>
<div class="pal">{sw}</div>
<div class="foot">Kepala sama persis dengan close-up (wajah diukur dari foto asli 1930). Pose netral ini jadi dasar rig: kepala, lengan, tangan dan kaki dipisah per bagian, jadi nanti bisa digerakkan (menunjuk, merokok, duduk, berjalan).</div>
</div></div></body></html>'''


if __name__ == '__main__':
    out = sys.argv[1]
    font_dir = sys.argv[2] if len(sys.argv) > 2 else '../public/fonts'
    open(out, 'w').write(page(font_dir))
    print('wrote', out)
