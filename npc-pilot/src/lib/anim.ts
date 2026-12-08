// Animation helpers. Everything is deterministic from the frame number.

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Linear interpolation (NPC motion: no easing)
export const lin = (f: number, f0: number, f1: number, v0: number, v1: number) =>
  f <= f0 ? v0 : f >= f1 ? v1 : v0 + ((v1 - v0) * (f - f0)) / (f1 - f0);

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;

// Smooth interpolation (Hero / camera)
export const eased = (f: number, f0: number, f1: number, v0: number, v1: number, e = easeInOut) =>
  f <= f0 ? v0 : f >= f1 ? v1 : v0 + (v1 - v0) * e((f - f0) / (f1 - f0));

export const inRange = (f: number, a: number, b: number) => f >= a && f < b;

// Seeded pseudo-random in [0,1)
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Torch flicker etc.
export const flicker = (f: number, seed = 0) =>
  0.85 + 0.08 * Math.sin(f * 0.9 + seed) + 0.05 * Math.sin(f * 2.3 + seed * 3) + 0.04 * (rnd(Math.floor(f / 2) + seed * 97) - 0.5);
