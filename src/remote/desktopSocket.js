import { io } from 'socket.io-client';
import { liveActions, liveStore } from '../hooks/liveStore';
import { productStore, dragState } from '../hooks/store';
import { scrollToId } from '../hooks/smooth';
import { ASSEMBLY_ORDER } from '../data/phoneParts';
import { remoteBase } from './api';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// desktop side: joins the session, reports the state, applies validated remote commands
export function connectDesktop({ sessionId, desktopKey, onStatus, onReset }) {
  const socket = io(remoteBase() || undefined, {
    auth: { role: 'desktop', sessionId, key: desktopKey },
    reconnectionDelayMax: 5000,
  });

  const report = () => {
    const s = liveStore.get();
    socket.emit('state', {
      screen: s.screen,
      app: s.app,
      wallpaper: s.wallpaper,
      brightness: s.brightness,
      volume: s.volume,
      wifi: s.wifi,
      bluetooth: s.bluetooth,
      section: productStore.get().section,
    });
  };

  const unsubLive = liveStore.subscribe(report);

  // report section changes only, so slider drags don't flood the connection
  let lastSection = -1;
  const unsubProduct = productStore.subscribe(() => {
    const sec = productStore.get().section;
    if (sec !== lastSection) {
      lastSection = sec;
      report();
    }
  });

  socket.on('connect', () => {
    onStatus('connected');
    report();
  });
  socket.on('disconnect', () => onStatus('reconnecting'));
  socket.on('connect_error', (e) => onStatus(`error: ${e.message}`));
  socket.on('controller:joined', () => {
    productStore.set({ controllerLinked: true });
    onStatus('controller');
  });
  socket.on('controller:left', () => onStatus('connected'));
  socket.on('state:request', report);
  socket.on('session:paired', () => {
    productStore.set({ controllerLinked: true });
    onStatus('controller');
  });
  socket.on('session:reset', (payload) => {
    productStore.set({ controllerLinked: false });
    onStatus('reset');
    if (payload && onReset) onReset(payload);
  });

  socket.on('command', (cmd) => {
    switch (cmd.type) {
      // virtual phone
      case 'unlock': return liveActions.unlock();
      case 'lock': return liveActions.lock();
      case 'home': return liveActions.home();
      case 'open': return liveActions.open(cmd.value);
      case 'setPage': return liveActions.setPage(cmd.value);
      case 'setBrightness': return liveActions.setBrightness(cmd.value);
      case 'setVolume': return liveActions.setVolume(cmd.value);
      case 'setWallpaper': return liveActions.setWallpaper(cmd.value);
      case 'toggleWifi': return liveActions.toggleWifi();
      case 'toggleBluetooth': return liveActions.toggleBluetooth();
      case 'takePhoto': return liveActions.takePhoto();

      // the page
      case 'scrollTo': return scrollToId(cmd.value);
      case 'nudge': return window.scrollBy({ top: cmd.value * 420, behavior: 'smooth' });
      case 'explode': return productStore.set({ explosion: cmd.value / 100 });
      case 'xrayView': return productStore.set({ view: cmd.value === 'auto' ? null : cmd.value });
      case 'colorway': return productStore.set({ colorway: cmd.value });
      case 'lens': return productStore.set({ lens: cmd.value });
      case 'assembly': {
        if (cmd.value === 'restart') return productStore.set({ assemblyStep: 0, autoPlay: false });
        const step = productStore.get().assemblyStep + (cmd.value === 'next' ? 1 : -1);
        return productStore.set({ assemblyStep: clamp(step, 0, ASSEMBLY_ORDER.length), autoPlay: false });
      }
      case 'spin': {
        dragState.ry += cmd.value.dx * 0.008;
        dragState.rx = clamp(dragState.rx + cmd.value.dy * 0.004, -0.6, 0.6);
        return undefined;
      }
      case 'reset': {
        dragState.rx = 0;
        dragState.ry = 0;
        return productStore.set({
          explosion: 0, selected: null, hidden: [], xray: false, view: null, autoRotate: false,
          colorway: 'titanium', lens: 0, assemblyStep: 0, autoPlay: false,
        });
      }
      default: return undefined;
    }
  });

  return () => {
    unsubLive();
    unsubProduct();
    socket.disconnect();
  };
}

