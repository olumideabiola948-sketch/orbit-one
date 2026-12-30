import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import StatusPill from '../components/StatusPill';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { LENS_LAB, MODE_LAB, STABILISATION_TEXT, CAMERA_SETTINGS } from '../data/cameraLab';
import '../styles/lab.css';

const TABS = [
  ['lenses', 'Lenses'],
  ['modes', 'Modes'],
  ['zoom', 'Zoom'],
  ['stabilise', 'Stabilisation'],
  ['settings', 'Settings'],
];

export default function CameraLab({ open, onClose }) {
  const lens = useStore(productStore, (s) => s.lens);
  const [tab, setTab] = useState('lenses');
  const [mode, setMode] = useState('photo');
  const [zoom, setZoom] = useState(1);
  const [stabilised, setStabilised] = useState(true);
  const [grid, setGrid] = useState(false);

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

  if (!open) return null;

  const L = LENS_LAB[lens] ?? LENS_LAB[0];
  const M = MODE_LAB.find((m) => m.id === mode) ?? MODE_LAB[0];
  const framing = L.scale * (tab === 'zoom' ? zoom : 1);
  const sceneClass = ['lab-scene', `lab-scene--${mode}`, stabilised ? '' : 'is-shaking'].filter(Boolean).join(' ');

  return createPortal(
    <div className="lab" role="dialog" aria-modal="true" aria-label="ORBIT Camera Lab">
      <div className="lab__head">
        <p className="eyebrow">ORBIT Optics · Camera Lab</p>
        <button className="xray-chip" onClick={onClose} data-cursor>Close</button>
      </div>
      <p className="lab__note">
        Illustrative demonstration. The images are drawn, not photographs. The cameras are not yet selected or tested.
      </p>

      <div className="lab__body">
        <div className="lab__view" aria-label="Simulated viewfinder">
          <div className="lab-frame" style={{ transform: `scale(${framing})` }}>
            <div className={sceneClass}>
              <span className="lab-scene__sun" />
              <span className="lab-scene__hill" />
              <span className="lab-scene__subject" />
            </div>
          </div>
          {grid && <div className="lab__grid" aria-hidden="true" />}
          {mode === 'video' && <span className="lab__rec">REC · demo</span>}
          <span className="lab__badge">{L.name} · {M.name}</span>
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

          {tab === 'lenses' && (
            <div className="lab__section">
              <div className="lab__row">
                {LENS_LAB.map((l, i) => (
                  <button
                    key={l.name}
                    className="xray-chip"
                    aria-pressed={lens === i}
                    onClick={() => productStore.set({ lens: i })}
                    data-cursor
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <h3 className="lab__title">
                {L.name} <StatusPill status={L.status} />
              </h3>
              <p className="lab__text">{L.detail}</p>
              <p className="lab__text">{L.role}</p>
            </div>
          )}

          {tab === 'modes' && (
            <div className="lab__section">
              <div className="lab__row">
                {MODE_LAB.map((m) => (
                  <button
                    key={m.id}
                    className="xray-chip"
                    aria-pressed={mode === m.id}
                    onClick={() => setMode(m.id)}
                    data-cursor
                  >
                    {m.name}
                  </button>
                ))}
              </div>
              <h3 className="lab__title">
                {M.name} <StatusPill status={M.status} />
              </h3>
              <p className="lab__text">{M.description}</p>
            </div>
          )}

          {tab === 'zoom' && (
            <div className="lab__section">
              <label className="lab__slider">
                <span>Illustrative zoom <strong>{zoom.toFixed(1)}×</strong></span>
                <input
                  type="range"
                  min="1"
                  max="2.5"
                  step="0.1"
                  value={zoom}
                  aria-label="Illustrative zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                />
              </label>
              <p className="lab__text">
                This is not a specification. The optical zoom range of ORBIT ONE has not been set, and the Telephoto framing is also illustrative.
              </p>
            </div>
          )}

          {tab === 'stabilise' && (
            <div className="lab__section">
              <div className="lab__row">
                <button className="xray-chip" aria-pressed={stabilised} onClick={() => setStabilised((v) => !v)} data-cursor>
                  Stabilisation demo: {stabilised ? 'On' : 'Off'}
                </button>
              </div>
              {STABILISATION_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
            </div>
          )}

          {tab === 'settings' && (
            <div className="lab__section">
              <div className="lab__row">
                <button className="xray-chip" aria-pressed={grid} onClick={() => setGrid((v) => !v)} data-cursor>
                  Framing grid: {grid ? 'On' : 'Off'}
                </button>
              </div>
              <ul className="lab__list">
                {CAMERA_SETTINGS.map((s) => (
                  <li key={s.label} className="lab__item">
                    <span>{s.label}</span>
                    <span>{s.value} <StatusPill status={s.status} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}