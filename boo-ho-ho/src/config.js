// Tunable numbers and the fixed layout of the snow-globe planet.

export const R = 16; // planet radius
export const HOVER = 1.15; // how high the ghost floats above the snow

// The four house colours. Every present goes to a house of its colour.
// Each colour also carries a symbol so it reads without relying on hue.
export const COLORS = [
  { id: 'red', name: 'red', hex: 0xf0364f, css: '#ff5066', symbol: 'heart' },
  { id: 'green', name: 'green', hex: 0x2fc46e, css: '#3ddc84', symbol: 'tree' },
  { id: 'blue', name: 'blue', hex: 0x3d8bff, css: '#5aa2ff', symbol: 'flake' },
  { id: 'gold', name: 'yellow', hex: 0xffbe2e, css: '#ffcf4a', symbol: 'star' },
];
export const MAGIC = 4; // colour index of a magic present, welcome at any house

// lat, lon in degrees; colour index; door yaw in radians
export const HOUSE_SITES = [
  { lat: 40, lon: 10, color: 0, yaw: 0.4 },
  { lat: 35, lon: 130, color: 1, yaw: 2.2 },
  { lat: 42, lon: 250, color: 2, yaw: 4.1 },
  { lat: -5, lon: 70, color: 3, yaw: 1.2 },
  { lat: -10, lon: 190, color: 0, yaw: 5.3 },
  { lat: 0, lon: 310, color: 1, yaw: 3.0 },
  { lat: -48, lon: 20, color: 2, yaw: 0.9 },
  { lat: -48, lon: 150, color: 3, yaw: 2.9 },
];
export const POND_SITE = { lat: -50, lon: 265 };
export const SNOWMAN_SITES = [
  { lat: -86, lon: 0 },
  { lat: -78, lon: 120 },
  { lat: 14, lon: 30 },
  { lat: 10, lon: 245 },
  { lat: -22, lon: 120 },
];

export const PLAYER = {
  speed: 9.2,
  boostSpeed: 13.5,
  accel: 9,
  pickupRadius: 1.45,
  houseRadius: 1.75,
  carry: 4,
  booRadius: 4.4,
  booCooldown: 2.4,
  streakWindow: 5.5,
};

export const SCORE = {
  pickup: 10,
  airCatch: 40,
  deliver: 100,
  streakStep: 50,
  house: 500,
  scare: 75,
  rescue: 150,
  candy: 25,
  magic: 150,
  timeBonus: 20,
};

const NIGHTS = [
  {
    date: 'December 22',
    blurb: 'The Humbugs pulled every plug in town, and Santa’s sleigh sprang a leak!',
    need: 2,
    duration: 165,
    spawnEvery: 1.8,
    maxField: 7,
    humbug: { first: 4, every: 17, max: 2, speed: 2.2, chew: 7.5 },
    snatch: 0,
    blizzard: false,
  },
  {
    date: 'December 23',
    blurb: 'More wishes tonight. And watch out for sneaky blue Snatchers!',
    need: 3,
    duration: 165,
    spawnEvery: 1.6,
    maxField: 8,
    humbug: { first: 4, every: 10, max: 4, speed: 2.8, chew: 6 },
    snatch: 0.3,
    blizzard: false,
  },
  {
    date: 'Christmas Eve',
    blurb: 'The big night. A blizzard is rolling in and the Humbugs are grumpier than ever.',
    need: 3,
    duration: 180,
    spawnEvery: 1.5,
    maxField: 8,
    humbug: { first: 3, every: 7.5, max: 6, speed: 3.2, chew: 5.2 },
    snatch: 0.33,
    blizzard: true,
  },
];

/** Settings for night n (1-based). Nights after Christmas Eve keep getting harder. */
export function nightConfig(n) {
  if (n <= NIGHTS.length) return { ...NIGHTS[n - 1], n, finale: n === NIGHTS.length };
  const k = n - NIGHTS.length;
  const base = NIGHTS[NIGHTS.length - 1];
  return {
    ...base,
    n,
    finale: false,
    date: `Bonus night ${k}`,
    blurb: 'The Humbugs never learn. How long can you keep the lights on?',
    need: Math.min(5, 3 + Math.floor((k + 1) / 2)),
    duration: Math.max(150, 185 - k * 5),
    humbug: {
      first: 2,
      every: Math.max(3.8, 7 - k * 0.55),
      max: Math.min(10, 6 + k),
      speed: Math.min(4.6, 3.3 + k * 0.2),
      chew: Math.max(3.4, 5 - k * 0.25),
    },
    snatch: Math.min(0.45, 0.35 + k * 0.02),
  };
}

// Gifts the player unwraps between nights. `max` is how many times one can stack.
export const PERKS = [
  { id: 'ribbon', name: 'Extra-Long Ribbon', text: 'Carry 2 more presents at once.', icon: '🎀', max: 2 },
  { id: 'cocoa', name: 'Hot Cocoa', text: 'Float 14% faster.', icon: '☕', max: 3 },
  { id: 'lungs', name: 'Big Boo', text: 'Your BOO reaches 30% farther.', icon: '👻', max: 2 },
  { id: 'breath', name: 'Quick Breath', text: 'BOO recharges 30% faster.', icon: '💨', max: 2 },
  { id: 'magnet', name: 'Jingle Magnet', text: 'Presents zip to you from much farther away.', icon: '🔔', max: 2 },
  { id: 'globe', name: 'Shaky Hands', text: 'The snow globe SHAKE charges 45% faster.', icon: '🔮', max: 2 },
  { id: 'owl', name: 'Night Owl', text: '25 more seconds before sunrise, every night.', icon: '🦉', max: 3 },
  { id: 'lucky', name: 'Lucky Wrapping', text: 'Lots more magic presents that fit any house.', icon: '✨', max: 2 },
  { id: 'streak', name: 'Ho-Ho-Hold It', text: 'Your HO HO HO streak lasts 60% longer.', icon: '🎅', max: 2 },
  { id: 'snowmen', name: 'Brave Snowmen', text: 'Snowmen shout BOO at Humbugs that wander close.', icon: '⛄', max: 1 },
];

export const SAVE_KEY = 'boo-ho-ho.v1';
