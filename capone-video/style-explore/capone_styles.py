"""Eksplorasi 4 gaya vektor untuk Al Capone (bust 1929), mirip gaya video borninlore.

Satu geometri (diukur dari foto asli 1930, domain publik) dirender dengan 4 gaya:
  1. Semi-realis garis tipis   (paling dekat ke borninlore)
  2. Garis tebal & kontras      (outline tebal, 2 tingkat bayangan, rim light)
  3. Flat tanpa outline         (bentuk warna saja)
  4. Noir 1920-an               (duotone sepia, halftone, aksen merah)

Pakai: python3 capone_styles.py <output.html>  -> lalu screenshot dengan Chromium.
"""
import sys

# ---------------- geometri (koordinat 600 x 800) ----------------
JACKET = "M-10 800 L-10 660 C30 600 100 572 160 560 L455 556 C520 568 580 600 612 650 L612 800 Z"
SHIRT = "M205 556 L300 728 L330 750 L360 728 L458 552 Z"
COLLAR_L = "M205 552 L300 612 L284 666 L190 592 Z"
COLLAR_R = "M458 550 L362 612 L378 666 L470 590 Z"
TIE_KNOT = "M304 604 L356 604 L351 644 L309 644 Z"
TIE = "M309 642 L351 642 L374 800 L286 800 Z"
LAPEL_L = "M160 560 L205 556 L292 724 L258 800 L196 800 L176 690 L128 628 L170 618 Z"
LAPEL_R = "M455 556 L458 552 L368 724 L402 800 L464 800 L484 690 L532 628 L490 618 Z"
POCKET = "M478 702 L540 690 L544 700 L482 712 Z"
POCKET_SQ = "M486 704 L496 680 L508 698 L520 676 L536 694 Z"
NECK = "M205 470 L470 470 L458 604 L214 604 Z"
NECK_SH = "M205 470 L470 470 L462 560 C400 590 300 590 210 550 Z"
EAR_L = "M146 262 C104 238 80 290 94 334 C104 372 120 404 152 408 Z"
EAR_L_IN = "M136 286 C114 284 108 320 118 350 C126 372 134 380 146 382"
EAR_R = "M492 280 C514 272 524 320 516 360 C510 386 500 396 488 398 Z"
HEAD = ("M300 52 C200 52 136 116 128 204 C120 262 134 330 150 400 C160 470 210 540 290 566 "
        "C330 580 402 578 442 550 C486 516 506 462 506 400 C512 330 506 252 496 204 C482 116 410 52 300 52 Z")
FACE_SH = ("M432 210 C470 250 496 320 494 410 C488 480 462 530 420 560 C446 500 458 430 452 360 "
           "C448 300 442 250 432 210 Z")
FACE_SH2 = "M470 300 C490 340 494 400 488 450 C478 500 460 530 440 548 C462 498 474 440 470 300 Z"
HAT_SH = "M128 196 C220 236 400 236 500 196 L500 232 C400 262 220 262 128 232 Z"
HAIR_L = "M130 236 C128 196 138 170 160 160 C150 200 148 236 152 270 C142 270 132 258 130 236 Z"
HAIR_R = "M494 236 C496 200 486 176 468 166 C476 200 478 236 476 268 C486 266 494 254 494 236 Z"
HAT_CROWN = "M140 182 C134 104 178 46 250 36 Q306 58 362 36 C432 46 480 104 474 182 Z"
HAT_CROWN_SH = "M362 40 C432 50 480 106 474 182 L420 182 C426 120 410 72 362 40 Z"
HAT_DENT = "M250 40 Q306 62 362 40 Q306 80 250 40 Z"
HAT_BAND = "M138 142 C240 156 372 156 476 142 L474 184 C372 196 240 196 140 184 Z"
HAT_BRIM = "M52 196 C110 166 200 172 306 174 C412 172 500 166 560 194 C514 220 430 214 306 214 C188 214 104 222 52 196 Z"
HAT_BRIM_SH = "M306 200 C420 200 500 198 560 194 C514 220 430 214 306 214 C188 214 104 222 52 196 C120 206 200 202 306 200 Z"
BROW_L = "M212 240 C236 212 282 206 332 224 L334 240 C292 230 252 232 216 252 Z"
BROW_R = "M392 228 C420 208 466 202 500 218 L498 232 C466 220 430 226 396 242 Z"
EYE_L = "M254 274 Q295 254 338 272 Q298 290 254 274 Z"
EYE_R = "M394 272 Q433 254 472 270 Q434 288 394 272 Z"
LID_L = "M248 266 Q295 242 342 264 L340 272 Q296 258 254 275 Z"
LID_R = "M390 264 Q433 242 476 262 L472 270 Q433 256 394 273 Z"
LIDLINE_L = "M254 274 Q296 258 340 272"
LIDLINE_R = "M394 272 Q433 256 472 270"
BAG_L = "M264 294 Q300 306 334 292"
BAG_R = "M404 292 Q436 304 466 290"
NOSE_LINE = "M354 258 C348 296 340 322 342 350"
NOSE_TIP = "M338 354 C326 372 344 388 366 380 C382 390 404 390 416 380 C434 384 444 368 430 352"
NOSE_SH = "M380 258 C392 300 402 330 430 352 C440 366 434 380 416 382 C420 360 404 330 380 258 Z"
NOSTRIL_L = (362, 374, 9, 4.5)
NOSTRIL_R = (410, 374, 9, 4.5)
LIP_U = "M298 430 C330 414 352 422 368 420 C386 420 412 414 448 430 C412 436 330 436 298 430 Z"
MOUTH = "M298 430 C340 438 410 438 448 430"
LIP_L = "M312 436 C340 468 412 470 438 436 C402 444 346 444 312 436 Z"
LIP_L_SH = "M400 446 C420 446 432 442 438 436 C430 456 414 466 396 468 C404 460 404 452 400 446 Z"
NASO_L = "M332 372 C306 396 298 420 300 442"
NASO_R = "M434 370 C458 392 462 420 454 446"
CHIN = "M342 506 C366 516 396 516 416 506"
JOWL_L = "M240 466 C252 504 278 530 302 542"
DCHIN = "M304 562 C352 588 420 582 456 552"
SCARS = [("M474 316 L446 414", 5), ("M494 350 L466 446", 4.5), ("M476 486 L446 540", 4)]
CIGAR = "M446 436 L548 466 L544 486 L440 452 Z"
CIGAR_BAND = "M470 444 L480 447 L475 464 L466 461 Z"
ASH = "M548 466 L566 471 L562 491 L544 486 Z"
EMBER = "M566 471 L572 473 L568 493 L562 491 Z"
SMOKE = "M572 470 C590 440 556 420 580 390 C600 366 570 346 590 318"

# ---------------- gaya ----------------
STYLES = {
    'semi': dict(
        name='1. SEMI-REALIS GARIS TIPIS', sub='paling mirip borninlore',
        bg=('#3a2140', '#a8466a'), ol='#1d1820', ow=3.2, fine=2.2, outline=True,
        skin='#e6b08c', skin_sh='#c98d6a', skin_sh2=None, lip='#c98479', hair='#24191a',
        suit='#30334a', suit_sh='#23253a', stripe='#4a4e6a', shirt='#f1ede4', shirt_sh='#cfc8ba',
        tie='#8e2236', tie_sh='#6a1828', hat='#cfc8bd', hat_sh='#a9a196', band='#2a2428',
        eye='#fbf7ef', iris='#3a2418', scar='#a35546', cigar='#6e4426', ash='#9a948c', ember='#ff8a3a',
        smoke='#e9d9f0', rim=None, halftone=False, paper=False),
    'bold': dict(
        name='2. GARIS TEBAL & KONTRAS', sub='outline tebal, 2 bayangan, rim light',
        bg=('#140c14', '#6a1622'), ol='#0e0a0e', ow=6.5, fine=3.4, outline=True,
        skin='#eab08a', skin_sh='#c07a58', skin_sh2='#94553c', lip='#b96a60', hair='#120c0c',
        suit='#232742', suit_sh='#161829', stripe='#3a3f62', shirt='#f6f2ea', shirt_sh='#c4bcae',
        tie='#a8182e', tie_sh='#701020', hat='#d6d0c4', hat_sh='#9c9488', band='#151012',
        eye='#ffffff', iris='#2a1810', scar='#b0402e', cigar='#5e3418', ash='#a8a29a', ember='#ffb02e',
        smoke='#f4d2c8', rim='#ffcf9e', halftone=False, paper=False),
    'flat': dict(
        name='3. FLAT TANPA OUTLINE', sub='bentuk warna saja, modern & bersih',
        bg=('#1d4a52', '#3e8a8a'), ol=None, ow=0, fine=2.4, outline=False,
        skin='#efbd98', skin_sh='#d79a78', skin_sh2=None, lip='#d08c80', hair='#2e2224',
        suit='#3a3f5c', suit_sh='#2c3048', stripe='#4d5375', shirt='#f4f0e8', shirt_sh='#d8d2c6',
        tie='#c0394a', tie_sh='#9a2a3a', hat='#e2ddd4', hat_sh='#bdb6aa', band='#3a2e34',
        eye='#ffffff', iris='#4a3020', scar='#b8664f', cigar='#7a4a2a', ash='#b4aea6', ember='#ff9c4a',
        smoke='#d8f0ee', rim=None, halftone=False, paper=False, featline='#5a3a30'),
    'noir': dict(
        name='4. NOIR 1920-AN', sub='duotone sepia, halftone, aksen merah',
        bg=('#efe2c4', '#d9c49a'), ol='#2a1c14', ow=3.8, fine=2.6, outline=True,
        skin='#e7d3ad', skin_sh='#b89a72', skin_sh2=None, lip='#b89a72', hair='#2a1c14',
        suit='#4a3a2c', suit_sh='#2a1c14', stripe='#6a5644', shirt='#f4ead2', shirt_sh='#cdb894',
        tie='#a3242c', tie_sh='#7a161e', hat='#d9c8a6', hat_sh='#a88f6a', band='#2a1c14',
        eye='#f4ead2', iris='#2a1c14', scar='#a3242c', cigar='#5a3e28', ash='#a8987e', ember='#c8302a',
        smoke='#5a4636', rim=None, halftone=True, paper=True),
}


def svg_for(key, uid, parts='all', raw=False, over=None):
    """parts: 'all' = bust lengkap; 'neck' = leher saja; 'head' = kepala tanpa leher/badan/latar. raw=True -> (defs, isi)."""
    s = {**STYLES[key], **(over or {})}
    ol = s['ol'] or 'none'
    ow = s['ow'] if s['outline'] else 0
    fine = s['fine']
    featline = s.get('featline') or s['ol']
    out = []
    add = out.append
    defs = []

    def shape(d, fill, stroke=True, sw=None, extra=''):
        if s['outline'] and stroke:
            add(f'<path d="{d}" fill="{fill}" stroke="{ol}" stroke-width="{sw or ow}" stroke-linejoin="round" {extra}/>')
        else:
            add(f'<path d="{d}" fill="{fill}" {extra}/>')

    def clip(cid, d):
        defs.append(f'<clipPath id="{uid}{cid}"><path d="{d}"/></clipPath>')
        return f'clip-path="url(#{uid}{cid})"'

    def shade(d, fill, clipattr, op=1):
        add(f'<path d="{d}" fill="{fill}" opacity="{op}" {clipattr}/>')
        if s['halftone']:
            add(f'<path d="{d}" fill="url(#{uid}ht)" {clipattr}/>')

    def line(d, color=None, w=None, cap='round'):
        add(f'<path d="{d}" fill="none" stroke="{color or featline}" stroke-width="{w or fine}" stroke-linecap="{cap}" stroke-linejoin="round"/>')

    # latar
    defs.append(f'<linearGradient id="{uid}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{s["bg"][0]}"/><stop offset="1" stop-color="{s["bg"][1]}"/></linearGradient>')
    if s['halftone']:
        defs.append(f'<pattern id="{uid}ht" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.5" cy="4.5" r="2.1" fill="{s["ol"]}" opacity="0.55"/></pattern>')
    if parts == 'all':
        add(f'<rect x="-20" y="-20" width="640" height="840" fill="url(#{uid}bg)"/>')
        if key == 'semi':  # siluet kota Chicago tipis
            add('<path d="M0 520 L0 430 L40 430 L40 380 L70 380 L70 300 L96 300 L96 380 L130 380 L130 450 L170 450 L170 520 Z M600 520 L600 360 L566 360 L566 300 L546 280 L526 300 L526 400 L490 400 L490 520 Z" fill="#2a1730" opacity="0.55"/>')
        if key == 'bold':
            add('<circle cx="300" cy="320" r="300" fill="#a3242c" opacity="0.35"/>')
        if key == 'flat':
            for i, y in enumerate(range(80, 760, 120)):
                add(f'<rect x="{20 + (i % 2) * 40}" y="{y}" width="{520 - (i % 3) * 60}" height="18" rx="9" fill="#ffffff" opacity="0.06"/>')
        if key == 'noir':
            add('<rect x="-20" y="-20" width="640" height="840" fill="url(#' + uid + 'ht)" opacity="0.12"/>')
            add('<path d="M0 640 L600 520 L600 800 L0 800 Z" fill="#2a1c14" opacity="0.12"/>')

    # badan
    if parts == 'all':
        cj = clip('j', JACKET)
        shape(JACKET, s['suit'])
        for x in range(-10, 620, 26):
            add(f'<path d="M{x} 560 L{x + 6} 800" stroke="{s["stripe"]}" stroke-width="2" {cj}/>')
        shade("M330 556 L455 556 C520 568 580 600 612 650 L612 800 L380 800 Z", s['suit_sh'], cj)
        shape(SHIRT, s['shirt'])
        cs = clip('s', SHIRT)
        shade("M205 556 L458 552 L440 590 C380 610 280 610 222 590 Z", s['shirt_sh'], cs)
    if parts in ('all', 'neck'):
        shape(NECK, s['skin'])
        shade(NECK_SH, s['skin_sh'], clip('n', NECK))
    if parts == 'all':
        shape(COLLAR_L, s['shirt'])
        shape(COLLAR_R, s['shirt'])
        shade(COLLAR_R, s['shirt_sh'], clip('cr', COLLAR_R), 0.7)
        shape(TIE, s['tie'])
        shade("M330 642 L351 642 L374 800 L330 800 Z", s['tie_sh'], clip('t', TIE))
        shape(TIE_KNOT, s['tie'])
        shape(LAPEL_L, s['suit'])
        shape(LAPEL_R, s['suit'])
        shade(LAPEL_R, s['suit_sh'], clip('lr', LAPEL_R), 0.8)
        shape(POCKET, s['suit_sh'])
        shape(POCKET_SQ, s['shirt'], sw=ow * 0.7)
        if s['rim']:
            add(f'<path d="M-10 660 C30 600 100 572 160 560" fill="none" stroke="{s["rim"]}" stroke-width="5" stroke-linecap="round"/>')

    if parts == 'neck':
        return (''.join(defs), ''.join(out)) if raw else ''
    # kepala
    shape(EAR_L, s['skin'])
    line(EAR_L_IN, s['skin_sh'] if not s['outline'] else featline, fine)
    shape(EAR_R, s['skin'])
    shade(EAR_R, s['skin_sh'], clip('er', EAR_R))
    shape(HEAD, s['skin'])
    ch = clip('h', HEAD)
    shade(FACE_SH, s['skin_sh'], ch)
    if s['skin_sh2']:
        shade(FACE_SH2, s['skin_sh2'], ch)
    shade(NOSE_SH, s['skin_sh'], ch)
    shade(HAT_SH, s['skin_sh2'] or s['skin_sh'], ch, 0.85)
    shade("M300 562 C352 588 420 582 456 552 L470 600 L220 600 Z", s['skin_sh'], ch)
    if s['rim']:
        add(f'<path d="M140 250 C128 320 140 380 156 420" fill="none" stroke="{s["rim"]}" stroke-width="5" stroke-linecap="round" {ch}/>')
    shape(HAIR_L, s['hair'], sw=ow * 0.6)
    shape(HAIR_R, s['hair'], sw=ow * 0.6)

    # alis, mata
    shape(BROW_L, s['hair'], sw=ow * 0.5)
    shape(BROW_R, s['hair'], sw=ow * 0.5)
    for eye, lid, lidline, (cx, cy) in ((EYE_L, LID_L, LIDLINE_L, (296, 274)), (EYE_R, LID_R, LIDLINE_R, (433, 272))):
        add(f'<path d="{eye}" fill="{s["eye"]}"/>')
        ce = clip('e' + str(cx), eye)
        add(f'<circle cx="{cx}" cy="{cy}" r="11" fill="{s["iris"]}" {ce}/>')
        add(f'<circle cx="{cx - 3}" cy="{cy - 3}" r="2.6" fill="#ffffff" {ce}/>')
        add(f'<path d="{lid}" fill="{s["skin_sh"]}"/>')
        line(lidline, s['ol'] or featline, fine * 1.6)
    line(BAG_L, s['skin_sh'] if not s['outline'] else featline, fine * 0.7)
    line(BAG_R, s['skin_sh'] if not s['outline'] else featline, fine * 0.7)

    # hidung
    line(NOSE_LINE, featline if s['outline'] else s['skin_sh'], fine)
    line(NOSE_TIP, featline, fine)
    for (x, y, rx, ry) in (NOSTRIL_L, NOSTRIL_R):
        add(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{s["skin_sh2"] or "#6a3a2c" if key != "noir" else s["ol"]}"/>')

    # mulut, kerutan
    add(f'<path d="{LIP_U}" fill="{s["lip"]}"/>')
    add(f'<path d="{LIP_L}" fill="{s["skin"]}"/>')
    shade(LIP_L_SH, s['skin_sh'], clip('ll', LIP_L))
    line(LIP_L, featline, fine * 0.8) if s['outline'] else None
    line(MOUTH, featline, fine * 1.3)
    for d in (NASO_L, NASO_R, CHIN, JOWL_L, DCHIN):
        line(d, s['skin_sh'] if key in ('flat', 'semi') else featline, fine * (0.9 if key != 'bold' else 1.1))

    # bekas luka (pipi kiri Capone = kanan layar)
    for d, w in SCARS:
        line(d, s['scar'], w)
        line(d, '#f6d6c0' if key != 'noir' else '#f4ead2', w * 0.32)

    # cerutu di mulut
    shape(CIGAR, s['cigar'], sw=ow * 0.8)
    add(f'<path d="{CIGAR_BAND}" fill="{s["tie"]}"/>')
    shape(ASH, s['ash'], sw=ow * 0.8)
    add(f'<path d="{EMBER}" fill="{s["ember"]}"/>')
    add(f'<path d="{SMOKE}" fill="none" stroke="{s["smoke"]}" stroke-width="7" stroke-linecap="round" opacity="0.55"/>')

    # fedora
    shape(HAT_BRIM, s['hat'])
    shade(HAT_BRIM_SH, s['hat_sh'], clip('hb', HAT_BRIM))
    shape(HAT_CROWN, s['hat'])
    chc = clip('hc', HAT_CROWN)
    shade(HAT_CROWN_SH, s['hat_sh'], chc)
    add(f'<path d="{HAT_DENT}" fill="{s["hat_sh"]}" {chc}/>')
    shape(HAT_BAND, s['band'], sw=ow * 0.7)
    if s['rim']:
        add(f'<path d="M146 170 C138 110 172 60 236 42" fill="none" stroke="{s["rim"]}" stroke-width="5" stroke-linecap="round"/>')

    if raw:
        return ''.join(defs), ''.join(out)
    if s['paper']:
        add(f'<rect x="-20" y="-20" width="640" height="840" fill="#b89a6a" opacity="0.10" style="mix-blend-mode:multiply"/>')

    return (f'<svg viewBox="0 0 600 800" width="440" height="587" xmlns="http://www.w3.org/2000/svg">'
            f'<defs>{"".join(defs)}</defs>{"".join(out)}</svg>')


def page(font_dir):
    cards = []
    for i, k in enumerate(STYLES):
        st = STYLES[k]
        cards.append(f'''<div class="card"><div class="frame">{svg_for(k, "u" + str(i))}</div>
<div class="lab">{st["name"]}</div><div class="sub">{st["sub"]}</div></div>''')
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{font-family:LG; src:url("{font_dir}/luckiest-guy-latin-400-normal.woff2");}}
@font-face {{font-family:FR; font-weight:600; src:url("{font_dir}/fredoka-latin-600-normal.woff2");}}
html,body{{margin:0;width:1920px;height:1080px;background:linear-gradient(#ecd3ae,#e4c49a);font-family:FR;}}
.top{{display:flex;justify-content:space-between;align-items:center;padding:44px 60px 0}}
h1{{font-family:LG;font-size:64px;color:#2a1d2c;margin:0;font-weight:400}}
.tag{{font-family:LG;font-size:30px;color:#fff3dc;background:#2a1d2c;padding:12px 26px;border-radius:14px}}
.row{{display:flex;justify-content:center;gap:28px;margin-top:40px}}
.card{{display:flex;flex-direction:column;align-items:center}}
.frame{{width:440px;height:587px;border:5px solid #2a1d2c;border-radius:22px;overflow:hidden;background:#000}}
.frame svg{{display:block}}
.lab{{font-family:LG;font-size:31px;color:#2a1d2c;margin-top:16px}}
.sub{{font-size:21px;color:#5a4636;margin-top:2px}}
.note{{position:absolute;left:60px;right:60px;bottom:34px;font-size:23px;color:#2a1d2c}}
</style></head><body>
<div class="top"><h1>AL CAPONE · 1929</h1><div class="tag">PREVIEW 3: 4 GAYA VEKTOR</div></div>
<div class="row">{"".join(cards)}</div>
<div class="note">Satu gambar dasar (wajah diukur dari foto asli 1930), dirender dengan 4 gaya. Proporsi dewasa seperti video borninlore. Bekas luka di pipi kiri Capone (kanan layar), cerutu di sudut mulut.</div>
</body></html>'''


if __name__ == '__main__':
    out = sys.argv[1]
    font_dir = sys.argv[2] if len(sys.argv) > 2 else '../public/fonts'
    open(out, 'w').write(page(font_dir))
    print('wrote', out)
