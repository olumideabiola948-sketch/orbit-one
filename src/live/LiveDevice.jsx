import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Wifi, Bluetooth } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { liveStore, liveActions } from '../hooks/liveStore';
import { playTone } from '../hooks/sound';
import { APPS, DOCK, PAGES, WALLPAPERS, BATTERY } from '../data/live';
import { useGesture } from './gesture';
import { APP_VIEWS } from './apps';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// swipe rules: an open panel first, then unlock, then edge gestures
function handleSwipe(dir, pos) {
  const s = liveStore.get();

  if (s.panel) {
    if (dir === 'up') liveActions.setPanel(null);
    return;
  }
  if (dir === 'down' && pos.y < 80) {
    liveActions.setPanel(pos.x > pos.w * 0.6 ? 'control' : 'notifications');
    return;
  }
  if (s.screen === 'lock') {
    if (dir === 'up') liveActions.unlock();
    return;
  }
  if (s.screen === 'app') {
    if (dir === 'up' && pos.y > pos.h - 70) liveActions.home();
    return;
  }
  if (dir === 'left') liveActions.setPage(s.page + 1);
  if (dir === 'right') liveActions.setPage(s.page - 1);
}

function StatusBar({ now, wifi, bluetooth }) {
  return (
    <div className="live-status">
      <span>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      <span className="live-status__icons">
        {wifi && <Wifi size={13} aria-label="Wi-Fi on" />}
        {bluetooth && <Bluetooth size={13} aria-label="Bluetooth on" />}
        <span>{BATTERY}%</span>
      </span>
    </div>
  );
}

function LockScreen({ now }) {
  return (
    <div className="live-lock">
      <p className="live-lock__date">{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <p className="live-lock__time">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
      <button className="live-lock__unlock" onClick={liveActions.unlock}>
        Swipe up to unlock
      </button>
    </div>
  );
}

function AppIcon({ id, compact }) {
  const app = APPS[id];
  return (
    <button className={`live-app ${compact ? 'is-compact' : ''}`} onClick={() => liveActions.open(id)} aria-label={`Open ${app.name}`}>
      <span className="live-app__tile" style={{ background: `linear-gradient(145deg, ${app.tint}, #0b1222)` }}>
        {app.name.charAt(0)}
      </span>
      {!compact && <span className="live-app__name">{app.name}</span>}
    </button>
  );
}

function HomeScreen() {
  const page = useStore(liveStore, (s) => s.page);
  return (
    <div className="live-home">
      <div className="live-home__viewport">
        <div className="live-home__track" style={{ transform: `translateX(-${page * 100}%)` }}>
          {PAGES.map((ids, i) => (
            <div className="live-grid" key={i}>
              {ids.map((id) => (
                <AppIcon key={id} id={id} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="live-dots" aria-hidden="true">
        {PAGES.map((_, i) => (
          <span key={i} className={i === page ? 'is-on' : ''} />
        ))}
      </div>
      <div className="live-dock">
        {DOCK.map((id) => (
          <AppIcon key={id} id={id} compact />
        ))}
      </div>
    </div>
  );
}

function AppScreen({ app }) {
  const View = APP_VIEWS[app];
  return (
    <div className="live-appscreen">
      <header className="live-appscreen__bar">
        <button onClick={liveActions.home} aria-label="Back to home">
          Home
        </button>
        <span>{APPS[app].name}</span>
      </header>
      <div className="live-appscreen__body">
        <View key={app} name={APPS[app].name} />
      </div>
      <button className="live-pill" onClick={liveActions.home} aria-label="Go to home screen" />
    </div>
  );
}

function Notifications() {
  const list = useStore(liveStore, (s) => s.notifications);
  return (
    <>
      <div className="live-panel__head">
        <span>Notifications</span>
        {list.length > 0 && <button onClick={liveActions.clearAll}>Clear all</button>}
      </div>
      {list.length === 0 && <p className="live-muted">No notifications.</p>}
      <ul className="live-notes">
        {list.map((n) => (
          <li key={n.id} className="live-note">
            <div>
              <span className="live-note__app">{n.app}</span>
              <strong>{n.title}</strong>
              <span>{n.body}</span>
            </div>
            <button onClick={() => liveActions.dismiss(n.id)} aria-label={`Dismiss ${n.title}`}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function ControlCentre() {
  const brightness = useStore(liveStore, (s) => s.brightness);
  const volume = useStore(liveStore, (s) => s.volume);
  const wifi = useStore(liveStore, (s) => s.wifi);
  const bluetooth = useStore(liveStore, (s) => s.bluetooth);

  return (
    <div className="live-cc">
      <div className="live-cc__tiles">
        <button className={`live-tile ${wifi ? 'is-on' : ''}`} aria-pressed={wifi} onClick={liveActions.toggleWifi}>
          <Wifi size={16} />
          <span>Wi-Fi</span>
          <small>{wifi ? 'On (simulated)' : 'Off'}</small>
        </button>
        <button className={`live-tile ${bluetooth ? 'is-on' : ''}`} aria-pressed={bluetooth} onClick={liveActions.toggleBluetooth}>
          <Bluetooth size={16} />
          <span>Bluetooth</span>
          <small>{bluetooth ? 'On (simulated)' : 'Off'}</small>
        </button>
        <button className="live-tile" onClick={() => liveActions.open('camera')}>
          <span>Camera</span>
          <small>Demo</small>
        </button>
      </div>
      <label className="live-slider">
        <span>
          Brightness <strong>{brightness}%</strong>
        </span>
        <input
          type="range"
          min="20"
          max="100"
          value={brightness}
          aria-label="Brightness"
          onChange={(e) => liveActions.setBrightness(Number(e.target.value))}
        />
      </label>
      <label className="live-slider">
        <span>
          Volume <strong>{volume}%</strong>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          aria-label="Volume"
          onChange={(e) => {
            const v = Number(e.target.value);
            liveActions.setVolume(v);
            playTone(440, 0.08, 0.05 * (v / 100));
          }}
        />
      </label>
      <p className="live-muted">Simulated controls. They only change this virtual phone.</p>
    </div>
  );
}

function Panel({ kind }) {
  return (
    <motion.div
      className="live-panel-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) liveActions.setPanel(null);
      }}
    >
      <motion.section
        className="live-panel"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        aria-label={kind === 'control' ? 'Control Centre' : 'Notifications'}
      >
        {kind === 'control' ? <ControlCentre /> : <Notifications />}
      </motion.section>
    </motion.div>
  );
}

export default function LiveDevice() {
  const screen = useStore(liveStore, (s) => s.screen);
  const app = useStore(liveStore, (s) => s.app);
  const panel = useStore(liveStore, (s) => s.panel);
  const wallpaper = useStore(liveStore, (s) => s.wallpaper);
  const brightness = useStore(liveStore, (s) => s.brightness);
  const wifi = useStore(liveStore, (s) => s.wifi);
  const bluetooth = useStore(liveStore, (s) => s.bluetooth);
  const now = useClock();
  const gesture = useGesture(handleSwipe);

  return (
    <div className="live-device" data-nodrag>
      <div className="live-device__frame">
        <div className="live-device__screen" {...gesture}>
          <div className="live-wall" style={{ background: WALLPAPERS[wallpaper] }} />
          <StatusBar now={now} wifi={wifi} bluetooth={bluetooth} />
          {screen === 'lock' && <LockScreen now={now} />}
          {screen === 'home' && <HomeScreen />}
          {screen === 'app' && <AppScreen app={app} />}
          <AnimatePresence>{panel && <Panel key={panel} kind={panel} />}</AnimatePresence>
          <div className="live-dim" style={{ opacity: ((100 - brightness) / 100) * 0.8 }} />
        </div>
      </div>
      <p className="live-caption">Simulated ORBIT ONE software</p>
    </div>
  );
}
