export type PlaygroundActivityId =
  | 'character'
  | 'animation'
  | 'room'
  | 'product'
  | 'world'
  | 'lighting'
  | 'themepark';

export interface BilingualText {
  en: string;
  ms: string;
}

export interface ActivityMeta {
  id: PlaygroundActivityId;
  shortTitle: BilingualText;
  title: BilingualText;
  tagline: BilingualText;
  hint: BilingualText;
  accent: string;
  activeBg: string;
  activeBorder: string;
  activeText: string;
  gradient: string;
}

export const PLAYGROUND_ACTIVITIES: ActivityMeta[] = [
  {
    id: 'character',
    shortTitle: { en: 'Character Creator', ms: 'Cipta Watak' },
    title: { en: 'Create Your Own 3D Character', ms: 'Cipta Watak 3D Anda' },
    tagline: {
      en: 'Customize your hero or friendly robot with colours, outfits, hair, expressions, and accessories.',
      ms: 'Rekaan watak atau robot mesra dengan warna, pakaian, rambut, ekspresi dan aksesori.',
    },
    hint: {
      en: 'Drag to orbit · Scroll or pinch to zoom · Pick styles below to customize',
      ms: 'Seret untuk pusing · Tatal/cubit untuk zum · Pilih gaya di bawah',
    },
    accent: '#7C3AED',
    activeBg: '#EDE9FE',
    activeBorder: '#7C3AED',
    activeText: '#3B0764',
    gradient: 'from-violet-600 to-fuchsia-500',
  },
  {
    id: 'animation',
    shortTitle: { en: 'Animation Stage', ms: 'Pentas Animasi' },
    title: { en: '3D Animation Playground', ms: 'Taman Permainan Animasi 3D' },
    tagline: {
      en: 'Bring your 3D character to life — walk, run, jump, dance, and wave with speed controls.',
      ms: 'Hidupkan watak 3D anda — berjalan, berlari, melompat, menari dan melambai.',
    },
    hint: {
      en: 'Drag to view any angle · Choose an action and adjust playback speed below',
      ms: 'Seret untuk lihat sudut lain · Pilih aksi dan laras kelajuan di bawah',
    },
    accent: '#DB2777',
    activeBg: '#FCE7F3',
    activeBorder: '#DB2777',
    activeText: '#831843',
    gradient: 'from-pink-600 to-rose-500',
  },
  {
    id: 'room',
    shortTitle: { en: 'Room Designer', ms: 'Reka Bilik' },
    title: { en: 'Design Your 3D Room', ms: 'Reka Bilik 3D Anda' },
    tagline: {
      en: 'Place and arrange furniture, lamps, plants, and rugs inside a cozy interactive 3D bedroom.',
      ms: 'Susun perabot, lampu, tumbuhan dan permaidani di dalam bilik 3D yang selesa.',
    },
    hint: {
      en: 'Tap an item to select · Drag directly on the floor to move · Drag empty space to orbit',
      ms: 'Tekan objek untuk pilih · Seret di lantai untuk alih · Seret ruang kosong untuk pusing',
    },
    accent: '#EA580C',
    activeBg: '#FFEDD5',
    activeBorder: '#EA580C',
    activeText: '#7C2D12',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 'product',
    shortTitle: { en: 'Product Designer', ms: 'Reka Produk' },
    title: { en: '3D Product Designer', ms: 'Pereka Produk 3D' },
    tagline: {
      en: 'Design sneakers, bags, watches, and bottles with real finishes, textures, and live previews.',
      ms: 'Reka kasut, beg, jam tangan dan botol dengan kemasan dan tekstur masa nyata.',
    },
    hint: {
      en: 'Drag to inspect 360° · Switch products, finishes, and textures below',
      ms: 'Seret untuk lihat 360° · Tukar produk, kemasan dan tekstur di bawah',
    },
    accent: '#0284C7',
    activeBg: '#E0F2FE',
    activeBorder: '#0284C7',
    activeText: '#0C4A6E',
    gradient: 'from-sky-600 to-cyan-500',
  },
  {
    id: 'world',
    shortTitle: { en: '3D World Builder', ms: 'Bina Dunia 3D' },
    title: { en: 'Build Your Own 3D World', ms: 'Bina Dunia 3D Anda' },
    tagline: {
      en: 'Create a living miniature island with trees, cottages, towers, roads, windmills, and balloons.',
      ms: 'Bina pulau mini hidup dengan pokok, rumah, menara, jalan, kincir angin dan belon.',
    },
    hint: {
      en: 'Tap any object to select & drag across the island · Add animated items below',
      ms: 'Tekan objek untuk pilih & seret di pulau · Tambah objek beranimasi di bawah',
    },
    accent: '#059669',
    activeBg: '#D1FAE5',
    activeBorder: '#059669',
    activeText: '#064E3B',
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    id: 'lighting',
    shortTitle: { en: 'Lighting Lab', ms: 'Cabaran Cahaya' },
    title: { en: '3D Lighting Challenge', ms: 'Cabaran Pencahayaan 3D' },
    tagline: {
      en: 'Experiment with mood, intensity, colours, fog, and shadows — and compare Setup A vs B.',
      ms: 'Cuba pelbagai suasana, keamatan, warna, kabus dan bayang — bandingkan A vs B.',
    },
    hint: {
      en: 'Save Setup A, adjust the lights, then flip Compare A vs B to see the difference',
      ms: 'Simpan Tetapan A, ubah cahaya, kemudian tekan Banding A vs B',
    },
    accent: '#D97706',
    activeBg: '#FEF3C7',
    activeBorder: '#D97706',
    activeText: '#78350F',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 'themepark',
    shortTitle: { en: 'Theme Park', ms: 'Taman Tema' },
    title: { en: 'Build a Mini 3D Theme Park', ms: 'Bina Taman Tema Mini 3D' },
    tagline: {
      en: 'Arrange spinning Ferris wheels, carousels, drop towers, snack stalls, and glowing lights.',
      ms: 'Susun roda Ferris, karusel, menara jatuh, gerai snek dan lampu berkelipan.',
    },
    hint: {
      en: 'Select & drag rides across the plaza · Switch to Festival Night to see lights glow',
      ms: 'Pilih & seret permainan di plaza · Tukar ke Malam Festival untuk lihat lampu bercahaya',
    },
    accent: '#9333EA',
    activeBg: '#F3E8FF',
    activeBorder: '#9333EA',
    activeText: '#581C87',
    gradient: 'from-purple-600 to-pink-500',
  },
];

// ------------------------------------------------------------
// Colour Palettes
// ------------------------------------------------------------
export const SKIN_TONES = ['#FAD5BC', '#F2BE9C', '#E0A379', '#B97B53', '#8A5638', '#603923'];

export const VIBRANT_COLORS = [
  '#7C3AED',
  '#EC4899',
  '#0EA5E9',
  '#10B981',
  '#F97316',
  '#FACC15',
  '#EF4444',
  '#334155',
  '#F8FAFC',
  '#A855F7',
];

export const HAIR_COLORS = [
  '#231A18',
  '#5C3A21',
  '#B45309',
  '#EAB308',
  '#DB2777',
  '#6366F1',
  '#0EA5E9',
  '#E2E8F0',
];

export const WALL_COLORS = ['#FFF5EE', '#F3E8FF', '#E0F2FE', '#ECFDF5', '#FCE7F3', '#FEF9C3'];

// ------------------------------------------------------------
// 1. Character Creator State
// ------------------------------------------------------------
export type CharacterKind = 'human' | 'robot';
export type HairStyleId = 'short' | 'bob' | 'ponytail' | 'spiky' | 'none';
export type OutfitStyleId = 'hoodie' | 'jacket' | 'dress' | 'armour';
export type AccessoryId = 'none' | 'glasses' | 'cap' | 'headphones' | 'crown';
export type ExpressionId = 'happy' | 'cool' | 'surprised' | 'wink' | 'excited';

export interface CharacterConfig {
  kind: CharacterKind;
  skinColor: string;
  outfitColor: string;
  accentColor: string;
  pantsColor: string;
  hairColor: string;
  hairStyle: HairStyleId;
  outfitStyle: OutfitStyleId;
  accessory: AccessoryId;
  expression: ExpressionId;
}

export const DEFAULT_CHARACTER: CharacterConfig = {
  kind: 'human',
  skinColor: '#F2BE9C',
  outfitColor: '#7C3AED',
  accentColor: '#38BDF8',
  pantsColor: '#1E293B',
  hairColor: '#231A18',
  hairStyle: 'bob',
  outfitStyle: 'hoodie',
  accessory: 'headphones',
  expression: 'happy',
};

// ------------------------------------------------------------
// 2. Animation Playground State
// ------------------------------------------------------------
export type AnimationActionId = 'idle' | 'walk' | 'run' | 'jump' | 'dance' | 'wave';

export interface AnimationConfig {
  action: AnimationActionId;
  speed: number;
  playing: boolean;
  turntable: boolean;
  stageColor: string;
}

export const DEFAULT_ANIMATION: AnimationConfig = {
  action: 'dance',
  speed: 1.0,
  playing: true,
  turntable: false,
  stageColor: '#EDE9FE',
};

// ------------------------------------------------------------
// 3. Shared Placeable Scene Item (Room, World, Theme Park)
// ------------------------------------------------------------
export interface SceneItem {
  id: string;
  kind: string;
  x: number;
  z: number;
  rotY: number;
  scale: number;
  color: string;
}

// Room Designer
export type RoomFloorFinish = 'wood' | 'marble' | 'carpet';
export type RoomLightMood = 'day' | 'sunset' | 'night';

export type RoomItemKind =
  | 'bed'
  | 'desk'
  | 'chair'
  | 'sofa'
  | 'bookshelf'
  | 'lamp'
  | 'plant'
  | 'rug'
  | 'tvconsole';

export interface RoomConfig {
  wallColor: string;
  floorFinish: RoomFloorFinish;
  mood: RoomLightMood;
  items: SceneItem[];
}

export const ROOM_CATALOG: Array<{ kind: RoomItemKind; label: BilingualText; defaultColor: string }> = [
  { kind: 'bed', label: { en: 'Bed', ms: 'Katil' }, defaultColor: '#A855F7' },
  { kind: 'desk', label: { en: 'Desk', ms: 'Meja' }, defaultColor: '#C28A5B' },
  { kind: 'chair', label: { en: 'Chair', ms: 'Kerusi' }, defaultColor: '#0EA5E9' },
  { kind: 'sofa', label: { en: 'Sofa', ms: 'Sofa' }, defaultColor: '#EC4899' },
  { kind: 'bookshelf', label: { en: 'Shelf', ms: 'Rak Buku' }, defaultColor: '#B57B4C' },
  { kind: 'lamp', label: { en: 'Lamp', ms: 'Lampu' }, defaultColor: '#FDE047' },
  { kind: 'plant', label: { en: 'Plant', ms: 'Pokok' }, defaultColor: '#10B981' },
  { kind: 'rug', label: { en: 'Rug', ms: 'Permaidani' }, defaultColor: '#FBCFE8' },
  { kind: 'tvconsole', label: { en: 'TV Unit', ms: 'Unit TV' }, defaultColor: '#334155' },
];

export const DEFAULT_ROOM: RoomConfig = {
  wallColor: '#F3E8FF',
  floorFinish: 'wood',
  mood: 'day',
  items: [
    { id: 'room-bed-1', kind: 'bed', x: -1.7, z: -1.5, rotY: 0, scale: 1, color: '#A855F7' },
    { id: 'room-rug-1', kind: 'rug', x: 0.4, z: 0.4, rotY: 0, scale: 1.05, color: '#FBCFE8' },
    { id: 'room-desk-1', kind: 'desk', x: 1.9, z: -2.0, rotY: 0, scale: 1, color: '#C28A5B' },
    { id: 'room-chair-1', kind: 'chair', x: 1.9, z: -1.0, rotY: Math.PI, scale: 1, color: '#0EA5E9' },
    { id: 'room-lamp-1', kind: 'lamp', x: -2.6, z: -2.4, rotY: 0, scale: 1, color: '#FDE047' },
    { id: 'room-plant-1', kind: 'plant', x: 2.5, z: 1.8, rotY: 0, scale: 1, color: '#10B981' },
    { id: 'room-sofa-1', kind: 'sofa', x: -1.5, z: 1.8, rotY: Math.PI / 2, scale: 0.92, color: '#EC4899' },
  ],
};

// ------------------------------------------------------------
// 4. Product Designer State
// ------------------------------------------------------------
export type ProductTypeId = 'sneaker' | 'bag' | 'watch' | 'bottle';
export type ProductFinishId = 'matte' | 'glossy' | 'metallic' | 'frosted';
export type ProductTextureId = 'smooth' | 'fabric' | 'carbon' | 'speckled';

export interface ProductConfig {
  type: ProductTypeId;
  primaryColor: string;
  accentColor: string;
  finish: ProductFinishId;
  texture: ProductTextureId;
  autoRotate: boolean;
}

export const DEFAULT_PRODUCT: ProductConfig = {
  type: 'sneaker',
  primaryColor: '#7C3AED',
  accentColor: '#38BDF8',
  finish: 'glossy',
  texture: 'smooth',
  autoRotate: true,
};

// ------------------------------------------------------------
// 5. Build Your Own 3D World State
// ------------------------------------------------------------
export type WorldMoodId = 'sunny' | 'golden' | 'pastel' | 'night';
export type WorldItemKind =
  | 'pine'
  | 'roundtree'
  | 'cottage'
  | 'tower'
  | 'road'
  | 'windmill'
  | 'balloon'
  | 'cloud'
  | 'car';

export interface WorldConfig {
  mood: WorldMoodId;
  items: SceneItem[];
}

export const WORLD_CATALOG: Array<{ kind: WorldItemKind; label: BilingualText; defaultColor: string }> = [
  { kind: 'pine', label: { en: 'Pine Tree', ms: 'Pokok Pain' }, defaultColor: '#16A34A' },
  { kind: 'roundtree', label: { en: 'Tree', ms: 'Pokok' }, defaultColor: '#22C55E' },
  { kind: 'cottage', label: { en: 'Cottage', ms: 'Rumah' }, defaultColor: '#F472B6' },
  { kind: 'tower', label: { en: 'Tower', ms: 'Menara' }, defaultColor: '#38BDF8' },
  { kind: 'road', label: { en: 'Road', ms: 'Jalan' }, defaultColor: '#475569' },
  { kind: 'windmill', label: { en: 'Windmill', ms: 'Kincir Angin' }, defaultColor: '#F97316' },
  { kind: 'balloon', label: { en: 'Balloon', ms: 'Belon Udara' }, defaultColor: '#EC4899' },
  { kind: 'cloud', label: { en: 'Cloud', ms: 'Awan' }, defaultColor: '#F8FAFC' },
  { kind: 'car', label: { en: 'Mini Car', ms: 'Kereta Mini' }, defaultColor: '#EF4444' },
];

export const DEFAULT_WORLD: WorldConfig = {
  mood: 'sunny',
  items: [
    { id: 'w-road-1', kind: 'road', x: 0, z: 0.4, rotY: 0, scale: 1.2, color: '#475569' },
    { id: 'w-road-2', kind: 'road', x: 1.6, z: 0.4, rotY: 0, scale: 1.2, color: '#475569' },
    { id: 'w-road-3', kind: 'road', x: -1.6, z: 0.4, rotY: 0, scale: 1.2, color: '#475569' },
    { id: 'w-house-1', kind: 'cottage', x: -1.6, z: -1.6, rotY: 0.15, scale: 1, color: '#F472B6' },
    { id: 'w-tower-1', kind: 'tower', x: 2.0, z: -1.8, rotY: 0, scale: 1.05, color: '#38BDF8' },
    { id: 'w-wind-1', kind: 'windmill', x: -3.0, z: 2.1, rotY: 0.5, scale: 1.05, color: '#F97316' },
    { id: 'w-tree-1', kind: 'pine', x: 0.2, z: -2.2, rotY: 0, scale: 1.1, color: '#15803D' },
    { id: 'w-tree-2', kind: 'roundtree', x: 2.8, z: 2.0, rotY: 0, scale: 1, color: '#22C55E' },
    { id: 'w-tree-3', kind: 'pine', x: -3.2, z: -0.6, rotY: 0, scale: 0.9, color: '#16A34A' },
    { id: 'w-balloon-1', kind: 'balloon', x: 0.6, z: -0.6, rotY: 0, scale: 1, color: '#EC4899' },
    { id: 'w-cloud-1', kind: 'cloud', x: -1.8, z: -2.4, rotY: 0, scale: 1, color: '#FFFFFF' },
    { id: 'w-car-1', kind: 'car', x: 0.2, z: 0.4, rotY: Math.PI / 2, scale: 1, color: '#EF4444' },
  ],
};

// ------------------------------------------------------------
// 6. Lighting Challenge State
// ------------------------------------------------------------
export type LightingPresetId = 'morning' | 'softbox' | 'golden' | 'dramatic' | 'neon' | 'moonlight';

export interface LightingConfig {
  preset: LightingPresetId;
  keyIntensity: number;
  keyColor: string;
  skyColor: string;
  rimIntensity: number;
  sunAzimuth: number;
  sunElevation: number;
  shadowsEnabled: boolean;
  fogDensity: number;
}

export const LIGHTING_PRESETS: Record<LightingPresetId, { label: BilingualText; config: LightingConfig }> = {
  morning: {
    label: { en: 'Morning Sun', ms: 'Pagi Cerah' },
    config: {
      preset: 'morning',
      keyIntensity: 2.4,
      keyColor: '#FFF7ED',
      skyColor: '#BAE6FD',
      rimIntensity: 0.9,
      sunAzimuth: 38,
      sunElevation: 52,
      shadowsEnabled: true,
      fogDensity: 0.018,
    },
  },
  softbox: {
    label: { en: 'Studio Softbox', ms: 'Softbox Studio' },
    config: {
      preset: 'softbox',
      keyIntensity: 2.0,
      keyColor: '#FFFFFF',
      skyColor: '#E9D5FF',
      rimIntensity: 1.5,
      sunAzimuth: 18,
      sunElevation: 44,
      shadowsEnabled: true,
      fogDensity: 0.012,
    },
  },
  golden: {
    label: { en: 'Golden Hour', ms: 'Senja Emas' },
    config: {
      preset: 'golden',
      keyIntensity: 2.9,
      keyColor: '#FDBA74',
      skyColor: '#FBCFE8',
      rimIntensity: 1.8,
      sunAzimuth: -68,
      sunElevation: 20,
      shadowsEnabled: true,
      fogDensity: 0.028,
    },
  },
  dramatic: {
    label: { en: 'Dramatic Rim', ms: 'Rim Dramatik' },
    config: {
      preset: 'dramatic',
      keyIntensity: 1.2,
      keyColor: '#FDE68A',
      skyColor: '#312E81',
      rimIntensity: 3.1,
      sunAzimuth: 155,
      sunElevation: 28,
      shadowsEnabled: true,
      fogDensity: 0.036,
    },
  },
  neon: {
    label: { en: 'Neon Night', ms: 'Malam Neon' },
    config: {
      preset: 'neon',
      keyIntensity: 1.35,
      keyColor: '#F472B6',
      skyColor: '#0EA5E9',
      rimIntensity: 2.6,
      sunAzimuth: -125,
      sunElevation: 34,
      shadowsEnabled: true,
      fogDensity: 0.04,
    },
  },
  moonlight: {
    label: { en: 'Moonlight', ms: 'Cahaya Bulan' },
    config: {
      preset: 'moonlight',
      keyIntensity: 1.45,
      keyColor: '#BFDBFE',
      skyColor: '#1E293B',
      rimIntensity: 1.7,
      sunAzimuth: 72,
      sunElevation: 48,
      shadowsEnabled: true,
      fogDensity: 0.032,
    },
  },
};

export const DEFAULT_LIGHTING: LightingConfig = { ...LIGHTING_PRESETS.morning.config };

// ------------------------------------------------------------
// 7. Theme Park State
// ------------------------------------------------------------
export type ParkMoodId = 'day' | 'sunset' | 'night';
export type ParkItemKind =
  | 'ferris'
  | 'carousel'
  | 'droptower'
  | 'swing'
  | 'stall'
  | 'lamp'
  | 'arch'
  | 'parktree'
  | 'visitor';

export interface ThemeParkConfig {
  mood: ParkMoodId;
  rideSpeed: number;
  tourCamera: boolean;
  items: SceneItem[];
}

export const PARK_CATALOG: Array<{ kind: ParkItemKind; label: BilingualText; defaultColor: string }> = [
  { kind: 'ferris', label: { en: 'Ferris Wheel', ms: 'Roda Ferris' }, defaultColor: '#EC4899' },
  { kind: 'carousel', label: { en: 'Carousel', ms: 'Karusel' }, defaultColor: '#A855F7' },
  { kind: 'droptower', label: { en: 'Drop Tower', ms: 'Menara Jatuh' }, defaultColor: '#0EA5E9' },
  { kind: 'swing', label: { en: 'Swing Ride', ms: 'Buaian' }, defaultColor: '#F97316' },
  { kind: 'stall', label: { en: 'Snack Stall', ms: 'Gerai Snek' }, defaultColor: '#EF4444' },
  { kind: 'lamp', label: { en: 'Park Lamp', ms: 'Lampu Taman' }, defaultColor: '#FDE047' },
  { kind: 'arch', label: { en: 'Balloon Arch', ms: 'Gerbang Belon' }, defaultColor: '#F472B6' },
  { kind: 'parktree', label: { en: 'Park Tree', ms: 'Pokok' }, defaultColor: '#10B981' },
  { kind: 'visitor', label: { en: 'Visitor', ms: 'Pengunjung' }, defaultColor: '#7C3AED' },
];

export const DEFAULT_THEMEPARK: ThemeParkConfig = {
  mood: 'sunset',
  rideSpeed: 1.0,
  tourCamera: false,
  items: [
    { id: 'tp-ferris-1', kind: 'ferris', x: -2.2, z: -1.8, rotY: 0.3, scale: 1.05, color: '#EC4899' },
    { id: 'tp-carousel-1', kind: 'carousel', x: 1.8, z: -0.9, rotY: 0, scale: 1.0, color: '#A855F7' },
    { id: 'tp-drop-1', kind: 'droptower', x: 2.8, z: -2.5, rotY: 0, scale: 0.95, color: '#0EA5E9' },
    { id: 'tp-swing-1', kind: 'swing', x: -1.9, z: 1.6, rotY: 0, scale: 0.95, color: '#F97316' },
    { id: 'tp-stall-1', kind: 'stall', x: 1.1, z: 2.1, rotY: -0.4, scale: 1.0, color: '#EF4444' },
    { id: 'tp-arch-1', kind: 'arch', x: -0.2, z: 3.1, rotY: 0, scale: 1.0, color: '#F472B6' },
    { id: 'tp-lamp-1', kind: 'lamp', x: -0.3, z: -0.2, rotY: 0, scale: 1.0, color: '#FDE047' },
    { id: 'tp-lamp-2', kind: 'lamp', x: 2.6, z: 1.2, rotY: 0, scale: 1.0, color: '#FDE047' },
    { id: 'tp-tree-1', kind: 'parktree', x: -3.6, z: 0.2, rotY: 0, scale: 1.0, color: '#10B981' },
    { id: 'tp-tree-2', kind: 'parktree', x: 3.7, z: 0.1, rotY: 0, scale: 0.9, color: '#22C55E' },
    { id: 'tp-visitor-1', kind: 'visitor', x: -0.4, z: 1.3, rotY: 0.4, scale: 0.95, color: '#7C3AED' },
    { id: 'tp-visitor-2', kind: 'visitor', x: 0.9, z: 0.9, rotY: -1.2, scale: 0.95, color: '#0EA5E9' },
  ],
};

// ------------------------------------------------------------
// Full Playground Save Store (localStorage)
// ------------------------------------------------------------
export interface PlaygroundSaveData {
  character: CharacterConfig;
  animation: AnimationConfig;
  room: RoomConfig;
  product: ProductConfig;
  world: WorldConfig;
  lighting: LightingConfig;
  themepark: ThemeParkConfig;
  savedActivities: PlaygroundActivityId[];
}

const STORAGE_KEY = 'spotlight_3d_playground_v2';

export function getDefaultPlaygroundSave(): PlaygroundSaveData {
  return {
    character: { ...DEFAULT_CHARACTER },
    animation: { ...DEFAULT_ANIMATION },
    room: { ...DEFAULT_ROOM, items: DEFAULT_ROOM.items.map((i) => ({ ...i })) },
    product: { ...DEFAULT_PRODUCT },
    world: { ...DEFAULT_WORLD, items: DEFAULT_WORLD.items.map((i) => ({ ...i })) },
    lighting: { ...DEFAULT_LIGHTING },
    themepark: { ...DEFAULT_THEMEPARK, items: DEFAULT_THEMEPARK.items.map((i) => ({ ...i })) },
    savedActivities: [],
  };
}

export function loadPlaygroundSave(): PlaygroundSaveData {
  const defaults = getDefaultPlaygroundSave();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PlaygroundSaveData>;
    return {
      character: { ...defaults.character, ...(parsed.character || {}) },
      animation: { ...defaults.animation, ...(parsed.animation || {}) },
      room: {
        ...defaults.room,
        ...(parsed.room || {}),
        items: Array.isArray(parsed.room?.items) ? parsed.room!.items : defaults.room.items,
      },
      product: { ...defaults.product, ...(parsed.product || {}) },
      world: {
        ...defaults.world,
        ...(parsed.world || {}),
        items: Array.isArray(parsed.world?.items) ? parsed.world!.items : defaults.world.items,
      },
      lighting: { ...defaults.lighting, ...(parsed.lighting || {}) },
      themepark: {
        ...defaults.themepark,
        ...(parsed.themepark || {}),
        items: Array.isArray(parsed.themepark?.items) ? parsed.themepark!.items : defaults.themepark.items,
      },
      savedActivities: Array.isArray(parsed.savedActivities) ? parsed.savedActivities : [],
    };
  } catch {
    return defaults;
  }
}

export function persistPlaygroundSave(data: PlaygroundSaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota or private browsing errors
  }
}

export function makeItemId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
