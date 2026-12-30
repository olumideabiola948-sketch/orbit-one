import { useState, useEffect, useRef } from 'react';
import { useStore } from '../hooks/useStore';
import { liveStore, liveActions } from '../hooks/liveStore';
import { playTone } from '../hooks/sound';
import { TRACKS, BATTERY, QA, WALLPAPERS, WALLPAPER_NAMES, APPS } from '../data/live';

// every app here is a simulation. nothing reaches a real camera, microphone, file or account.

const SAMPLE_HUES = [210, 260, 190, 320, 40, 150];
const tile = (hue) => `linear-gradient(145deg, hsl(${hue}, 70%, 55%), hsl(${(hue + 40) % 360}, 60%, 18%))`;
const EVENTS = [
  ['09:00', 'Standup'],
  ['14:30', 'Design review · Studio B'],
  ['18:00', 'Dinner'],
];

function useSecondClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function CameraApp() {
  const lens = useStore(liveStore, (s) => s.lens);
  const photos = useStore(liveStore, (s) => s.photos);
  const [flash, setFlash] = useState(false);
  const zooms = ['0.5x', '1x', '2x'];
  const scales = [0.8, 1, 1.45];

  const shoot = () => {
    liveActions.takePhoto();
    playTone(900, 0.12, 0.05);
    setFlash(true);
    setTimeout(() => setFlash(false), 160);
  };

  return (
    <div className="live-cam">
      <div className="live-cam__view">
        <div className="live-cam__scene" style={{ transform: `scale(${scales[lens]})` }}>
          <span className="live-cam__sun" />
          <span className="live-cam__hill" />
        </div>
        <div className="live-cam__grid" aria-hidden="true" />
        {flash && <div className="live-cam__flash" />}
      </div>
      <div className="live-cam__zoom">
        {zooms.map((z, i) => (
          <button key={z} aria-pressed={lens === i} onClick={() => liveActions.setLens(i)}>
            {z}
          </button>
        ))}
      </div>
      <div className="live-cam__bar">
        <span>{photos.length} saved</span>
        <button className="live-shutter" onClick={shoot} aria-label="Take photo" />
      </div>
      <p className="live-muted">Demo viewfinder. It does not use a real camera.</p>
    </div>
  );
}

export function GalleryApp() {
  const photos = useStore(liveStore, (s) => s.photos);
  const [openId, setOpenId] = useState(null);

  const all = [
    ...photos.map((hue, i) => ({ id: `shot-${i}`, hue, label: 'Your shot' })),
    ...SAMPLE_HUES.map((hue, i) => ({ id: `sample-${i}`, hue, label: 'Sample' })),
  ];
  const current = all.find((x) => x.id === openId);

  if (current) {
    return (
      <div className="live-gallery-view">
        <div className="live-gallery-view__img" style={{ background: tile(current.hue) }} />
        <p className="live-muted">{current.label}</p>
        <button className="live-chip" onClick={() => setOpenId(null)}>
          Back to grid
        </button>
      </div>
    );
  }

  return (
    <div className="live-gallery">
      {all.map((x) => (
        <button
          key={x.id}
          className="live-gallery__tile"
          style={{ background: tile(x.hue) }}
          onClick={() => setOpenId(x.id)}
          aria-label={`${x.label}, open`}
        />
      ))}
    </div>
  );
}

export function MusicApp() {
  const track = useStore(liveStore, (s) => s.track);
  const playing = useStore(liveStore, (s) => s.playing);
  const [progress, setProgress] = useState(0);
  const info = TRACKS[track];

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setProgress((p) => Math.min(1, p + 0.01)), 100);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    setProgress(0);
  }, [track]);

  useEffect(() => {
    if (progress >= 1) liveActions.nextTrack();
  }, [progress]);

  return (
    <div className="live-music">
      <div className="live-music__art" style={{ background: `linear-gradient(145deg, hsl(${info.hue}, 60%, 50%), #05070d)` }} />
      <p className="live-music__title">{info.title}</p>
      <div className="live-music__bar">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="live-music__controls">
        <button onClick={liveActions.prevTrack} aria-label="Previous track">
          Prev
        </button>
        <button className="live-chip" onClick={liveActions.togglePlay}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button onClick={liveActions.nextTrack} aria-label="Next track">
          Next
        </button>
      </div>
      <p className="live-muted">Simulated playback. No audio is played.</p>
    </div>
  );
}

export function IntelligenceApp() {
  const [log, setLog] = useState([]);
  const [typing, setTyping] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (q) => {
    setLog((l) => [...l, { from: 'you', text: q }]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setLog((l) => [...l, { from: 'orbit', text: QA[q] }]);
      setTyping(false);
    }, 900);
  };

  return (
    <div className="live-chat">
      <p className="live-muted">Demo mode. Answers are predefined.</p>
      <div className="live-chat__log" aria-live="polite">
        {log.map((m, i) => (
          <p key={i} className={`bubble bubble--${m.from === 'you' ? 'out' : 'src'}`}>
            {m.text}
          </p>
        ))}
        {typing && (
          <p className="bubble bubble--src live-typing">
            <span />
            <span />
            <span />
          </p>
        )}
      </div>
      <div className="live-chat__suggest">
        {Object.keys(QA).map((q) => (
          <button key={q} className="live-chip" onClick={() => ask(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

function WallpaperPicker() {
  const current = useStore(liveStore, (s) => s.wallpaper);
  return (
    <div className="live-wallpicks" role="radiogroup" aria-label="Wallpaper">
      {Object.keys(WALLPAPERS).map((key) => (
        <button
          key={key}
          role="radio"
          aria-checked={current === key}
          aria-label={WALLPAPER_NAMES[key]}
          className="live-wallpick"
          style={{ background: WALLPAPERS[key] }}
          onClick={() => liveActions.setWallpaper(key)}
        />
      ))}
    </div>
  );
}

export function WallpaperApp() {
  return (
    <div className="live-list">
      <p className="live-muted">Choose a wallpaper for the virtual home screen.</p>
      <WallpaperPicker />
    </div>
  );
}

export function SettingsApp() {
  const wifi = useStore(liveStore, (s) => s.wifi);
  const bluetooth = useStore(liveStore, (s) => s.bluetooth);
  return (
    <div className="live-list">
      <p className="live-muted">Wallpaper</p>
      <WallpaperPicker />
      <div className="live-row">
        <span>Wi-Fi (simulated)</span>
        <button className="live-chip" aria-pressed={wifi} onClick={liveActions.toggleWifi}>
          {wifi ? 'On' : 'Off'}
        </button>
      </div>
      <div className="live-row">
        <span>Bluetooth (simulated)</span>
        <button className="live-chip" aria-pressed={bluetooth} onClick={liveActions.toggleBluetooth}>
          {bluetooth ? 'On' : 'Off'}
        </button>
      </div>
      <div className="live-row">
        <span>Battery</span>
        <span>{BATTERY}% (simulated)</span>
      </div>
      <p className="live-muted">Fictional ORBIT ONE settings. They change this virtual phone only.</p>
    </div>
  );
}

export function DisplayApp() {
  const brightness = useStore(liveStore, (s) => s.brightness);
  return (
    <div className="live-list">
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
      <div className="live-sample">
        <p>Aa</p>
        <p className="live-muted">Sample text at the current brightness.</p>
      </div>
    </div>
  );
}

export function BatteryApp() {
  return (
    <div className="live-list">
      <p className="live-big">{BATTERY}%</p>
      <div className="live-batt">
        <span style={{ width: `${BATTERY}%` }} />
      </div>
      <p className="live-muted">Simulated battery. Usage figures are fictional.</p>
    </div>
  );
}

export function ClockApp() {
  const now = useSecondClock();
  return (
    <div className="live-clock">
      <p className="live-big">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
      <p className="live-muted">{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>
    </div>
  );
}

export function CalendarApp() {
  return (
    <ul className="live-list">
      {EVENTS.map(([time, title]) => (
        <li key={time} className="live-row">
          <span>{time}</span>
          <span>{title}</span>
        </li>
      ))}
    </ul>
  );
}

export function NotesApp() {
  const [text, setText] = useState('');
  return (
    <textarea
      className="live-notes-area"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Write a note. It stays on this page only."
      aria-label="Note"
    />
  );
}

export function Placeholder({ name }) {
  return <p className="live-muted">{name} is a simulated screen in this demo.</p>;
}

export const APP_VIEWS = {
  camera: CameraApp,
  gallery: GalleryApp,
  music: MusicApp,
  intelligence: IntelligenceApp,
  settings: SettingsApp,
  display: DisplayApp,
  wallpaper: WallpaperApp,
  battery: BatteryApp,
  clock: ClockApp,
  notes: NotesApp,
  calendar: CalendarApp,
  files: Placeholder,
};

