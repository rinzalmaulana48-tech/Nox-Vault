import {BALDUR, HERO, DIALOGUE, TYPE_RATE, NPC, type BMode, type HPose, type DialogueEvent} from '../data/pilot';
import {lin, eased, easeInOut, easeOut, easeIn} from './anim';

const keyIndex = <T extends {t: number}>(keys: T[], f: number) => {
  let i = 0;
  for (let j = 0; j < keys.length; j++) if (keys[j].t <= f) i = j;
  return i;
};

export type BaldurState = {x: number; y: number; mode: BMode; dir: 1 | -1; face: -1 | 0 | 1; local: number; talking: boolean};

// NPC: linear movement only, instant turns.
export const baldurAt = (f: number): BaldurState => {
  const i = keyIndex(BALDUR, f);
  const k = BALDUR[i];
  const n = BALDUR[i + 1];
  let {x, y} = k;
  if (n && (k.mode === 'walk' || k.mode === 'slide' || k.mode === 'stuck')) {
    x = lin(f, k.t, n.t, k.x, n.x);
    y = lin(f, k.t, n.t, k.y, n.y);
  }
  const dir = k.dir ?? (n && n.x < k.x ? -1 : 1);
  const face = k.face ?? (k.mode === 'walk' || k.mode === 'stuck' ? dir : 0);
  const talking = dialogueAt(f)?.typing ?? false;
  return {x, y, mode: k.mode, dir, face, local: f - k.t, talking};
};

export type HeroState = {x: number; y: number; z: number; pose: HPose; prevPose: HPose; blend: number; dir: 1 | -1; local: number; visible: boolean};

const EASES = {inout: easeInOut, out: easeOut, in: easeIn, linear: (t: number) => t};

// Hero: smooth eased motion everywhere.
export const heroAt = (f: number): HeroState => {
  const i = keyIndex(HERO, f);
  const k = HERO[i];
  const n = HERO[i + 1];
  const p = i > 0 ? HERO[i - 1] : k;
  let {x, y, z} = k;
  if (n) {
    const e = EASES[k.ease ?? 'inout'];
    x = eased(f, k.t, n.t, k.x, n.x, e);
    y = eased(f, k.t, n.t, k.y, n.y, e);
    z = eased(f, k.t, n.t, k.z, n.z, e);
    if (k.arc) y -= k.arc * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - k.t) / (n.t - k.t))));
  }
  return {
    x, y, z,
    pose: k.pose,
    prevPose: p.pose === 'hidden' ? k.pose : p.pose,
    blend: Math.min(1, (f - k.t) / 5),
    dir: k.dir ?? -1,
    local: f - k.t,
    visible: k.pose !== 'hidden',
  };
};

export type DialogueState = {ev: DialogueEvent; open: number; text: string; typing: boolean; done: boolean; skipped: boolean; skipF: number | null; local: number};

// Dialogue box state: typewriter + skip cut-off
export const dialogueAt = (f: number): DialogueState | null => {
  for (const ev of DIALOGUE) {
    if (f < ev.open || f >= ev.close) continue;
    const full = NPC.line;
    const n = Math.max(0, Math.floor((f - ev.type) * TYPE_RATE));
    const skipF = ev.cut != null ? ev.type + Math.ceil(ev.cut / TYPE_RATE) : null;
    const skipped = skipF != null && f >= skipF;
    let text = full.slice(0, Math.min(n, full.length));
    if (skipped) text = full.slice(0, ev.cut) + '—';
    const done = !skipped && n >= full.length;
    // open/close animation (snappy, game-like)
    const open = Math.min(lin(f, ev.open, ev.open + 5, 0, 1), lin(f, ev.close - 4, ev.close, 1, 0));
    return {ev, open, text, typing: f >= ev.type && !skipped && !done, done, skipped, skipF, local: f - ev.open};
  }
  return null;
};
