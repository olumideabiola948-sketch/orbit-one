import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { pair, remoteBase, revokeController } from './api';
import '../styles/controller.css';

const STORE_KEY = 'orbit-remote-controller';
const APPS = [
  ['camera', 'Camera'],
  ['gallery', 'Gallery'],
  ['music', 'Music'],
  ['intelligence', 'Intelligence'],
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
      // the desktop regenerated its code, so this phone's pairing is gone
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

  // sliders: update the readout at once, send at most every 120 ms, and always send the final value
  const slide = (type, field, v) => {
    setDevice((d) => ({ ...(d ?? {}), [field]: v }));
    const now = Date.now();
    if (now - (lastSent.current[type] ?? 0) < 120) return;
    lastSent.current[type] = now;
    send(type, v);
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

  return (
    <main className="rc">
      <Header link={link} online={online} />
      {link === 'live' && !online && (
        <p className="rc-note">Keep the ORBIT LIVE section open on the desktop. Commands wait until it is connected.</p>
      )}
      {error && <p className="rc-error" role="alert">{error}</p>}

      <section className="rc-card">
        <p className="rc-label">Virtual phone</p>
        <p className="rc-now">{device ? `${device.screen} · ${device.app ?? 'home'}` : 'Waiting for state'}</p>
        <div className="rc-row">
          <button onClick={() => send('unlock')}>Unlock</button>
          <button onClick={() => send('lock')}>Lock</button>
          <button onClick={() => send('home')}>Home</button>
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">Home pages</p>
        <div className="rc-row">
          <button onClick={() => send('setPage', 0)}>Page 1</button>
          <button onClick={() => send('setPage', 1)}>Page 2</button>
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">Apps</p>
        <div className="rc-apps">
          {APPS.map(([id, name]) => (
            <button key={id} onClick={() => send('open', id)}>{name}</button>
          ))}
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">Wallpaper</p>
        <div className="rc-row">
          {WALLPAPERS.map(([id, name]) => (
            <button key={id} onClick={() => send('setWallpaper', id)}>{name}</button>
          ))}
        </div>
      </section>

      <section className="rc-card">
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
      </section>

      <section className="rc-card">
        <p className="rc-label">Connections (simulated)</p>
        <div className="rc-row">
          <button onClick={() => send('toggleWifi')}>Wi-Fi: {device ? (device.wifi ? 'On' : 'Off') : '—'}</button>
          <button onClick={() => send('toggleBluetooth')}>Bluetooth: {device ? (device.bluetooth ? 'On' : 'Off') : '—'}</button>
        </div>
      </section>

      <section className="rc-card">
        <p className="rc-label">Camera demo</p>
        <button className="rc-shutter" onClick={() => send('takePhoto')}>Take photo</button>
      </section>

      <button className="rc-disconnect" onClick={disconnect}>Disconnect this phone</button>
    </main>
  );
}

