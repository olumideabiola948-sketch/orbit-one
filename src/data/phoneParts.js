// shared ORBIT ONE geometry and part data. every scene and panel reads from here.
// all specifications are fictional ORBIT ONE design concepts.
export const PHONE = { W: 1.5, H: 3.05, D: 0.164 }; // 8.6 mm at 52.5 mm per unit (design target)
export const EXPLODE_DISTANCE = 1.4;
export const XRAY_SECTION = 6;     // ORBIT X-RAY, page index
export const ASSEMBLY_SECTION = 7; // ORBIT ASSEMBLY, page index

export const COLORWAYS = {
  titanium: { frame: '#c9ccd3', back: '#11151f' },
  midnight: { frame: '#3a4a6b', back: '#070b16' },
  obsidian: { frame: '#1b1d22', back: '#050507' },
  arctic: { frame: '#8fc4e8', back: '#0d1a2b' },
  graphite: { frame: '#4a4e57', back: '#0c0d10' },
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
  left: [0, -Math.PI / 2, 0],
  right: [0, Math.PI / 2, 0],
  top: [Math.PI / 2, 0, 0],
  bottom: [-Math.PI / 2, 0, 0],
  internal: [0.45, 2.4, 0.1],
};

// position = assembled place, explode = direction of travel at 100%
export const PARTS = [
  {
    id: 'frame', num: '12', name: 'Titanium Structural Frame', category: 'Structure', layer: 'Chassis',
    material: 'Proposed: titanium frame; finish to be confirmed',
    description: 'Proposed structure: one band carries the internal layers.',
    function: 'Target: structural role; antenna layout under development.',
    spec: 'Target: one-piece band; construction under development',
    position: [0, 0, 0], explode: [0, 0, 0],
  },
  {
    id: 'backGlass', num: '01', name: 'Rear Protective Glass', category: 'Glass', layer: 'Rear shell',
    material: 'Proposed: glass; treatment to be confirmed',
    description: 'Surface treatment to be confirmed.',
    function: 'Target: protects rear optics; wireless charging path under development.',
    spec: 'Target: rear glass thickness to be confirmed',
    position: [0, 0, -PHONE.D / 2], explode: [0, 0, -1],
  },
  {
    id: 'cameraModule', num: '02', name: 'Camera Housing', category: 'Optics', layer: 'Rear optics',
    material: 'Proposed: camera housing material to be confirmed',
    description: 'Proposed: holds the main, telephoto and ultra-wide lenses in one housing.',
    function: 'Target: aligns three lens paths; sealing approach to be confirmed.',
    spec: 'Target: three rear cameras, telephoto included; specifications to be confirmed',
    position: [-0.36, 1.0, -PHONE.D / 2 - 0.035], explode: [0, 0, -0.7],
  },
  {
    id: 'bezel', num: '15', name: 'Front Protective Glass', category: 'Glass', layer: 'Front shell',
    material: 'Proposed: glass with a dark border; treatment to be confirmed',
    description: 'Target: edge shape under development.',
    function: 'Target: protects the display; border design under development.',
    spec: 'Target: front glass construction to be confirmed',
    position: [0, 0, PHONE.D / 2 + 0.002], explode: [0, 0, 0.6],
  },
  {
    id: 'screen', num: '13', name: 'OLED Display Panel', category: 'Display', layer: 'Display assembly',
    material: 'Proposed: OLED display; panel type to be confirmed',
    description: 'The panel that lights the screen. Shown here with the live ORBIT wallpaper.',
    function: 'Target: adaptive refresh rate; range to be confirmed.',
    spec: 'Target: 6.9 inch display; brightness and colour to be confirmed',
    position: [0, 0, PHONE.D / 2 + 0.01], explode: [0, 0, 1.0],
  },
  {
    id: 'sideRight', num: '18', name: 'Side Button (right)', category: 'Controls', layer: 'Edge',
    material: 'Proposed: key material to be confirmed',
    description: 'Key feel to be tuned and validated.',
    function: 'Side control on the right edge.',
    spec: 'Target: key travel to be confirmed',
    position: [PHONE.W / 2 + 0.01, 0.55, 0], explode: [0.5, 0, 0],
  },
  {
    id: 'sideLeftTop', num: '18', name: 'Side Button (left, upper)', category: 'Controls', layer: 'Edge',
    material: 'Proposed: key material to be confirmed',
    description: 'Upper key on the left edge. Position is a design target.',
    function: 'Volume control.',
    spec: 'Target: key travel to be confirmed',
    position: [-PHONE.W / 2 - 0.01, 0.85, 0], explode: [-0.5, 0, 0],
  },
  {
    id: 'sideLeftBottom', num: '18', name: 'Side Button (left, lower)', category: 'Controls', layer: 'Edge',
    material: 'Proposed: key material to be confirmed',
    description: 'Lower key on the left edge. Position is a design target.',
    function: 'Action control.',
    spec: 'Target: key travel to be confirmed',
    position: [-PHONE.W / 2 - 0.01, 0.42, 0], explode: [-0.5, 0, 0],
  },
];

// assembly order: outermost layers come off first, so they go on last
export const ASSEMBLY_ORDER = [
  'frame', 'cameraModule', 'screen', 'sideRight', 'sideLeftTop', 'sideLeftBottom', 'bezel', 'backGlass',
];
export const LIVE_SECTION = 8; // ORBIT LIVE, page index

export const SHOWCASE_SECTION = 5; // freestyle showcase, page index




export const DESIGN_SECTION = 1; // ORBIT Design, page index

