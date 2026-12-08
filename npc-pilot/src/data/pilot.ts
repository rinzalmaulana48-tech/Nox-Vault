// ============================================================
// "Born as an NPC" — Episode 1 (pilot) data.
// All text, timing, and motion paths live here, so future
// episodes can swap text without touching the components.
// Units: frames (30 fps). Coordinates: 1920×1080 world/stage.
// ============================================================

export const FPS = 30;
export const DURATION = 2250; // 75 s

export type SceneId = 1 | 2 | 3 | 4 | 5 | 6;
export const SCENES: {id: SceneId; from: number; to: number; name: string}[] = [
  {id: 1, from: 0, to: 240, name: 'Spawn'},
  {id: 2, from: 240, to: 600, name: 'Daily loop'},
  {id: 3, from: 600, to: 1020, name: 'The Hero arrives'},
  {id: 4, from: 1020, to: 1440, name: 'The heist'},
  {id: 5, from: 1440, to: 1860, name: 'Night'},
  {id: 6, from: 1860, to: 2250, name: 'Respawn'},
];

// Background (location) at each frame
export const LOCATIONS: {from: number; to: number; loc: 'black' | 'creation' | 'shop' | 'shopNight' | 'exterior' | 'backroom'}[] = [
  {from: 0, to: 30, loc: 'black'},
  {from: 30, to: 104, loc: 'creation'},
  {from: 104, to: 1440, loc: 'shop'},
  {from: 1440, to: 1700, loc: 'shopNight'},
  {from: 1700, to: 1860, loc: 'exterior'},
  {from: 1860, to: 2250, loc: 'backroom'},
];

export const EVENTS = {
  creationConfirm: 88, // CONFIRM button pressed
  flash: [96, 110] as [number, number], // white flash
  spawn: 106, // Baldur pops into existence
  hudIn: 112,
  markerAppear: 132, // quest marker + "ding" pulse
  dragon: [1466, 1560] as [number, number], // dragon crosses the window
  roar: [1520, 1572] as [number, number], // camera shake
  bell: [1556, 1650] as [number, number], // village bell
  sleepSnap: 1890, // Baldur snaps into the sleeping pose
  pullBack: [1905, 2120] as [number, number], // free-camera drift through the wall
  fade: [2106, 2138] as [number, number],
  respawnText: [2142, 2190] as [number, number],
  endCard: 2190, // last 2 s plain black
};

// ---------------- NPC ----------------
export const NPC = {
  name: 'Baldur the Shopkeeper',
  line: 'Welcome, traveler! Finest swords in the province!',
};

// Typewriter speed in characters per frame
export const TYPE_RATE = 1;

// Dialogue events. cut = number of characters shown before the player presses SKIP.
export type DialogueEvent = {open: number; type: number; close: number; cut?: number};
export const DIALOGUE: DialogueEvent[] = [
  {open: 796, type: 802, cut: 14, close: 828}, // "Welcome, trave—"
  {open: 840, type: 846, cut: 22, close: 880}, // "Welcome, traveler! Fin—"
  {open: 1268, type: 1274, close: 1404}, // said to nobody
  {open: 1740, type: 1746, close: 1850}, // said to the empty street
];

// The interaction prompt "[E] Talk" (flickers in at the start of each interval)
export const PROMPTS: [number, number][] = [
  [666, 796],
  [828, 840],
  [880, 928],
];

// Quest toasts
export const TOASTS: {at: number; dur: number; kind: string; text: string}[] = [
  {at: 150, dur: 84, kind: 'NEW QUEST', text: 'Stand Behind the Counter'},
  {at: 1792, dur: 66, kind: 'QUEST UPDATED', text: 'Stand Behind the Counter (Day 4,382)'},
];

// ---------------- Narration captions ----------------
// The narration script (for the voiceover later):
export const NARRATION = [
  'You are not the hero. You were never the hero. You spawn behind a counter, in a shop you do not own, with one sentence in your head.',
  'Every morning you walk the same twelve steps. Counter. Shelf. Door. Sometimes the door wins. You have said good morning to the same guard for eleven years. He has never answered.',
  'Then one day, HE arrives. The chosen one. You open your mouth to give him the speech you practiced all night. He presses skip. Twice.',
  'He steals everything. Fourteen cheese wheels. Your father\'s sword. The plate the cheese was sitting on. You watch. You smile. Smiling is in your contract.',
  'That night, a dragon burns the next village. You walk to your door. You look at the empty road. And you say the only words you have ever been given.',
  'Welcome, traveler. Finest swords in the province. You lie down. Tomorrow, you respawn. And you will say it again. Forever.',
];

// Staged captions: [startFrame, text, optionalEndFrame]. A chunk stays until the next one starts
// (or until its own end / the segment end).
export type Chunk = [number, string, number?];
export const CAPTIONS: {seg: number; end: number; chunks: Chunk[]}[] = [
  {
    seg: 1,
    end: 236,
    chunks: [
      [8, 'You are not the hero.'],
      [40, 'You were never'],
      [56, 'the hero.', 96],
      [106, 'You spawn'],
      [122, 'behind a counter,'],
      [140, 'in a shop'],
      [154, 'you do not own,'],
      [175, 'with one sentence'],
      [196, 'in your head.'],
    ],
  },
  {
    seg: 2,
    end: 606,
    chunks: [
      [244, 'Every morning'],
      [258, 'you walk the same'],
      [272, 'twelve steps.'],
      [288, 'Counter.', 318],
      [330, 'Shelf.', 380],
      [446, 'Door.'],
      [462, 'Sometimes'],
      [476, 'the door wins.', 506],
      [514, 'You have said'],
      [530, 'good morning'],
      [546, 'to the same guard'],
      [562, 'for eleven years.'],
      [580, 'He has never'],
      [592, 'answered.'],
    ],
  },
  {
    seg: 3,
    end: 930,
    chunks: [
      [614, 'Then one day,'],
      [632, 'HE arrives.', 662],
      [668, 'The chosen one.', 712],
      [720, 'You open your mouth'],
      [744, 'to give him the speech'],
      [770, 'you practiced all night.', 812],
      [816, 'He presses skip.', 862],
      [868, 'Twice.'],
    ],
  },
  {
    seg: 4,
    end: 1424,
    chunks: [
      [1030, 'He steals everything.'],
      [1064, 'Fourteen'],
      [1078, 'cheese wheels.'],
      [1108, "Your father's sword."],
      [1148, 'The plate'],
      [1164, 'the cheese was sitting on.', 1220],
      [1240, 'You watch.', 1282],
      [1290, 'You smile.', 1332],
      [1340, 'Smiling is'],
      [1356, 'in your contract.'],
    ],
  },
  {
    seg: 5,
    end: 1852,
    chunks: [
      [1450, 'That night,'],
      [1474, 'a dragon'],
      [1490, 'burns the next village.', 1560],
      [1600, 'You walk to your door.', 1690],
      [1704, 'You look'],
      [1718, 'at the empty road.'],
      [1744, 'And you say'],
      [1764, 'the only words'],
      [1784, 'you have ever been given.'],
    ],
  },
  {
    seg: 6,
    end: 2138,
    chunks: [
      [1866, 'Welcome, traveler.'],
      [1894, 'Finest swords'],
      [1910, 'in the province.', 1938],
      [1944, 'You lie down.', 1984],
      [1990, 'Tomorrow,'],
      [2008, 'you respawn.', 2040],
      [2046, 'And you will'],
      [2062, 'say it again.', 2088],
      [2094, 'Forever.'],
    ],
  },
];

// ---------------- Shop items + pickups (scene 4) ----------------
export type ItemKind = 'sword' | 'shield' | 'cheese' | 'apples' | 'potions' | 'bottle' | 'heirloom' | 'bread' | 'candles' | 'plate';
export const ITEMS: {id: string; kind: ItemKind; x: number; y: number; label: string; at: number}[] = [
  {id: 'iron', kind: 'sword', x: 478, y: 640, label: '+ Iron Sword', at: 1048},
  {id: 'shield', kind: 'shield', x: 500, y: 360, label: '+ Round Shield', at: 1054},
  {id: 'cheese', kind: 'cheese', x: 400, y: 500, label: '+ Cheese Wheel ×14', at: 1080},
  {id: 'apples', kind: 'apples', x: 300, y: 500, label: '+ Apple ×5', at: 1088},
  {id: 'potions', kind: 'potions', x: 340, y: 360, label: '+ Minor Healing Potion ×3', at: 1096},
  {id: 'bottle', kind: 'bottle', x: 250, y: 360, label: '+ Empty Bottle', at: 1102},
  {id: 'heirloom', kind: 'heirloom', x: 108, y: 360, label: "+ Your Father's Sword", at: 1114},
  {id: 'bread', kind: 'bread', x: 240, y: 640, label: '+ Bread Loaf', at: 1134},
  {id: 'candles', kind: 'candles', x: 330, y: 640, label: '+ Candle ×2', at: 1140},
  {id: 'plate', kind: 'plate', x: 400, y: 500, label: '+ Wooden Plate', at: 1170},
];

// ---------------- Baldur (NPC) path ----------------
// Each key applies from t until the next key. For 'walk' / 'slide' / 'stuck' the
// position moves LINEARLY to the next key's position (no easing, instant turns).
export type BMode = 'hidden' | 'idle' | 'walk' | 'stuck' | 'slide' | 'wave' | 'nod' | 'sleep';
export type BKey = {t: number; x: number; y: number; mode: BMode; dir?: 1 | -1; face?: -1 | 0 | 1};
export const BALDUR: BKey[] = [
  // Scene 1: spawn
  {t: 0, x: 850, y: 880, mode: 'hidden'},
  {t: 106, x: 850, y: 880, mode: 'idle', dir: 1, face: 0},
  // Scene 2: counter -> shelf -> door (wins) -> door -> counter
  {t: 288, x: 850, y: 880, mode: 'walk', dir: -1},
  {t: 331, x: 420, y: 880, mode: 'idle', dir: -1, face: -1},
  {t: 346, x: 420, y: 880, mode: 'walk', dir: 1},
  {t: 444, x: 1498, y: 880, mode: 'stuck', dir: 1, face: 1}, // face-first into the doorframe
  {t: 504, x: 1498, y: 880, mode: 'slide', dir: 1, face: 1}, // slides sideways
  {t: 512, x: 1498, y: 918, mode: 'walk', dir: 1},
  {t: 538, x: 1760, y: 918, mode: 'idle', dir: -1, face: -1},
  {t: 544, x: 1760, y: 918, mode: 'wave', dir: -1, face: -1}, // good morning, guard
  {t: 574, x: 1760, y: 918, mode: 'walk', dir: -1},
  {t: 626, x: 1245, y: 918, mode: 'walk', dir: -1}, // instant 90° turn: step back behind the counter
  {t: 630, x: 1245, y: 880, mode: 'walk', dir: -1},
  {t: 670, x: 850, y: 880, mode: 'idle', dir: 1, face: 0},
  // Scene 3/4
  {t: 1040, x: 850, y: 880, mode: 'nod', dir: -1, face: -1}, // watches the theft, smiling
  {t: 1206, x: 850, y: 880, mode: 'idle', dir: 1, face: 1},
  {t: 1262, x: 850, y: 880, mode: 'idle', dir: 1, face: 0},
  // Scene 5 (night, interior): walk to the door
  {t: 1598, x: 850, y: 880, mode: 'walk', dir: 1},
  {t: 1632, x: 1245, y: 880, mode: 'walk', dir: 1},
  {t: 1636, x: 1245, y: 918, mode: 'walk', dir: 1},
  {t: 1694, x: 1820, y: 918, mode: 'hidden'},
  // Scene 5 (exterior): in the doorway
  {t: 1700, x: 960, y: 905, mode: 'idle', dir: 1, face: 0},
  {t: 1712, x: 960, y: 905, mode: 'idle', dir: -1, face: -1},
  {t: 1724, x: 960, y: 905, mode: 'idle', dir: 1, face: 1},
  {t: 1736, x: 960, y: 905, mode: 'idle', dir: 1, face: 0},
  // Scene 6 (back room)
  {t: 1860, x: 700, y: 900, mode: 'idle', dir: 1, face: 0},
  {t: 1890, x: 1060, y: 660, mode: 'sleep', dir: 1, face: 0}, // x = feet, y = body centerline on the bed
];

// ---------------- Hero (player) path ----------------
// Smooth, eased motion everywhere. Key applies from t until the next key; position eases to the next key.
export type HPose = 'hidden' | 'stand' | 'run' | 'sprint' | 'jump' | 'land' | 'sneak' | 'grab' | 'reach';
export type HKey = {t: number; x: number; y: number; z: number; pose: HPose; dir?: 1 | -1; arc?: number; ease?: 'inout' | 'out' | 'in' | 'linear'};
export const HERO: HKey[] = [
  {t: 0, x: 1770, y: 792, z: 780, pose: 'hidden'},
  {t: 622, x: 1770, y: 792, z: 780, pose: 'run', dir: -1, ease: 'out'}, // bursts in through the door
  {t: 664, x: 1260, y: 968, z: 960, pose: 'stand', dir: -1},
  {t: 930, x: 1260, y: 968, z: 960, pose: 'jump', dir: -1, arc: 170, ease: 'inout'}, // onto the counter
  {t: 960, x: 1010, y: 676, z: 905, pose: 'land', dir: -1},
  {t: 974, x: 1010, y: 676, z: 905, pose: 'stand', dir: -1},
  {t: 1018, x: 1010, y: 676, z: 905, pose: 'jump', dir: -1, arc: 110}, // down behind the counter
  {t: 1040, x: 520, y: 872, z: 872, pose: 'sneak', dir: -1},
  {t: 1046, x: 500, y: 872, z: 872, pose: 'grab', dir: -1},
  {t: 1056, x: 500, y: 872, z: 872, pose: 'sneak', dir: -1},
  {t: 1076, x: 420, y: 872, z: 872, pose: 'grab', dir: -1},
  {t: 1084, x: 420, y: 872, z: 872, pose: 'sneak', dir: -1},
  {t: 1092, x: 360, y: 872, z: 872, pose: 'grab', dir: -1},
  {t: 1100, x: 360, y: 872, z: 872, pose: 'sneak', dir: -1},
  {t: 1108, x: 180, y: 872, z: 872, pose: 'reach', dir: -1, arc: 0},
  {t: 1120, x: 180, y: 872, z: 872, pose: 'sneak', dir: 1},
  {t: 1130, x: 260, y: 872, z: 872, pose: 'grab', dir: 1},
  {t: 1144, x: 260, y: 872, z: 872, pose: 'sneak', dir: 1},
  {t: 1166, x: 400, y: 872, z: 872, pose: 'grab', dir: 1},
  {t: 1176, x: 400, y: 872, z: 872, pose: 'stand', dir: 1},
  {t: 1194, x: 400, y: 872, z: 872, pose: 'sprint', dir: 1, ease: 'in'}, // exits at full sprint
  {t: 1230, x: 1740, y: 872, z: 872, pose: 'sprint', dir: 1, ease: 'linear'},
  {t: 1242, x: 1775, y: 800, z: 790, pose: 'hidden'},
];

// Door open intervals (shop interior)
export const DOOR_OPEN: [number, number][] = [
  [616, 690],
  [1226, 1262],
  [1672, 1700],
];
