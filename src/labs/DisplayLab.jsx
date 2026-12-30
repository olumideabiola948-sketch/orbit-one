import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import StatusPill from '../components/StatusPill';
import { COLOUR_MODES, REFRESH_RATES, NOTES, PROTECTION_TEXT } from '../data/displayLab';
import '../styles/lab.css';
import '../styles/displayLab.css';

const TABS = [
  ['brightness', 'Brightness'],
  ['colour', 'Colour'],
  ['refresh', 'Refresh rate'],
  ['hdr', 'HDR'],
  ['protection', 'Protection'],
];

export default function DisplayLab({ open, onClose }) {
  const [tab, setTab] = useState('brightness');
  const [level, setLevel] = useState(85);
  const [colour, setColour] = useState('natural');
  const [rate, setRate] = useState(60);
  const [hdr, setHdr] = useState(false);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // the dot advances in steps at the chosen update rate, so a higher rate looks smoother
  useEffect(() => {
    if (!open || tab !== 'refresh') return undefined;
    const id = setInterval(() => setPos((p) => (p + 0.03) % 1), 1000 / rate);
    return () => clearInterval(id);
  }, [open, tab, rate]);

  if (!open) return null;

  const C = COLOUR_MODES.find((c) => c.id === colour) ?? COLOUR_MODES[0];
  const dim = ((100 - level) / 100) * 0.8;

  return createPortal(
    <div className="lab" role="dialog" aria-modal="true" aria-label="ORBIT Display Lab">
      <div className="lab__head">
        <p className="eyebrow">ORBIT Display Lab</p>
        <button className="xray-chip" onClick={onClose} data-cursor>Close</button>
      </div>
      <p className="lab__note">
        Illustrative demonstrations in this browser. They do not measure ORBIT ONE.
      </p>

      <div className="lab__body">
        <div className="lab__view" aria-label="Display preview">
          <div className="lab-scene__wrap" style={{ filter: tab === 'colour' ? C.filter : 'none' }}>
            <div className="lab-scene">
              <span
                className="lab-scene__sun"
                style={tab === 'hdr' && hdr ? { filter: 'brightness(1.35)', boxShadow: '0 0 60px rgba(255, 240, 200, 0.9)' } : undefined}
              />
              <span className="lab-scene__hill" />
              <span className="lab-scene__subject" />
            </div>
          </div>
          <div className="lab__dim" style={{ opacity: tab === 'brightness' ? dim : 0 }} />
          <span className="lab__badge">
            {tab === 'brightness' && `Brightness ${level}% preview`}
            {tab === 'colour' && `${C.name} preview`}
            {tab === 'refresh' && `${rate} updates per second`}
            {tab === 'hdr' && (hdr ? 'HDR preview' : 'SDR preview')}
            {tab === 'protection' && 'Protection'}
          </span>
        </div>

        <div className="lab__panel">
          <div className="lab__tabs" role="tablist">
            {TABS.map(([id, name]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                className={`lab__tab ${tab === id ? 'is-active' : ''}`}
                onClick={() => setTab(id)}
                data-cursor
              >
                {name}
              </button>
            ))}
          </div>

          {tab === 'brightness' && (
            <div className="lab__section">
              <label className="lab__slider">
                <span>Preview brightness <strong>{level}%</strong></span>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="1"
                  value={level}
                  aria-label="Preview brightness"
                  onChange={(e) => setLevel(Number(e.target.value))}
                />
              </label>
              <p className="lab__text">{NOTES.brightness}</p>
            </div>
          )}

          {tab === 'colour' && (
            <div className="lab__section">
              <div className="lab__row">
                {COLOUR_MODES.map((c) => (
                  <button
                    key={c.id}
                    className="xray-chip"
                    aria-pressed={colour === c.id}
                    onClick={() => setColour(c.id)}
                    data-cursor
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <p className="lab__text">{C.note}</p>
              <p className="lab__text">{NOTES.colour}</p>
            </div>
          )}

          {tab === 'refresh' && (
            <div className="lab__section">
              <div className="lab__row">
                {REFRESH_RATES.map((r) => (
                  <button
                    key={r}
                    className="xray-chip"
                    aria-pressed={rate === r}
                    onClick={() => setRate(r)}
                    data-cursor
                  >
                    {r} updates per second
                  </button>
                ))}
              </div>
              <div className="lab__track" aria-hidden="true">
                <span className="lab__dot" style={{ left: `${pos * 100}%` }} />
              </div>
              <p className="lab__text">{NOTES.refresh}</p>
            </div>
          )}

          {tab === 'hdr' && (
            <div className="lab__section">
              <div className="lab__row">
                <button className="xray-chip" aria-pressed={hdr} onClick={() => setHdr((v) => !v)} data-cursor>
                  HDR preview: {hdr ? 'On' : 'Off'}
                </button>
              </div>
              <p className="lab__text">{NOTES.hdr}</p>
              <p className="lab__text">HDR format: <StatusPill status="tbc" /></p>
            </div>
          )}

          {tab === 'protection' && (
            <div className="lab__section">
              {PROTECTION_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
              <p className="lab__text">Protection status: <StatusPill status="dev" /></p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}