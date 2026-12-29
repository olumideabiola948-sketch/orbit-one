import { useEffect, useRef, useState } from 'react';
import '../styles/motion.css';

const LIMIT = 35; // degrees; the desktop clamps to the same range
const SEND_MS = 67; // about 15 messages per second

const clamp = (v) => Math.max(-LIMIT, Math.min(LIMIT, v));
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const round1 = (v) => Math.round(v * 10) / 10;

// latest sensor values sit outside React, so the listener never re-renders the page
const sensor = { beta: null, gamma: null };
function onOrientation(e) {
  if (e.beta == null || e.gamma == null) return;
  sensor.beta = e.beta;
  sensor.gamma = e.gamma;
}

export default function RemoteMotion({ getSocket }) {
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sensitivity, setSensitivity] = useState(1);
  const [reading, setReading] = useState({ roll: 0, pitch: 0 });
  const [note, setNote] = useState('');
  const base = useRef({ beta: 0, gamma: 0 });
  const live = useRef({ paused: false, sensitivity: 1 });
  const socketGetter = useRef(getSocket);
  const firstReading = useRef(true);
  const timers = useRef({ loop: null, check: null });

  socketGetter.current = getSocket;

  useEffect(() => {
    live.current = { paused, sensitivity };
  }, [paused, sensitivity]);

  // stop listening when this card goes away
  useEffect(
    () => () => {
      window.removeEventListener('deviceorientation', onOrientation);
      clearInterval(timers.current.loop);
      clearTimeout(timers.current.check);
    },
    []
  );

  // one loop: offset from the calibrated centre, send it, refresh the meter
  useEffect(() => {
    if (!enabled) return undefined;
    let n = 0;
    timers.current.loop = setInterval(() => {
      if (sensor.beta == null) return;
      if (firstReading.current) {
        base.current = { beta: sensor.beta, gamma: sensor.gamma };
        firstReading.current = false;
      }
      const roll = clamp(wrap(sensor.gamma - base.current.gamma) * live.current.sensitivity);
      const pitch = clamp(wrap(sensor.beta - base.current.beta) * live.current.sensitivity);
      if (!live.current.paused) {
        const s = socketGetter.current?.();
        if (s?.connected) {
          s.emit('command', { type: 'tilt', value: { roll: round1(roll), pitch: round1(pitch) } });
        }
      }
      n += 1;
      if (n % 3 === 0) setReading({ roll, pitch });
    }, SEND_MS);
    return () => clearInterval(timers.current.loop);
  }, [enabled]);

  const calibrate = () => {
    if (sensor.beta == null) {
      setNote('No motion reading yet. Move the phone slightly, then try again.');
      return;
    }
    base.current = { beta: sensor.beta, gamma: sensor.gamma };
    navigator.vibrate?.(12);
    setNote('Centred on how you are holding the phone now.');
  };

  const recenter = () => {
    calibrate();
    socketGetter.current?.()?.emit('command', { type: 'recenter' });
  };

  const enable = async () => {
    if (!window.isSecureContext) {
      setNote('Motion needs the secure site. Open the Vercel link, not a local network address.');
      return;
    }
    if (!('DeviceOrientationEvent' in window)) {
      setNote('This browser has no motion sensors. Try Chrome on Android or Safari on iPhone.');
      return;
    }
    try {
      // iPhone asks for permission; this must run straight from the tap
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const result = await DeviceOrientationEvent.requestPermission();
        if (result !== 'granted') {
          setNote('Motion access was refused. On iPhone: Settings > Safari > Motion & Orientation Access.');
          return;
        }
      }
    } catch {
      setNote('This browser would not give motion access.');
      return;
    }

    sensor.beta = null;
    sensor.gamma = null;
    firstReading.current = true;
    window.addEventListener('deviceorientation', onOrientation);
    setEnabled(true);
    setNote('Hold the phone how you want the default view, then press Calibrate.');
    timers.current.check = setTimeout(() => {
      if (sensor.beta == null) {
        setNote('No motion data arrived. This device may have no sensors, or the browser blocked them.');
      }
    }, 2500);
  };

  const disable = () => {
    window.removeEventListener('deviceorientation', onOrientation);
    clearTimeout(timers.current.check);
    setEnabled(false);
    setPaused(false);
    setReading({ roll: 0, pitch: 0 });
    socketGetter.current?.()?.emit('command', { type: 'recenter' });
    setNote('Motion is off. The 3D phone has returned to centre.');
  };

  const x = (reading.roll / LIMIT) * 45;
  const y = (reading.pitch / LIMIT) * 45;

  return (
    <section className="rc-card">
      <p className="rc-label">Motion link</p>
      {!enabled ? (
        <button className="rc-motion__enable" onClick={enable}>Enable motion</button>
      ) : (
        <>
          <div className="rc-meter" aria-label="Live tilt">
            <span className="rc-meter__dot" style={{ left: `${50 + x}%`, top: `${50 - y}%` }} />
          </div>
          <p className="rc-muted">
            Left and right {reading.roll.toFixed(0)}° · forward and back {reading.pitch.toFixed(0)}°
            {paused ? ' · paused' : ''}
          </p>
          <div className="rc-row">
            <button onClick={calibrate}>Calibrate</button>
            <button onClick={recenter}>Recenter</button>
            <button onClick={() => setPaused((p) => !p)}>{paused ? 'Resume' : 'Pause'}</button>
          </div>
          <label className="rc-slider">
            <span>Sensitivity <strong>{sensitivity.toFixed(1)}×</strong></span>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sensitivity}
              aria-label="Motion sensitivity"
              onChange={(e) => setSensitivity(Number(e.target.value))}
            />
          </label>
          <button onClick={disable}>Turn motion off</button>
        </>
      )}
      {!enabled && <p className="rc-muted">Tilt this phone to turn the 3D phone on the laptop. Works on the secure site only.</p>}
      {note && <p className="rc-muted" role="status">{note}</p>}
    </section>
  );
}
