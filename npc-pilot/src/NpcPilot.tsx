import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
// import {Audio, staticFile} from 'remotion';
import {LOCATIONS, EVENTS} from './data/pilot';
import {lin, eased, clamp, inRange} from './lib/anim';
import {baldurAt, heroAt} from './lib/paths';
import {BaldurBody, BALDUR_HEAD_TOP, BALDUR_HEAD_Y} from './components/Baldur';
import {HeroBody} from './components/Hero';
import {QuestMarker} from './components/QuestMarker';
import {SharedDefs, ShopBack, ShopCounter, ShopPost, NightOverlay, NightGlows, ShopExterior, BackRoom, Blanket, Cutaway} from './components/Shop';
import {Bars, Minimap, InteractPrompt, QuestToast, pickupLabels, PickupLabel, MONO} from './components/GameUI';
import {DialogueBox} from './components/DialogueBox';
import {Captions} from './components/Captions';
import {CharacterCreation} from './components/CharacterCreation';

// ---------------- camera ----------------
// Same t twice = hard cut. Between keys: eased (the camera is the "player camera", so it is smooth).
const CAM: {t: number; cx: number; cy: number; z: number}[] = [
  {t: 0, cx: 850, cy: 560, z: 1.35},
  {t: 196, cx: 850, cy: 560, z: 1.35},
  {t: 238, cx: 960, cy: 540, z: 1},
  {t: 604, cx: 960, cy: 540, z: 1},
  {t: 664, cx: 1070, cy: 600, z: 1.1},
  {t: 924, cx: 1070, cy: 600, z: 1.1},
  {t: 1000, cx: 880, cy: 560, z: 1.12},
  {t: 1036, cx: 835, cy: 560, z: 1.15},
  {t: 1186, cx: 835, cy: 560, z: 1.15},
  {t: 1232, cx: 960, cy: 540, z: 1},
  {t: 1262, cx: 960, cy: 540, z: 1},
  {t: 1300, cx: 870, cy: 560, z: 1.18},
  {t: 1440, cx: 870, cy: 560, z: 1.18},
  {t: 1440, cx: 960, cy: 540, z: 1},
  {t: 1700, cx: 960, cy: 540, z: 1},
  {t: 1700, cx: 960, cy: 560, z: 1.0},
  {t: 1860, cx: 960, cy: 600, z: 1.1},
  {t: 1860, cx: 960, cy: 540, z: 1},
  {t: EVENTS.pullBack[0], cx: 960, cy: 540, z: 1},
  {t: EVENTS.pullBack[1], cx: 960, cy: 420, z: 0.4},
];

export const cameraAt = (f: number) => {
  let i = 0;
  for (let j = 0; j < CAM.length; j++) if (CAM[j].t <= f) i = j;
  const k = CAM[i];
  const n = CAM[i + 1];
  let {cx, cy, z} = k;
  if (n && n.t > k.t) {
    cx = eased(f, k.t, n.t, k.cx, n.cx);
    cy = eased(f, k.t, n.t, k.cy, n.cy);
    z = eased(f, k.t, n.t, k.z, n.z);
  }
  if (z >= 1) {
    cx = clamp(cx, 960 / z, 1920 - 960 / z);
    cy = clamp(cy, 540 / z, 1080 - 540 / z);
  }
  // distant roar: camera shake
  let sx = 0, sy = 0;
  if (inRange(f, EVENTS.roar[0], EVENTS.roar[1])) {
    const a = lin(f, EVENTS.roar[0], EVENTS.roar[1], 22, 0);
    sx = Math.sin(f * 1.9) * a;
    sy = Math.cos(f * 2.7) * a * 0.7;
  }
  return {cx, cy, z, sx, sy};
};

// ---------------- characters in the world ----------------
const BaldurInWorld: React.FC<{f: number}> = ({f}) => {
  const b = baldurAt(f);
  if (b.mode === 'hidden') return null;
  // pop into existence (game spawn), then normal
  const s = f < EVENTS.spawn + 8 ? (f < EVENTS.spawn + 4 ? lin(f, EVENTS.spawn, EVENTS.spawn + 4, 0.2, 1.15) : lin(f, EVENTS.spawn + 4, EVENTS.spawn + 8, 1.15, 1)) : 1;
  const bright = lin(f, EVENTS.spawn, EVENTS.spawn + 12, 4, 1);
  if (b.mode === 'sleep') {
    return (
      <g transform={`translate(${b.x} ${b.y}) rotate(-90)`}>
        <BaldurBody mode="sleep" f={f} local={b.local} dir={1} face={0} />
      </g>
    );
  }
  return (
    <g transform={`translate(${b.x} ${b.y}) scale(${s})`} style={{filter: bright > 1.01 ? `brightness(${bright})` : undefined}}>
      <BaldurBody mode={b.mode} f={f} local={b.local} dir={b.dir} face={b.face} talking={b.talking} />
    </g>
  );
};

const markerPos = (f: number): [number, number] | null => {
  const b = baldurAt(f);
  if (b.mode === 'hidden') return null;
  if (b.mode === 'sleep') return [b.x - BALDUR_HEAD_Y, b.y - 80];
  return [b.x, b.y - BALDUR_HEAD_TOP - 16];
};

const SleepZ: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <g>
    {[0, 1, 2].map((k) => {
      const t = (f + k * 30) % 90;
      return (
        <text key={k} x={x + 70 + t * 0.9} y={y - 10 - t * 1.4} fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={28 + t * 0.35} fill="#f6f0e2" stroke="#24160c" strokeWidth={5} paintOrder="stroke" opacity={lin(t, 0, 10, 0, 1) * lin(t, 60, 90, 1, 0)}>
          Z
        </text>
      );
    })}
  </g>
);

const HeroInWorld: React.FC<{f: number}> = ({f}) => {
  const h = heroAt(f);
  if (!h.visible) return null;
  const s = lin(h.z, 780, 960, 0.8, 1);
  return (
    <g transform={`translate(${h.x} ${h.y}) scale(${s * h.dir} ${s})`}>
      <HeroBody pose={h.pose} prevPose={h.prevPose} blend={h.blend} f={f} />
    </g>
  );
};

// Interior: depth-sorted entities (Baldur, Hero, counter, post)
const Interior: React.FC<{f: number; night: boolean}> = ({f, night}) => {
  const b = baldurAt(f);
  const h = heroAt(f);
  const items: {z: number; el: React.ReactNode; key: string}[] = [
    {z: b.y, el: <BaldurInWorld f={f} />, key: 'baldur'},
    {z: 900, el: <ShopCounter f={f} />, key: 'counter'},
    {z: 900.5, el: <ShopPost />, key: 'post'},
  ];
  if (!night) items.push({z: h.z, el: <HeroInWorld f={f} />, key: 'hero'});
  items.sort((a, c) => a.z - c.z);
  const m = markerPos(f);
  return (
    <g>
      <ShopBack f={f} night={night} />
      {items.map((it) => (
        <React.Fragment key={it.key}>{it.el}</React.Fragment>
      ))}
      {night && <NightOverlay f={f} />}
      {night && <NightGlows f={f} />}
      {m && <QuestMarker x={m[0]} y={m[1]} f={f} appear={EVENTS.markerAppear} />}
    </g>
  );
};

export const NpcPilot: React.FC = () => {
  const f = useCurrentFrame();
  const loc = LOCATIONS.find((l) => f >= l.from && f < l.to)?.loc ?? 'black';
  const cam = cameraAt(f);
  const world = `translate(${960 + cam.sx} ${540 + cam.sy}) scale(${cam.z}) translate(${-cam.cx} ${-cam.cy})`;
  const toScreen = (x: number, y: number): [number, number] => [(x - cam.cx) * cam.z + 960 + cam.sx, (y - cam.cy) * cam.z + 540 + cam.sy];
  const m = markerPos(f);
  const hudOn = f >= EVENTS.hudIn && loc !== 'black' && loc !== 'creation';
  const hudOpacity = lin(f, EVENTS.fade[0], EVENTS.fade[0] + 16, 1, 0);
  const fade = lin(f, EVENTS.fade[0], EVENTS.fade[1], 0, 1);
  const flash = f < EVENTS.flash[0] ? 0 : f < 100 ? lin(f, EVENTS.flash[0], 100, 0, 1) : lin(f, 100, EVENTS.flash[1], 1, 0);
  const respawn = 'Respawning tomorrow: 6:00 AM.';
  const rk = f - EVENTS.respawnText[0];

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* Narration track goes here once the voiceover exists:
      <Audio src={staticFile('narration.mp3')} />
      */}
      {loc === 'creation' && <CharacterCreation f={f} from={30} />}

      {(loc === 'shop' || loc === 'shopNight' || loc === 'exterior' || loc === 'backroom') && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          <SharedDefs />
          <g transform={world}>
            {loc === 'shop' && <Interior f={f} night={false} />}
            {loc === 'shopNight' && <Interior f={f} night />}
            {loc === 'exterior' && (
              <>
                <ShopExterior f={f} />
                <BaldurInWorld f={f} />
                {m && <QuestMarker x={m[0]} y={m[1]} f={f} appear={EVENTS.markerAppear} />}
              </>
            )}
            {loc === 'backroom' && (
              <>
                <Cutaway f={f} />
                <BackRoom f={f} />
                <BaldurInWorld f={f} />
                {baldurAt(f).mode === 'sleep' && <Blanket />}
                {baldurAt(f).mode === 'sleep' && m && <SleepZ f={f} x={m[0]} y={m[1] + 20} />}
                {m && <QuestMarker x={m[0]} y={m[1]} f={f} appear={EVENTS.markerAppear} />}
              </>
            )}
          </g>
        </svg>
      )}

      {/* ---------- game UI layer (always on top) ---------- */}
      {hudOn && (
        <AbsoluteFill style={{opacity: hudOpacity}}>
          <Bars />
          <Minimap f={f} night={loc !== 'shop'} />
          <InteractPrompt f={f} />
          {pickupLabels(f).map((p) => {
            // stagger labels that pop close together so they never overlap
            const [sx, sy] = toScreen(p.x + (p.i % 2 ? 70 : -40), p.y - 50 - (p.i % 3) * 40);
            return <PickupLabel key={p.id} x={sx} y={sy} k={p.k} label={p.label} />;
          })}
          <QuestToast f={f} />
          <DialogueBox f={f} />
        </AbsoluteFill>
      )}

      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade}} />}
      {inRange(f, EVENTS.respawnText[0], EVENTS.respawnText[1]) && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: '#ffffff', letterSpacing: 1}}>
            {respawn.slice(0, Math.max(0, Math.floor(rk * 1.4)))}
            {rk * 1.4 < respawn.length || f % 16 < 8 ? <span style={{opacity: 0.8}}>▌</span> : <span style={{opacity: 0}}>▌</span>}
          </div>
        </AbsoluteFill>
      )}

      {/* narration captions (below the dialogue box) */}
      {f < EVENTS.endCard && <Captions f={f} />}
    </AbsoluteFill>
  );
};
