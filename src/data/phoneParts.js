// shared ORBIT ONE geometry and part data. every scene and panel reads from here.
// all specifications are fictional ORBIT ONE design concepts.
export const PHONE = { W: 1.5, H: 3.05, D: 0.2 };
export const EXPLODE_DISTANCE = 1.4;
export const XRAY_SECTION = 6;     // ORBIT X-RAY, page index
export const ASSEMBLY_SECTION = 7; // ORBIT ASSEMBLY, page index

export const COLORWAYS = {
  titanium: { frame: '#c9ccd3', back: '#11151f' },
  midnight: { frame: '#3a4a6b', back: '#070b16' },
  obsidian: { frame: '#1b1d22', back: '#050507' },
};

export const LENSES = [
  { x: -0.13, y: 0.13 },
  { x: 0.13, y: 0.13 },
  { x: -0.13, y: -0.13 },
];

// camera presets: [rotX, rotY, rotZ] in radians
export const VIEWS = {
  front: [0, 0, 0],
  rear: [0, Math.PI, 0],
  side: [0, Math.PI / 2, 0],
  threeQuarter: [0.25, 0.7, 0],
  internal: [0.45, 2.4, 0.1],
};

// position = assembled place, explode = direction of travel at 100%
export const PARTS = [
  {
    id: 'frame', num: '12', name: 'Titanium Structural Frame', category: 'Structure', layer: 'Chassis',
    material: 'Machined titanium, bead-blasted',
    description: 'The skeleton of ORBIT ONE. One machined band holds every other layer in place.',
    function: 'Carries the load of the phone and grounds the antenna bands.',
    spec: 'Concept: single-piece band, no visible seams',
    position: [0, 0, 0], explode: [0, 0, 0],
  },
  {
    id: 'backGlass', num: '01', name: 'Rear Protective Glass', category: 'Glass', layer: 'Rear shell',
    material: 'Ion-strengthened glass',
    description: 'Polished to reflect the room rather than the lamp above it.',
    function: 'Protects the rear optics and passes wireless charging through the shell.',
    spec: 'Concept: 0.7 mm rear glass',
    position: [0, 0, -PHONE.D / 2], explode: [0, 0, -1],
  },
  {
    id: 'cameraModule', num: '02', name: 'Camera Housing', category: 'Optics', layer: 'Rear optics',
    material: 'Anodised aluminium with sapphire lens covers',
    description: 'Holds the main, telephoto and ultra-wide lenses in one machined housing.',
    function: 'Aligns three lens paths and keeps them sealed from dust.',
    spec: 'Concept: 48 MP main, 12 MP telephoto, 50 MP ultra-wide',
    position: [-0.36, 1.0, -PHONE.D / 2 - 0.035], explode: [0, 0, -0.7],
  },
  {
    id: 'bezel', num: '15', name: 'Front Protective Glass', category: 'Glass', layer: 'Front shell',
    material: 'Ion-strengthened glass with black ink border',
    description: 'Curved at the edges so light travels cleanly around every turn.',
    function: 'Protects the display and hides the sensor band behind the border.',
    spec: 'Concept: curved-edge front glass',
    position: [0, 0, PHONE.D / 2 + 0.002], explode: [0, 0, 0.6],
  },
  {
    id: 'screen', num: '13', name: 'OLED Display Panel', category: 'Display', layer: 'Display assembly',
    material: 'LTPO OLED',
    description: 'The panel that lights the screen. Shown here with the live ORBIT wallpaper.',
    function: 'Renders content at adaptive refresh rates up to 120 Hz.',
    spec: 'Concept: 6.9 in, 2800 nits peak, 99.9% DCI-P3',
    position: [0, 0, PHONE.D / 2 + 0.01], explode: [0, 0, 1.0],
  },
  {
    id: 'sideRight', num: '18', name: 'Side Button (right)', category: 'Controls', layer: 'Edge',
    material: 'Stainless steel key',
    description: 'A short-travel key tuned to feel the same at every temperature.',
    function: 'Side control on the right edge.',
    spec: 'Concept: tactile key, short deliberate travel',
    position: [PHONE.W / 2 + 0.01, 0.55, 0], explode: [0.5, 0, 0],
  },
  {
    id: 'sideLeftTop', num: '18', name: 'Side Button (left, upper)', category: 'Controls', layer: 'Edge',
    material: 'Stainless steel key',
    description: 'The upper key on the left edge, machined to match the frame radius.',
    function: 'Volume control.',
    spec: 'Concept: tactile key, short deliberate travel',
    position: [-PHONE.W / 2 - 0.01, 0.85, 0], explode: [-0.5, 0, 0],
  },
  {
    id: 'sideLeftBottom', num: '18', name: 'Side Button (left, lower)', category: 'Controls', layer: 'Edge',
    material: 'Stainless steel key',
    description: 'The lower key on the left edge, sharing the same tactile profile.',
    function: 'Action control.',
    spec: 'Concept: tactile key, short deliberate travel',
    position: [-PHONE.W / 2 - 0.01, 0.42, 0], explode: [-0.5, 0, 0],
  },
];

// assembly order: outermost layers come off first, so they go on last
export const ASSEMBLY_ORDER = [
  'frame', 'cameraModule', 'screen', 'sideRight', 'sideLeftTop', 'sideLeftBottom', 'bezel', 'backGlass',
];
export const LIVE_SECTION = 8; // ORBIT LIVE, page index

export const SHOWCASE_SECTION = 5; // freestyle showcase, page index

