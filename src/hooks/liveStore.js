import { createStore } from './store';
import { NOTIFICATIONS, PAGES, TRACKS } from '../data/live';

// virtual ORBIT ONE state. taps, swipes and later the ORBIT REMOTE all write through liveActions.
export const liveStore = createStore({
  screen: 'lock',          // lock | home | app
  app: null,
  page: 0,
  panel: null,             // notifications | control | null
  wallpaper: 'aurora',
  brightness: 85,          // 20..100
  volume: 50,              // 0..100
  wifi: true,
  bluetooth: false,
  notifications: NOTIFICATIONS,
  photos: [],              // hue values of shots taken in the demo camera
  lens: 1,                 // 0 = 0.5x, 1 = 1x, 2 = 2x
  track: 0,
  playing: false,
});

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const liveActions = {
  unlock: () => liveStore.set({ screen: 'home', panel: null }),
  lock: () => liveStore.set({ screen: 'lock', app: null, panel: null }),
  home: () => liveStore.set({ screen: 'home', app: null, panel: null }),
  open: (app) => liveStore.set({ screen: 'app', app, panel: null }),
  setPage: (n) => liveStore.set({ page: clamp(n, 0, PAGES.length - 1) }),
  setPanel: (panel) => liveStore.set({ panel }),
  setWallpaper: (wallpaper) => liveStore.set({ wallpaper }),
  setBrightness: (v) => liveStore.set({ brightness: clamp(v, 20, 100) }),
  setVolume: (v) => liveStore.set({ volume: clamp(v, 0, 100) }),
  toggleWifi: () => liveStore.set({ wifi: !liveStore.get().wifi }),
  toggleBluetooth: () => liveStore.set({ bluetooth: !liveStore.get().bluetooth }),
  dismiss: (id) => liveStore.set({ notifications: liveStore.get().notifications.filter((n) => n.id !== id) }),
  clearAll: () => liveStore.set({ notifications: [] }),
  setLens: (lens) => liveStore.set({ lens }),
  takePhoto: () => {
    const hue = Math.floor(Math.random() * 360);
    liveStore.set({ photos: [hue, ...liveStore.get().photos].slice(0, 12) });
  },
  togglePlay: () => liveStore.set({ playing: !liveStore.get().playing }),
  nextTrack: () => liveStore.set({ track: (liveStore.get().track + 1) % TRACKS.length }),
  prevTrack: () => liveStore.set({ track: (liveStore.get().track + TRACKS.length - 1) % TRACKS.length }),
};

