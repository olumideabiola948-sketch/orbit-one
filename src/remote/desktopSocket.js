import { io } from 'socket.io-client';
import { liveActions, liveStore } from '../hooks/liveStore';
import { remoteBase } from './api';

// desktop side: joins the session, reports the virtual phone state, applies remote commands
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
    });
  };

  const unsub = liveStore.subscribe(report);

  socket.on('connect', () => {
    onStatus('connected');
    report();
  });
  socket.on('disconnect', () => onStatus('reconnecting'));
  socket.on('connect_error', (e) => onStatus(`error: ${e.message}`));
  socket.on('controller:joined', () => onStatus('controller'));
  socket.on('controller:left', () => onStatus('connected'));
  socket.on('state:request', report);
  socket.on('session:paired', () => onStatus('controller'));
  // a new pairing code arrives with the reset, so the panel can show it
  socket.on('session:reset', (payload) => {
    onStatus('reset');
    if (payload && onReset) onReset(payload);
  });

  // only these commands can change the virtual phone; the server already validated them
  socket.on('command', (cmd) => {
    switch (cmd.type) {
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
      default: return undefined;
    }
  });

  return () => {
    unsub();
    socket.disconnect();
  };
}
