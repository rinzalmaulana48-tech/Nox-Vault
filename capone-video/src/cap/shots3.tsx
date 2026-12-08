// BAB V (BANTUAN TERBESAR) · BAB VI (BUNGA)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Dim, Quote, Newspaper, Counter, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Torrio, OBanion, Gangster, Cop, Judge, Mayor, Worker, Waiter, OUT, shade} from './chars';
import {Sky, Skyline, Building, Bricks, Window, StreetLamp, Glow, Backdrop, Photo, Silhouette, Bulb, Chalkboard, Barrel, Bottle, Envelope, Money, Car, Flowers, Wreath, Ship, Keys, Ticket, Calendar, Desk, DeskLamp, Spot, R, P, Ln, CelBox} from './world';
import {SP, Room, Frame, ShadowMan, scr} from './shot';
import {up, NightCity} from './shots1';

const Paper: React.FC<{id: string}> = ({id}) => (
  <g>
    <defs><radialGradient id={id} cx="50%" cy="50%" r="70%"><stop offset="0" stopColor="#efe2c4" /><stop offset="1" stopColor="#c8b088" /></radialGradient></defs>
    <rect x={-700} y={-700} width={3320} height={2480} fill={`url(#${id})`} />
  </g>
);

// ================= BAB V =================
// S39 peta: Brooklyn -> Chicago
export const S39: React.FC<SP> = ({f, d, a}) => {
  const t = pr(f, a(173.6), a(175.2), io);
  const cam = camKeys(f, [[0, {x: 1150, y: 540, z: 1.0}], [d, {x: 1120, y: 520, z: 1.08}]]);
  const path = 'M1540 560 C1380 420 1100 380 760 470';
  return (
    <>
      <Camera cam={cam} bg="#c8b088">
        <Layer p={1}><W>
          <Paper id="s39p" />
          {P('M600 260 C640 200 720 220 730 300 C740 420 700 520 650 560 C610 520 590 400 600 260 Z', '#8ab0c0', 4)}
          {P('M760 220 C860 160 1000 180 1080 240 C1020 280 900 260 820 300 C780 290 760 260 760 220 Z', '#8ab0c0', 4)}
          {P('M1100 300 C1180 270 1280 290 1300 330 C1230 350 1150 350 1100 300 Z', '#8ab0c0', 4)}
          {P('M1600 300 L1700 280 L1760 520 L1720 820 L1640 900 L1600 600 Z', '#8ab0c0', 4)}
          {Ln('M200 700 C600 720 1000 690 1580 700', '#a8906a', 3)}
          <path d={path} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="22 16" pathLength={1000} strokeDashoffset={0} opacity={0.25} />
          <path d={path} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} />
          <circle cx={1540} cy={560} r={22} fill={OL} /><text x={1560} y={620} fontFamily="Luckiest Guy" fontSize={56} fill={OL}>BROOKLYN</text>
          <circle cx={760} cy={470} r={22 * (t > 0.95 ? pop(f, a(175.2), 8) : 1)} fill={RED} stroke={OL} strokeWidth={4} /><text x={620} y={420} fontFamily="Luckiest Guy" fontSize={64} fill={OL} opacity={pr(f, a(174.4), a(174.9))}>CHICAGO</text>
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="1919" sub="Torrio calls" />
      {f > a(173.6) ? <Quote f={f} at={a(173.6)} text={'TORRIO: "Come to Chicago, kid."'} x={1300} y={200} w={640} size={44} /> : null}
    </>
  );
};

// S40 Januari 1920: hadiah terbesar — larangan alkohol
export const S40: React.FC<SP> = ({f, d, a}) => {
  const tg = a(178.7), tb = a(181.3);
  const open = pr(f, tb - 10, tb, eo);
  const cam = camKeys(f, [[0, {z: 1.0}], [d, {z: 1.1}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={1}><W>
          <Backdrop id="s40b" c1="#6e1634" c2="#1d1020" rays f={f} />
          <g transform={`translate(560 ${lerp(-500, 0, pr(f, 0, 14, eo))})`}><Calendar x={0} y={520} s={1.1} month="JANUARY" day="16" year="1920" r={-5} /></g>
          {f >= tg ? (
            <g transform={`translate(1340 640) scale(${pop(f, tg, 10)})`}>
              <CelBox x={-200} y={-160} w={400} h={300} c="#3a7a5a" />
              {R(-30, -160, 60, 300, GOLD, 4)}
              <g transform={`translate(0 ${-160 - open * 160}) rotate(${-open * 25})`}><CelBox x={-230} y={-60} w={460} h={70} c="#2e6a4a" />{R(-30, -60, 60, 70, GOLD, 4)}
                {P('M0 -60 C-80 -150 -140 -70 0 -60 Z M0 -60 C80 -150 140 -70 0 -60 Z', GOLD, 4)}</g>
              <text x={0} y={40} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={44} fill={CREAM} stroke={OL} strokeWidth={5} paintOrder="stroke">A GIFT</text>
            </g>
          ) : null}
        </W></Layer>
      </Camera>
      {f > tg && f < tb ? <Big f={f} at={tg + 4} text="THE GREATEST FAVOR" x={1340} y={220} size={80} color={GOLD} /> : null}
      <Newspaper f={f} at={tb} head="NATION GOES DRY!" sub="ALCOHOL BANNED · PROHIBITION BEGINS" x={1250} y={520} w={780} rot={4} date="JAN 17, 1920" />
    </>
  );
};

// S41 bir ilegal, peminum jadi pelanggan
export const S41: React.FC<SP> = ({f, d, a}) => {
  const ti = a(185.5), tc = a(186.6);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.2}], [tc, {x: 960, y: 540, z: 1.05}], [d, {x: 960, y: 540, z: 1.0}]]);
  const mug = (x: number, s: number) => (
    <g transform={`translate(${x} 640) scale(${s})`}>
      {P('M-110 -220 L110 -220 L96 120 L-96 120 Z', '#e8b040')}{P('M40 -220 L110 -220 L96 120 L30 120 Z', '#c88a20', 0)}{P('M-110 -220 L110 -220 L96 120 L-96 120 Z', 'none')}
      {P('M-120 -220 C-130 -300 130 -300 120 -220 Z', '#fff6e8')}
      {P('M110 -150 C200 -150 200 40 100 40', 'none', 22)}{P('M110 -150 C200 -150 200 40 100 40', 'none', 10, {stroke: '#f0e0b0'})}
    </g>
  );
  return (
    <>
      <Camera cam={cam} bg="#2a1c18">
        <Layer p={1}><W>
          <Backdrop id="s41b" c1="#5a3a24" c2="#1a0c08" />
          {f < tc ? mug(960, 1.3) : null}
          {f >= tc ? Array.from({length: 7}).map((_, i) => {
            const x = 240 + i * 240, at = tc + i * 3;
            const turn = pr(f, at + 8, at + 16, eo);
            return <g key={i}>
              <g opacity={1 - turn}><Silhouette x={x} y={940} s={0.9} c="#1d1220" /></g>
              <g transform={`translate(${x} 700) scale(${turn})`}><circle cx={0} cy={0} r={90} fill={GOLD} stroke={OL} strokeWidth={6} /><text x={0} y={34} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill="#3a7a3a">$</text></g>
            </g>;
          }) : null}
        </W></Layer>
      </Camera>
      {f >= ti && f < tc ? <Remember f={f} at={ti} x={960} y={560} text="ILLEGAL" size={150} rot={-10} /> : null}
      {f >= tc + 10 ? <Big f={f} at={tc + 10} text="EVERY DRINKER = A CUSTOMER" x={960} y={200} size={74} color={CREAM} /> : null}
    </>
  );
};

// S42 seseorang harus menjualnya — kamu
export const S42: React.FC<SP> = ({f, d, a}) => {
  const ty = a(190.7);
  const step = pr(f, ty - 8, ty + 6, eo);
  const cam = camKeys(f, [[0, {x: 960, y: 600, z: 1.0}], [d, {x: 960, y: 480, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#0c0810">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#120a14', 0)}
          {R(-700, 960, 3320, 800, '#1d1418', 0)}
          <Spot x={960} w={640} o={0.12 + 0.3 * step} id="s42s" />
          {f < ty ? Array.from({length: 5}).map((_, i) => <text key={i} x={300 + i * 330} y={400 + (i % 2) * 120} fontFamily="Luckiest Guy" fontSize={110} fill="#3a2a3a" opacity={0.6 + 0.3 * Math.sin(f / 6 + i)}>?</text>) : null}
          <Capone f={f} uid="s42c" era="brown" x={lerp(1500, 960, step)} y={1040} h={880} mouth={step > 0.8 ? 'smile' : 'neutral'} opacity={0.25 + 0.75 * step}
            pose={{legL: step < 1 ? Math.sin(f * 0.5) * 14 : 0, legR: step < 1 ? -Math.sin(f * 0.5) * 14 : 0}} />
        </W></Layer>
      </Camera>
      {f > ty + 6 ? <Big f={f} at={ty + 6} text="YOU." x={1440} y={330} size={160} color={GOLD} /> : null}
    </>
  );
};

// S43 montase: pabrik bir / truk / speakeasy / suap
export const S43: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(194.6), a(195.6), a(196.5), a(197.6)];
  const names = ['BREWERIES', 'TRUCKS', 'SPEAKEASIES', 'PAYOFFS'];
  const panel = (i: number) => {
    const x = (i % 2) * 960, y = Math.floor(i / 2) * 540;
    const s = pop(f, ts[i], 10);
    return f >= ts[i] ? (
      <g key={i} transform={`translate(${x + 480} ${y + 270}) scale(${s}) translate(${-480} ${-270})`}>
        <defs><clipPath id={'s43c' + i}><rect x={10} y={10} width={940} height={520} rx={18} /></clipPath></defs>
        <g clipPath={`url(#s43c${i})`}>
          {i === 0 ? <g>{R(0, 0, 960, 540, '#7a4a3a', 0)}<Bricks x={0} y={0} w={960} h={540} c="#8a5a44" id="s43b0" />{[0, 1, 2].map((k) => <Barrel key={k} x={220 + k * 260} y={500} s={1.2} label="XXX" />)}{R(700, 0, 90, 200, '#5a5a62', 3)}{[0, 1].map((k) => { const t = ((f + k * 30) % 60) / 60; return <circle key={k} cx={745 + t * 40} cy={-t * 100 + 40} r={40 + t * 30} fill="#d8d2c8" opacity={0.6 * (1 - t)} />; })}</g> : null}
          {i === 1 ? <g>{R(0, 0, 960, 540, '#2a2040', 0)}<Skyline far y={380} c="#3a2848" seed="s43t" />{R(0, 420, 960, 140, '#3a3440', 0)}<Car x={lerp(1300, 520, pr(f, ts[1], ts[1] + 40))} y={470} s={0.75} truck f={f} spin /></g> : null}
          {i === 2 ? <g>{R(0, 0, 960, 540, '#5a2a2a', 0)}{Array.from({length: 4}).map((_, k) => <Glow key={k} id={'s43g' + k} x={120 + k * 240} y={80} r={180} c="#ffcf7a" o={0.4} />)}{R(0, 360, 960, 40, '#3a1a14')}{Array.from({length: 7}).map((_, k) => <Bottle key={k} x={80 + k * 130} y={360} s={0.7} c={['#3a7a4a', '#7a4a24'][k % 2]} />)}{[0, 1, 2].map((k) => <Silhouette key={k} x={220 + k * 260} y={560} s={0.6} c="#1d1220" arms={k === 1 ? 'up' : 'down'} />)}<text x={480} y={200} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={70} fill="#ffe0ea" stroke="#ff4a7a" strokeWidth={3}>JAZZ</text></g> : null}
          {i === 3 ? <g>{R(0, 0, 960, 540, '#2e4a3e', 0)}{[0, 1, 2, 3, 4].map((k) => <Envelope key={k} x={200 + k * 140} y={300 + Math.sin(f / 8 + k) * 20} s={0.9} r={(k - 2) * 8} />)}</g> : null}
        </g>
        {R(10, 10, 940, 520, 'none', 8, 18)}
        <g transform="translate(40 60)">{R(0, -40, names[i].length * 34 + 40, 64, RED, 4, 10)}<text x={20} y={10} fontFamily="Luckiest Guy" fontSize={50} fill={CREAM}>{names[i]}</text></g>
      </g>
    ) : null;
  };
  return (
    <Camera cam={{x: 960, y: 540, z: 1}} bg="#1d1418">
      <Layer p={1}><W>
        {f < ts[0] ? <g>
          <Backdrop id="s43bb" c1="#3a2a3a" c2="#120a12" />
          <Capone f={f} uid="s43c" era="brown" x={960} y={1050} h={860} mouth="talk" seed={2} pose={{armR: 40, elbR: -90, handR: 'point', foreFrontR: true}} />
          <Chalkboard x={500} y={360} w={520} h={300} lines={['BUSINESS', '101']} f={f} at={6} />
        </g> : null}
        {[0, 1, 2, 3].map(panel)}
      </W></Layer>
    </Camera>
  );
};

// S44 polisi, hakim, anggota dewan — semua dapat amplop
export const S44: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(198.9), a(199.6), a(200.4)];
  const tfr = a(203.1);
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.1}], [d, {x: 960, y: 560, z: 1.0}]]);
  const who = [
    (x: number, m: 'grin' | 'neutral') => <Cop f={f} uid="s44a" x={x} y={1040} h={820} mouth={m} seed={1} pose={{armR: 50, elbR: -50, handR: 'hold', propR: up('R', 50, -50, <Envelope x={0} y={30} s={0.7} />)}} />,
    (x: number, m: 'grin' | 'neutral') => <Judge f={f} uid="s44b" x={x} y={1040} h={820} mouth={m} seed={2} face={{brow: 'neutral'}} pose={{armR: 50, elbR: -50, handR: 'hold', propR: up('R', 50, -50, <Envelope x={0} y={30} s={0.7} />)}} />,
    (x: number, m: 'grin' | 'neutral') => <Mayor f={f} uid="s44c" x={x} y={1040} h={820} mouth={m} seed={3} outfit={OUT.dark} pose={{armR: 50, elbR: -50, handR: 'hold', propR: up('R', 50, -50, <Envelope x={0} y={30} s={0.7} />)}} />,
  ];
  const labels = ['COPS', 'JUDGES', 'ALDERMEN'];
  return (
    <>
      <Camera cam={cam} bg="#3a2a2a">
        <Layer p={0.6}><W><Room uid="s44" wall="#7a5a4a" floor="#4a3022" wains="#5a3a2a" y={880} stripe /></W></Layer>
        <Layer p={1}><W>
          {who.map((W2, i) => f >= ts[i] ? <g key={i} opacity={pr(f, ts[i], ts[i] + 5)}>{W2(420 + i * 540, f > tfr ? 'grin' : 'neutral')}</g> : null)}
        </W></Layer>
      </Camera>
      {labels.map((l, i) => f >= ts[i] ? <div key={i} style={{position: 'absolute', left: scr(cam, 420 + i * 540, 0)[0], transform: `translateX(-50%) scale(${pop(f, ts[i], 8)})`, fontFamily: FONT.title, fontSize: 64, top: 60, color: CREAM, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill'}}>{l}</div> : null)}
      {f > tfr ? <Big f={f} at={tfr} text="EVERYBODY STAYS FRIENDLY" x={960} y={190} size={66} color={GOLD} /> : null}
    </>
  );
};

// S45 "Kamu tidak menjual bir. Kamu menjual jasa."
export const S45: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 900, y: 480, z: 1.2}], [a(207.8), {x: 960, y: 460, z: 1.3}], [d, {x: 980, y: 440, z: 1.4}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c18">
        <Layer p={0.7}><W>
          <Room uid="s45" wall="#4a3a3a" floor="#2a1c18" wains="#3a2a24" y={880} />
          <Window id="s45w" x={1380} y={140} w={360} h={400} sky="#1a1030"><Skyline far y={560} c="#3a2848" seed="s45s" /></Window>
        </W></Layer>
        <Layer p={1}><W>
          <Torrio f={f} uid="s45t" x={700} y={1080} h={760} mouth="talk" seed={4} pose={{armR: 30, elbR: -100, handR: 'point', foreFrontR: true}} />
          <Capone f={f} uid="s45c" era="brown" x={1200} y={1100} h={900} flip look={-1} mouth={f > a(208.2) ? 'smile' : 'neutral'} />
          <Desk x={960} y={860} w={1100} />
          <DeskLamp x={1200} y={860} id="s45l" s={0.9} />
          <Money x={760} y={860} s={0.8} n={3} />
        </W></Layer>
      </Camera>
      {f > a(205.3) ? <Quote f={f} at={a(205.3)} text={'"You don\'t sell beer."'} x={660} y={190} w={640} size={52} tail="l" /> : null}
      {f > a(207.8) ? <Quote f={f} at={a(207.8)} text={'"You sell SERVICE."'} x={700} y={330} w={640} size={60} tail="l" /> : null}
    </>
  );
};

// ================= BAB VI =================
// S46 satu-satunya masalah: memakai bunga
export const S46: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 520, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#1d2a1d">
        <Layer p={1}><W>
          <Backdrop id="s46b" c1="#2e5a3a" c2="#0c1a10" />
          {Array.from({length: 26}).map((_, i) => { const t = ((f * 1.4 + i * 53) % 300) / 300; const x = (i * 173) % 2000 - 40; return <g key={i} transform={`translate(${x + Math.sin(f / 16 + i) * 40} ${-120 + t * 1300}) rotate(${f * 2 + i * 30})`}><circle r={22} fill={['#c8283c', '#f0f0e6', '#e8b040', '#c84a8a'][i % 4]} stroke={OL} strokeWidth={3} /><circle r={8} fill="#7a1a24" /></g>; })}
          <Flowers x={960} y={940} s={1.9} f={f} />
        </W></Layer>
      </Camera>
      <Big f={f} at={a(211.1)} text="WEARS FLOWERS" x={960} y={170} size={100} color={CREAM} shadow="#2e5a3a" />
    </>
  );
};

// S47 peta Chicago: North Side milik O'Banion
export const S47: React.FC<SP> = ({f, d, a}) => {
  const tn = a(213.9);
  const fill = pr(f, tn - 4, tn + 10, eo);
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [d, {x: 850, y: 480, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#c8b088">
        <Layer p={1}><W>
          <Paper id="s47p" />
          {P('M1400 -700 L2620 -700 L2620 1780 L1320 1780 C1360 1200 1300 900 1380 500 C1420 200 1360 0 1400 -700 Z', '#8ab0c0', 5)}
          {Array.from({length: 16}).map((_, i) => Ln(`M${180 + i * 75} -100 L${180 + i * 75} 1200`, '#b8a078', 2))}
          {Array.from({length: 18}).map((_, i) => Ln(`M100 ${-80 + i * 75} L1360 ${-80 + i * 75}`, '#b8a078', 2))}
          <path d="M150 -100 L1360 -100 L1360 440 L150 440 Z" fill="#3e8a4a" opacity={0.55 * fill} />
          <path d="M150 560 L1360 560 L1360 1200 L150 1200 Z" fill="#8a3a3a" opacity={0.4 * fill} />
          {P('M100 480 C400 470 700 520 1000 490 C1150 475 1260 500 1360 500', 'none', 16, {stroke: '#6a9ab0'})}
          <text x={750} y={120} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill={CREAM} stroke={OL} strokeWidth={7} paintOrder="stroke" opacity={fill}>NORTH SIDE</text>
          <text x={750} y={720} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={80} fill={CREAM} stroke={OL} strokeWidth={7} paintOrder="stroke" opacity={fill}>SOUTH SIDE · YOU</text>
          <Flowers x={750} y={380} s={0.7} f={f} />
        </W></Layer>
      </Camera>
      <NameLabel f={f} at={a(212.9)} x={1350} y={330} tx={scr(cam, 850, 300)[0]} ty={scr(cam, 850, 300)[1]} name="DEAN O'BANION" sub="runs the North Side" />
    </>
  );
};

// S48 toko bunga — siang hari
export const S48: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.1}], [d, {x: 1000, y: 480, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#e8e0c8">
        <Layer p={0.7}><W>
          <Room uid="s48" wall="#e8dcc0" floor="#a88a6a" wains="#6a8a6a" y={880} stripe />
          <Window id="s48w" x={1360} y={120} w={420} h={420} sky="#c8e0f0" />
          {R(-200, 560, 2400, 40, '#7a5a3a')}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <Flowers key={i} x={-60 + i * 300} y={560} s={0.6} f={f + i * 10} c={i % 2 ? ['#f0f0e6', '#e8b040'] : ['#c8283c', '#c84a8a']} />)}
        </W></Layer>
        <Layer p={1}><W>
          <OBanion f={f} uid="s48o" x={800} y={1080} h={900} mouth="smile" seed={2} pose={{armL: 24, elbL: -80, armR: 24, elbR: -80, foreFrontL: true, foreFrontR: true}} />
          {R(400, 840, 900, 40, '#6a4a2a')}{R(430, 880, 840, 300, '#5a3a1a')}
          <Flowers x={800} y={840} s={1.0} f={f} />
          <g transform="translate(1120 840)">{R(-90, -60, 180, 60, '#f6f0e0', 3)}<text x={0} y={-20} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={34} fill={OL}>FUNERALS</text></g>
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="BY DAY" sub="Schofield's Flower Shop" />
    </>
  );
};

// S49 malam: membajak truk minuman, tertawa di koran
export const S49: React.FC<SP> = ({f, d, a}) => {
  const th = a(221.0), tl = a(222.8);
  const stop = pr(f, 0, th, io);
  const cam = camKeys(f, [[0, {x: 1100, y: 600, z: 1.0}], [th, {x: 960, y: 560, z: 1.1}], [d, {x: 900, y: 520, z: 1.2}]]);
  return (
    <>
      <Camera cam={cam} bg="#0c0814">
        <NightCity uid="s49" lit={0.3} />
        <Layer p={1}><W>
          {R(-700, 900, 3320, 800, '#2a2430')}
          {Array.from({length: 14}).map((_, i) => R(-600 + i * 260, 1010, 120, 14, '#d8c86a', 0))}
          <Car x={lerp(2400, 1250, stop)} y={1000} s={1.05} truck f={f} spin={stop < 1} />
          {f > th ? [0, 1].map((i) => <OBanion key={i} f={f} uid={'s49o' + i} x={600 + i * 240} y={1060} h={820} seed={i} mouth={f > tl ? 'grin' : 'neutral'} outfit={OUT.dark} face={{hat: 'fedora', hatC: '#3a5a3a', band: '#1d1820', hair: i ? 'slick' : 'part'}} pose={{armR: 70, elbR: -10, handR: 'point'}} />) : null}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="BY NIGHT" />
      <Newspaper f={f} at={tl} head={"O'BANION HIJACKS CAPONE BEER — AND LAUGHS"} x={1450} y={330} w={700} rot={6} />
    </>
  );
};

// S50 November 1924: tiga orang masuk toko
export const S50: React.FC<SP> = ({f, d, a}) => {
  const tm = a(227.4);
  const walk = pr(f, tm, d, lin2);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 1100, y: 520, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#6a7a8a">
        <Layer p={0.3}><W><Sky id="s50s" top="#7a8a9a" bot="#c8c8c0" /></W></Layer>
        <Layer p={1}><W>
          <Bricks x={-700} y={-200} w={3320} h={1200} c="#6a5a4a" id="s50b" />
          {R(-700, 960, 3320, 700, '#7a7470')}
          {R(900, 160, 760, 130, '#2e5a3a', 5, 10)}<text x={1280} y={252} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={70} fill={CREAM}>FLOWERS</text>
          <Window id="s50w" x={940} y={360} w={380} h={360} sky="#e8dcc0">{[0, 1, 2].map((i) => <Flowers key={i} x={1010 + i * 120} y={700} s={0.4} f={f} />)}</Window>
          {R(1400, 360, 220, 600, '#3a2a1a')}{R(1420, 380, 180, 580, '#5a3a24', 3)}
          {[0, 1, 2].map((i) => <Gangster key={i} f={f} uid={'s50g' + i} x={lerp(100 + i * 230, 1000 + i * 230, walk)} y={1060} h={820} seed={i + 2} opacity={f >= tm - 10 ? 1 : 0}
            pose={{legL: Math.sin(f * 0.45 + i) * 14, legR: -Math.sin(f * 0.45 + i) * 14, armL: 4 + Math.sin(f * 0.45 + i) * 6, armR: 4 - Math.sin(f * 0.45 + i) * 6}} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="NOVEMBER 1924" sub="the flower shop" />
      {f > tm ? <Big f={f} at={tm} text="3 MEN" x={1640} y={170} size={100} color={CREAM} /> : null}
    </>
  );
};

// S51 jabat tangan yang tak dilepas
export const S51: React.FC<SP> = ({f, d, a}) => {
  const th = a(231.3), tr = a(232.4);
  const grip = pr(f, th, th + 6, eo);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [th, {x: 960, y: 540, z: 1.25}], [d, {x: 960, y: 540, z: 1.35}]]);
  const arm = (flip: boolean, c: string, cs: string) => (
    <g transform={`translate(960 560) scale(${flip ? -1 : 1} 1)`}>
      {P('M-1100 -120 L-170 -110 L-170 110 L-1100 130 Z', c)}{P('M-1100 40 L-170 40 L-170 110 L-1100 130 Z', cs, 0)}{P('M-1100 -120 L-170 -110 L-170 110 L-1100 130 Z', 'none')}
      {R(-200, -118, 60, 230, '#f1ede4', 4, 8)}
      {P(`M-150 -100 C-60 -120 ${40 - grip * 10} -90 ${60 - grip * 10} -20 C${70 - grip * 10} 40 20 100 -60 100 L-150 100 Z`, '#e6b08c')}
      {[0, 1, 2].map((k) => Ln(`M${-40 + k * 26} ${-80 + grip * 6} C${-20 + k * 26} -30 ${-20 + k * 26} 20 ${-40 + k * 26} 60`, '#c98d6a', 4))}
    </g>
  );
  return (
    <>
      <Camera cam={cam} bg="#2a2418" shake={f > th && f < th + 8 ? 6 : 0}>
        <Layer p={1}><W>
          <Backdrop id="s51b" c1="#4a5a3a" c2="#141a10" />
          {arm(false, '#2a2a30', '#1d1d22')}
          {arm(true, '#3e6a3a', '#2e5a2a')}
        </W></Layer>
      </Camera>
      {f > th ? <Big f={f} at={th} text="...AND HOLDS ON" x={960} y={220} size={86} color={CREAM} /> : null}
      <Flash at={[tr + 2, tr + 12, tr + 23]} d={6} color="#fff6d0" o={0.55} />
      <Dim o={pr(f, tr + 8, tr + 30) * 0.7} />
    </>
  );
};

// S52 kelopak bunga -> pemakaman, separuh Chicago datang
export const S52: React.FC<SP> = ({f, d, a}) => {
  const th = a(236.5);
  const cam = camKeys(f, [[0, {x: 960, y: 300, z: 1.4}], [th, {x: 960, y: 480, z: 1.1}], [d, {x: 960, y: 520, z: 0.92}]]);
  const rows = Math.round(lerp(1, 5, pr(f, th, d)));
  return (
    <>
      <Camera cam={cam} bg="#8a8a90">
        <Layer p={0.3}><W><Sky id="s52s" top="#6a6a78" bot="#c8c4c0" /><Skyline far y={640} c="#5a5a66" seed="s52" lit={0} /></W></Layer>
        <Layer p={1}><W>
          {R(-700, 700, 3320, 1000, '#6a6460')}
          {Array.from({length: rows}).map((_, r) => Array.from({length: 16}).map((_, i) => <Silhouette key={r + '_' + i} x={-500 + i * 200 + (r % 2) * 100} y={760 + r * 90} s={0.45 + r * 0.08} c={shade('#1d1820', 1 + r * 0.05)} />))}
          <Wreath x={960} y={480} s={1.0} />
          {Array.from({length: 30}).map((_, i) => { const t = ((f * 1.6 + i * 41) % 260) / 260; const x = (i * 131) % 2200 - 140; return <circle key={i} cx={x + Math.sin(f / 14 + i) * 30} cy={-300 + t * 1300} r={12} fill={['#c8283c', '#f0f0e6', '#c84a8a'][i % 3]} stroke={OL} strokeWidth={2} />; })}
        </W></Layer>
      </Camera>
      {f > th ? <Big f={f} at={th} text="HALF OF CHICAGO" x={960} y={170} size={100} color={CREAM} /> : null}
    </>
  );
};

// S53 kartu karangan bunga: "dari Al"
export const S53: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 600, z: 1.3}], [d, {x: 960, y: 640, z: 1.6}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a2a2a">
        <Layer p={1}><W>
          <Backdrop id="s53b" c1="#4a4a50" c2="#141418" />
          <Wreath x={960} y={500} s={1.6} card={f > a(240.5) ? 'From Al' : 'With sympathy'} />
        </W></Layer>
      </Camera>
      {f > a(240.9) ? <Big f={f} at={a(240.9)} text="THEY KNOW" x={1500} y={200} size={100} color={RED} shadow="#1d1820" rot={-6} /> : null}
    </>
  );
};

// S54 tiga bulan kemudian: Torrio ditembak di depan rumah (tanpa darah)
export const S54: React.FC<SP> = ({f, d, a}) => {
  const tc = a(243.7), ts = a(245.9);
  const car = pr(f, tc - 10, ts, io);
  const fall = pr(f, ts + 10, ts + 26, eo);
  const shots = [ts, ts + 4, ts + 8, ts + 12, ts + 16];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [ts, {x: 900, y: 560, z: 1.15}], [d, {x: 860, y: 600, z: 1.25}]])} bg="#c8c8d0" shake={f > ts && f < ts + 20 ? 10 : 0}>
        <Layer p={0.3}><W><Sky id="s54s" top="#a8b0c0" bot="#e8e4dc" /></W></Layer>
        <Layer p={1}><W>
          {R(-700, 900, 3320, 800, '#9a9490')}
          <CelBox x={200} y={180} w={720} h={720} c="#a8806a" />
          {P('M160 180 L560 -40 L960 180 Z', '#6a4a3a')}
          {R(460, 560, 160, 340, '#5a3a24')}
          <Window id="s54w1" x={260} y={300} w={140} h={160} sky="#c8d8e0" /><Window id="s54w2" x={700} y={300} w={140} h={160} sky="#c8d8e0" />
          <Torrio f={f} uid="s54t" x={760} y={1020} h={720} tilt={-fall * 70} mouth={f > ts ? 'o' : 'neutral'} eyes={f > ts ? 'wide' : 'auto'} seed={3} />
          <Car x={lerp(2600, 1500, car)} y={1060} s={1.0} f={f} spin={car < 1} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="JANUARY 1925" sub="outside Torrio's home" />
      <Flash at={[ts, ts + 10, ts + 20]} d={6} color="#fff2c0" o={0.55} />
      {shots.map((t, i) => f >= t ? <div key={i} style={{position: 'absolute', left: 1500 + i * 60 - 120, top: 200, transform: `scale(${pop(f, t, 6)})`, fontFamily: FONT.title, fontSize: 90, color: RED, WebkitTextStroke: `6px ${CREAM}`, paintOrder: 'stroke fill'}}>●</div> : null)}
      {f > shots[4] + 6 ? <Big f={f} at={shots[4] + 6} text="5 TIMES" x={1560} y={380} size={110} color={CREAM} shadow="#a01020" /> : null}
    </>
  );
};

// S55 rumah sakit: dia selamat
export const S55: React.FC<SP> = ({f, d, a}) => {
  const tq = a(251.1);
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.1}], [d, {x: 960, y: 520, z: 1.3}]]);
  return (
    <>
      <Camera cam={cam} bg="#d8e0dc">
        <Layer p={0.7}><W>
          <Room uid="s55" wall="#d8e4e0" floor="#a8b0ac" wains="#b8c8c4" y={860} plank={false} />
          <Window id="s55w" x={1340} y={160} w={340} h={360} sky="#c8e0f0" />
          {R(1700, 300, 20, 560, '#8a8a90', 3)}{P('M1650 300 L1770 300 L1760 420 L1660 420 Z', '#e8f0f0', 3)}
        </W></Layer>
        <Layer p={1}><W>
          <Torrio f={f} uid="s55t" x={900} y={1060} h={760} mouth="neutral" eyes={f > a(247.9) ? 'auto' : 'closed'} seed={3} outfit={OUT.robe} face={{hat: 'none'}} pose={{armR: 8, elbR: -90, foreFrontR: true}} />
          {P('M380 760 L1420 760 L1440 1000 L360 1000 Z', '#f4f4f0')}{R(340, 1000, 1120, 40, '#8a8a90', 3)}
          {R(360, 640, 200, 120, '#ffffff', 4, 30)}
          <g transform="translate(900 470)">{R(-110, -20, 220, 40, '#f4efe6', 4, 10)}</g>
        </W></Layer>
      </Camera>
      <Big f={f} at={a(247.9)} text="HE LIVES" x={1500} y={170} size={100} color={CREAM} />
      {f > tq ? <Big f={f} at={tq} text="?" x={420} y={300} size={260} color={GOLD} rot={-8} /> : null}
    </>
  );
};

// S56 kunci diserahkan, kapal ke Italia
export const S56: React.FC<SP> = ({f, d, a}) => {
  const tk = a(253.8), tb = a(255.3);
  const kx = pr(f, tk - 6, tk + 12, eo);
  return (
    <>
      {f < tb ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.15}], [tb, {x: 960, y: 500, z: 1.3}]])} bg="#2a1c18">
          <Layer p={1}><W>
            <Backdrop id="s56b" c1="#5a3a2a" c2="#1a0c08" />
            <Torrio f={f} uid="s56t" x={560} y={1060} h={760} mouth="smile" seed={2} />
            <Capone f={f} uid="s56c" era="boss" x={1360} y={1080} h={900} flip mouth={kx > 0.8 ? 'grin' : 'neutral'} eyes={kx > 0.5 ? 'wide' : 'auto'} />
            <Keys x={lerp(700, 1200, kx)} y={600 - Math.sin(kx * Math.PI) * 200} s={1.2} r={kx * 360} />
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[tb, {x: 960, y: 540, z: 1.0}], [d, {x: 1060, y: 520, z: 1.1}]])} bg="#8ab0d0">
          <Layer p={0.3}><W><Sky id="s56s" top="#7aa8d0" bot="#f0e0c0" /></W></Layer>
          <Layer p={1}><W>
            {R(-700, 760, 3320, 1000, '#4a7aa0', 0)}
            {Array.from({length: 10}).map((_, i) => Ln(`M${-600 + i * 300 + (f * 2) % 300} 820 l60 -14 l60 14`, '#8ab8d8', 4))}
            <Ship x={lerp(800, 1300, pr(f, tb, d, lin2))} y={760} s={1.0} f={f} />
            <Ticket x={460} y={300} s={0.9} r={-8} text="ITALY" />
          </W></Layer>
        </Camera>
      )}
      {f > a(256.3) ? <Big f={f} at={a(256.3)} text="RETIRED" x={1400} y={200} size={100} color={CREAM} /> : null}
    </>
  );
};

// S57 dia selesai. Kamu 26 tahun.
export const S57: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 420, z: 1.5}], [d, {x: 960, y: 520, z: 1.0}]]);
  return (
    <>
      <Camera cam={cam} bg="#140c1e">
        <NightCity uid="s57" />
        <Layer p={1}><W>
          <Capone f={f} uid="s57c" era="boss" x={960} y={1060} h={900} mouth="smile" pose={{armR: 10, elbR: -120, handR: 'cigar', foreFrontR: true}} />
        </W></Layer>
      </Camera>
      <Counter f={f} at={a(258.8)} from={0} to={26} d={18} x={1520} y={360} size={200} />
      {f > a(259.7) ? <Big f={f} at={a(259.7)} text="YEARS OLD" x={1520} y={520} size={70} color={CREAM} /> : null}
    </>
  );
};

// S58 satu kota / 100 juta dolar / umur 26 — ingat
export const S58: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(260.9), a(262.3), a(264.4)];
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.0012}} bg="#1d1020">
        <Layer p={1}><W><Backdrop id="s58b" c1="#6e1634" c2="#1d1020" rays f={f} /></W></Layer>
      </Camera>
      <Big f={f} at={ts[0]} text="1 CITY" x={480} y={330} size={110} color={CREAM} rot={-4} />
      <Counter f={f} at={ts[1]} from={0} to={100000000} d={28} x={1240} y={330} size={110} prefix="$" />
      {f > ts[1] + 20 ? <div style={{position: 'absolute', left: 1240, top: 430, transform: 'translateX(-50%)', fontFamily: FONT.ui, fontWeight: 700, fontSize: 44, color: CREAM, letterSpacing: 6}}>PER YEAR</div> : null}
      <Big f={f} at={ts[2]} text="AT 26" x={960} y={640} size={150} color={GOLD} />
      <Remember f={f} at={a(266.0)} x={960} text="REMEMBER THOSE NUMBERS" size={66} rot={-3} y={830} />
    </>
  );
};
const lin2 = (t: number) => t;
