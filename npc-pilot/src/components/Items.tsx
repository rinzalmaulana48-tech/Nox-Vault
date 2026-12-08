import React from 'react';
import type {ItemKind} from '../data/pilot';

// Shop inventory items. (x, y) = bottom-center, resting on a shelf.
const INK = '#24160c';

export const ShopItem: React.FC<{kind: ItemKind; x: number; y: number; plateOnly?: boolean}> = ({kind, x, y, plateOnly}) => {
  const g = (c: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{c}</g>;
  switch (kind) {
    case 'sword':
      return g(
        <g transform="rotate(-8)">
          <rect x={-7} y={-120} width={14} height={92} rx={3} fill="#cfd6de" stroke={INK} strokeWidth={4} />
          <rect x={-22} y={-32} width={44} height={10} rx={4} fill="#8a6a3a" stroke={INK} strokeWidth={4} />
          <rect x={-5} y={-22} width={10} height={20} fill="#5a3a22" stroke={INK} strokeWidth={3} />
        </g>,
      );
    case 'shield':
      return g(
        <>
          <circle cx={0} cy={-38} r={36} fill="#8a5a30" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-38} r={26} fill="none" stroke="#c9a040" strokeWidth={5} />
          <circle cx={0} cy={-38} r={9} fill="#c9d1da" stroke={INK} strokeWidth={4} />
        </>,
      );
    case 'cheese':
      // the plate the cheese was sitting on is drawn separately ('plate')
      return plateOnly
        ? null
        : g(
            <>
              {[
                [-48, -14], [-16, -14], [16, -14], [48, -14],
                [-32, -38], [0, -38], [32, -38],
                [-16, -62], [16, -62],
                [0, -86],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <ellipse cx={cx} cy={cy + 6} rx={17} ry={7} fill="#d99a1e" stroke={INK} strokeWidth={3} />
                  <rect x={cx - 17} y={cy - 6} width={34} height={12} fill="#f2c33c" />
                  <ellipse cx={cx} cy={cy - 6} rx={17} ry={7} fill="#ffd95a" stroke={INK} strokeWidth={3} />
                  <path d={`M ${cx - 17} ${cy - 6} v 12 M ${cx + 17} ${cy - 6} v 12`} stroke={INK} strokeWidth={3} />
                </g>
              ))}
              <text x={60} y={-80} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={18} fill="#fff6c0" stroke={INK} strokeWidth={4} paintOrder="stroke">×14</text>
            </>,
          );
    case 'plate':
      return g(<ellipse cx={0} cy={-6} rx={74} ry={10} fill="#b98a55" stroke={INK} strokeWidth={4} />);
    case 'apples':
      return g(
        <>
          {[[-22, -14], [0, -14], [22, -14], [-11, -34], [11, -34]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={12} fill="#d8382c" stroke={INK} strokeWidth={3} />
              <path d={`M ${cx} ${cy - 12} v -6`} stroke="#4a3a1a" strokeWidth={3} />
            </g>
          ))}
        </>,
      );
    case 'potions':
      return g(
        <>
          {[-30, 0, 30].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={-22} r={16} fill="#e03a5a" stroke={INK} strokeWidth={4} />
              <rect x={cx - 6} y={-52} width={12} height={18} fill="#cfe6f0" stroke={INK} strokeWidth={3} />
              <rect x={cx - 7} y={-58} width={14} height={8} rx={2} fill="#8a6a3a" stroke={INK} strokeWidth={3} />
              <circle cx={cx - 5} cy={-27} r={4} fill="#fff" opacity={0.7} />
            </g>
          ))}
        </>,
      );
    case 'bottle':
      return g(
        <>
          <rect x={-14} y={-50} width={28} height={50} rx={8} fill="#9ccfa8" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
          <rect x={-6} y={-70} width={12} height={22} fill="#9ccfa8" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
        </>,
      );
    case 'heirloom':
      // the old family sword on a wall plaque (centered at x, y)
      return g(
        <>
          <path d="M -42 -150 L 42 -150 L 42 130 L 0 158 L -42 130 Z" fill="#5a3a22" stroke={INK} strokeWidth={5} />
          <rect x={-8} y={-130} width={16} height={196} rx={3} fill="#e0e6ec" stroke={INK} strokeWidth={4} />
          <path d="M -8 -130 L 0 -146 L 8 -130" fill="#e0e6ec" stroke={INK} strokeWidth={4} />
          <rect x={-30} y={64} width={60} height={12} rx={5} fill="#d6a640" stroke={INK} strokeWidth={4} />
          <rect x={-6} y={76} width={12} height={34} fill="#6a3a22" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={116} r={9} fill="#d6a640" stroke={INK} strokeWidth={4} />
        </>,
      );
    case 'bread':
      return g(
        <>
          <ellipse cx={0} cy={-18} rx={44} ry={20} fill="#c98a42" stroke={INK} strokeWidth={4} />
          <path d="M -20 -32 l 8 10 M 0 -36 l 8 12 M 20 -32 l 8 10" stroke="#8a5a22" strokeWidth={4} />
        </>,
      );
    case 'candles':
      return g(
        <>
          {[-14, 14].map((cx) => (
            <g key={cx}>
              <rect x={cx - 8} y={-46} width={16} height={46} fill="#f3e7c8" stroke={INK} strokeWidth={3} />
              <path d={`M ${cx} -48 v -8`} stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </>,
      );
    default:
      return null;
  }
};
