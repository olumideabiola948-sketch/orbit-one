// virtual ORBIT ONE software. simulated only: nothing here reads or controls a real device.
export const WALLPAPERS = {
  aurora: 'radial-gradient(120% 80% at 20% 10%, #2a6dff 0%, #0a1430 45%, #02040a 100%)',
  midnight: 'linear-gradient(170deg, #0c1a3d 0%, #03050b 60%, #000 100%)',
  ember: 'radial-gradient(110% 70% at 80% 0%, #5a3cff 0%, #1a0f3a 45%, #05030c 100%)',
};

export const WALLPAPER_NAMES = { aurora: 'Aurora', midnight: 'Midnight', ember: 'Violet' };

export const APPS = {
  camera: { name: 'Camera', tint: '#2a6dff' },
  intelligence: { name: 'Intelligence', tint: '#4ea8ff' },
  music: { name: 'Music', tint: '#c25a8a' },
  settings: { name: 'Settings', tint: '#5b6478' },
  gallery: { name: 'Gallery', tint: '#3b8ea5' },
  battery: { name: 'Battery', tint: '#3f9e6b' },
  clock: { name: 'Clock', tint: '#6b5bd6' },
  display: { name: 'Display', tint: '#2f7bff' },
  wallpaper: { name: 'Wallpaper', tint: '#7a5ad6' },
  notes: { name: 'Notes', tint: '#c9a64a' },
  calendar: { name: 'Calendar', tint: '#c9655a' },
  files: { name: 'Files', tint: '#4f6aa8' },
};

export const DOCK = ['camera', 'intelligence', 'music', 'settings'];

// home-screen pages, swipe left and right between them
export const PAGES = [
  ['gallery', 'battery', 'clock', 'display', 'wallpaper', 'notes'],
  ['calendar', 'files'],
];

export const BATTERY = 82;

export const NOTIFICATIONS = [
  { id: 1, app: 'Messages', title: 'Mum', body: 'Are you landing tonight?' },
  { id: 2, app: 'Calendar', title: 'Design review', body: '14:30 · Studio B' },
  { id: 3, app: 'ORBIT', title: 'Update ready', body: 'Night Sense improvements are available.' },
];

export const TRACKS = [
  { title: 'Night Drive', hue: 220 },
  { title: 'Glass Horizon', hue: 260 },
  { title: 'Low Orbit', hue: 190 },
];

// demo mode: predefined answers only, no AI service is connected yet
export const QA = {
  'What is Night Sense?': "Night Sense reads the room and adjusts the camera and display without asking. Low light is recovered, not brightened.",
  'How long does the battery last?': 'Concept figure: a full day of mixed use. Battery numbers here are fictional.',
  'Can it translate calls?': "Live Lingo translates speech on-device, in real time, and keeps the speaker's voice intact.",
};
