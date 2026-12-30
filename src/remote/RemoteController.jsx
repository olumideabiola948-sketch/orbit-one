import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { pair, remoteBase, revokeController } from './api';
import RemoteMotion from './RemoteMotion';
import '../styles/controller.css';

const STORE_KEY = 'orbit-remote-controller';
const SECTIONS = [
  ['intro', 'Intro'],
  ['design', 'Design'],
  ['display', 'Display'],
  ['camera', 'Camera'],
  ['performance', 'Performance'],
  ['showcase', 'Showcase'],
  ['xray', 'X-Ray'],
  ['assembly', 'Assembly'],
  ['live', 'Live'],
  ['intelligence', 'Intelligence'],
  ['studio', 'Studio'],
  ['final', 'Final'],
];
const XRAY_INDEX = 6;
const ASSEMBLY_INDEX = 7;
const VIEWS = [
  ['auto', 'Auto'],
  ['front', 'Front'],
  ['rear', 'Rear'],
  ['side', 'Side'],
  ['internal', 'Internal'],
  ['threeQuarter', '3/4'],
];
const COLOURWAYS = [
  ['titanium', 'Titanium'],
  ['midnight', 'Midnight'],
  ['obsidian', 'Obsidian'],
];
const CAMERA_LENSES = [
  [0, 'Main'],
  [1, 'Telephoto'],
  [2, 'Ultra-wide'],
];
const APPS = [
  ['camera', 'Camera'],
  ['gallery', 'Gallery'],
  ['music', 'Music'],
  ['intelligence', 'Intelligence'],
  ['studio', 'Studio'],
  ['settings', 'Settings'],
  ['battery', 'Battery'],
  ['clock', 'Clock'],
  ['notes', 'Notes'],
];
const WALLPAPERS = [
  ['aurora', 'Aurora'],
  ['midnight', 'Midnight'],
  ['ember', 'Violet'],
];

const clamp200 = (v) => Math.max(-200, Math.min(200, v));

function readStored() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY));
  } catch {
    return null;
  }
}

function Header({ link, online }) {
  let text = 'Not paired';
  if (link === 'live') text = online ? 'Connected to desktop' : 'Linked, desktop offline';
  else if (link === 'reconnecting') text = 'Reconnecting…';
  else if (link === 'connecting') text = 'Connecting…';
  return (
    <header className="rc-head">
      <span className="rc-brand">ORBIT REMOTE</span>
      <span className="rc-status">{text}</span>
    </header>
  );
}

export default function RemoteController() {
  const [creds, setCreds] = useState(readStored);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [link, setLink] = useState('idle');
  const [online, setOnline] = useState(false);
  const [device, setDevice] = useState(null);
  const socketRef = useRef(null);
  const lastSent = useRef({});
  const pad = useRef({ on: false, x: 0, y: 0, dx: 0, dy: 0 });

  const forget = () => {
    sessionStorage.removeItem(STORE_KEY);
    setCreds(null);
    setDevice(null);
    setOnline(false);
    setLink('idle');
  };

  const claim = async (input) => {
    setBusy(true);
    setError('');
    try {
      const r = await pair(input);
      const next = { sessionId: r.sessionId, controllerKey: r.controllerKey };
      sessionStorage.setItem(STORE_KEY, JSON.stringify(next));
      setCreds(next);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  // the QR link carries a one-time token; claim it, then strip it from the address bar
  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get('t');
    if (!token) return;
    url.searchParams.delete('t');
    window.history.replaceState({}, '', url.pathname);
    if (!readStored()) claim({ token });
  }, []);

  useEffect(() => {
    if (!creds) return undefined;
    setLink('connecting');
    const socket = io(remoteBase() || undefined, {
      auth: { role: 'controller', sessionId: creds.sessionId, key: creds.controllerKey },
      reconnectionDelayMax: 5000,
    });
    socketRef.current = socket;

    socket.on('connect', () => setLink('live'));
    socket.on('disconnect', (reason) => {
      if (reason === 'io server disconnect') forget();
      else setLink('reconnecting');
    });
    socket.on('connect_error', (e) => {
      if (e.message === 'unauthorised' || e.message === 'unknown session') forget();
      else setLink('reconnecting');
    });
    socket.on('state', (s) => {
      setOnline(true);
      setDevice(s);
    });
    socket.on('desktop:offline', () => setOnline(false));

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [creds]);

  const send = (type, value) => {
    const s = socketRef.current;
    if (!s || !s.connected) {
      setError('Not connected. Check your Wi-Fi and try again.');
      return;
    }
    const msg = value === undefined ? { type } : { type, value };
    s.emit('command', msg, (ack) => {
      if (ack?.ok) setError('');
      else setError(ack?.error === 'slow down' ? 'Slow down a little.' : `Refused: ${ack?.error ?? 'unknown'}`);
    });
  };

  // at most one send per 120 ms per control; the final value is always sent on release
  const throttled = (type, value) => {
    const now = Date.now();
    if (now - (lastSent.current[type] ?? 0) < 120) return;
    lastSent.current[type] = now;
    send(type, value);
  };

  const slide = (type, field, v) => {
    setDevice((d) => ({ ...(d ?? {}), [field]: v }));
    throttled(type, v);
  };

  // the 3D phone turns from finger movement; deltas are batched and sent about 11 times a second
  const flushPad = () => {
    const p = pad.current;
    const dx = clamp200(p.dx);
    const dy = clamp200(p.dy);
    p.dx = 0;
    p.dy = 0;
    if (dx || dy) send('spin', { dx, dy });
  };

  useEffect(() => {
    const id = setInterval(flushPad, 90);
    return () => clearInterval(id);
  }, []);

  const padDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    Object.assign(pad.current, { on: true, x: e.clientX, y: e.clientY });
  };
  const padMove = (e) => {
    const p = pad.current;
    if (!p.on) return;
    p.dx += e.clientX - p.x;
    p.dy += e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
  };
  const padUp = () => {
    pad.current.on = false;
    flushPad();
  };

  // jump to a section only when the desktop is somewhere else
  const ensure = (index, id) => {
    if (device?.section !== index) send('scrollTo', id);
  };
  const sendIn = (index, id, type, value) => {
    ensure(index, id);
    send(type, value);
  };

  const disconnect = async () => {
    if (creds) await revokeController(creds.sessionId, creds.controllerKey).catch(() => {});
    socketRef.current?.disconnect();
    forget();
  };

  if (!creds) {
    const submit = (e) => {
      e.preventDefault();
      if (/^\d{6}$/.test(code)) claim({ code });
      else setError('Enter the six digits shown on the desktop.');
    };
    return (
      <main className="rc">
        <Header link="idle" online={false} />
        <section className="rc-card">
          <h1 className="rc-title">Pair with ORBIT ONE</h1>
          <p className="rc-text">Scan the QR code on the desktop, or type the six digits shown there.</p>
          <form className="rc-pair" onSubmit={submit}>
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="000000"
              aria-label="Six-digit pairing code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <button type="submit" disabled={busy}>{busy ? 'Pairing…' : 'Pair'}</button>
          </form>
          {error && <p className="rc-error" role="alert">{error}</p>}
        </section>
      </main>
    );
  }

  const brightness = device?.brightness ?? 85;
  const volume = device?.volume ?? 50;
  const sectionName = SECTIONS[device?.section]?.[1] ?? '—';

  return (
    <main className="rc">
      <Header link={link} online={online} />
      {link === 'live' && !online && (
        <p className="rc-note">Keep ORBIT open on the desktop. Commands wait until it is connected.</p>
      )}
      {error && <p className="rc-error" role="alert">{error}</p>}

      <section className="rc-card">
        <p className="rc-label">On the desktop</p>
        <p className="rc-now">{sectionName}</p>
        <p className="rc-muted">
          Virtual phone: {device ? `${device.screen} · ${device.app ?? 'home'}` : 'waiting for state'}
        </p>
      </section>

      <section className="rc-card">
        <p className="rc-label">Scroll</p>
        <div className="rc-row">
          <button onClick={() => send('nudge', -1)}>Up</button>
          <button onClick={() => send('nudge', 1)}>Down</button>
        </div>
        <p className="rc-label">Sections</p>
        <div className="rc-apps">
          {SECTIONS.map(([id, name]) => (
            <button key={id} onClick={() => send('scrollTo', id)}>{name}</button>
          ))}
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">3D phone</p>
        <div
          className="rc-pad"
          onPointerDown={padDown}
          onPointerMove={padMove}
          onPointerUp={padUp}
          onPointerCancel={padUp}
        >
          Drag here to turn the phone
        </div>
        <p className="rc-label">Colour</p>
        <div className="rc-row">
          {COLOURWAYS.map(([id, name]) => (
            <button key={id} onClick={() => send('colorway', id)}>{name}</button>
          ))}
        </div>
        <p className="rc-label">Camera lens</p>
        <div className="rc-row">
          {CAMERA_LENSES.map(([id, name]) => (
            <button key={id} onClick={() => send('lens', id)}>{name}</button>
          ))}
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">ORBIT X-Ray</p>
        <label className="rc-slider">
          <span>Explosion</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            defaultValue={0}
            aria-label="Explosion"
            onPointerDown={() => ensure(XRAY_INDEX, 'xray')}
            onChange={(e) => throttled('explode', Number(e.target.value))}
            onPointerUp={(e) => send('explode', Number(e.currentTarget.value))}
          />
        </label>
        <div className="rc-apps">
          {VIEWS.map(([id, name]) => (
            <button key={id} onClick={() => sendIn(XRAY_INDEX, 'xray', 'xrayView', id)}>{name}</button>
          ))}
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">ORBIT Assembly</p>
        <div className="rc-row">
          <button onClick={() => sendIn(ASSEMBLY_INDEX, 'assembly', 'assembly', 'prev')}>Previous</button>
          <button onClick={() => sendIn(ASSEMBLY_INDEX, 'assembly', 'assembly', 'next')}>Next</button>
          <button onClick={() => sendIn(ASSEMBLY_INDEX, 'assembly', 'assembly', 'restart')}>Restart</button>
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">Virtual phone (ORBIT LIVE)</p>
        <div className="rc-row">
          <button onClick={() => send('unlock')}>Unlock</button>
          <button onClick={() => send('lock')}>Lock</button>
          <button onClick={() => send('home')}>Home</button>
        </div>
        <div className="rc-row">
          <button onClick={() => send('setPage', 0)}>Page 1</button>
          <button onClick={() => send('setPage', 1)}>Page 2</button>
        </div>
        <div className="rc-apps">
          {APPS.map(([id, name]) => (
            <button key={id} onClick={() => send('open', id)}>{name}</button>
          ))}
        </div>
        <div className="rc-row">
          {WALLPAPERS.map(([id, name]) => (
            <button key={id} onClick={() => send('setWallpaper', id)}>{name}</button>
          ))}
        </div>
        <label className="rc-slider">
          <span>Brightness <strong>{brightness}%</strong></span>
          <input
            type="range"
            min="20"
            max="100"
            step="1"
            value={brightness}
            aria-label="Brightness"
            onChange={(e) => slide('setBrightness', 'brightness', Number(e.target.value))}
            onPointerUp={(e) => send('setBrightness', Number(e.currentTarget.value))}
          />
        </label>
        <label className="rc-slider">
          <span>Volume <strong>{volume}%</strong></span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={volume}
            aria-label="Volume"
            onChange={(e) => slide('setVolume', 'volume', Number(e.target.value))}
            onPointerUp={(e) => send('setVolume', Number(e.currentTarget.value))}
          />
        </label>
        <div className="rc-row">
          <button onClick={() => send('toggleWifi')}>Wi-Fi: {device ? (device.wifi ? 'On' : 'Off') : '—'}</button>
          <button onClick={() => send('toggleBluetooth')}>BT: {device ? (device.bluetooth ? 'On' : 'Off') : '—'}</button>
        </div>
        <button className="rc-shutter" onClick={() => send('takePhoto')}>Take photo</button>
      </section>

      <section className="rc-card">
        <button onClick={() => send('reset')}>Reset the site to default</button>
      </section>

      <RemoteMotion getSocket={() => socketRef.current} />
      <button className="rc-disconnect" onClick={disconnect}>Disconnect this phone</button>
    </main>
  );
}



