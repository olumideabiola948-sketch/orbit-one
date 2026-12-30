import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import StatusPill from '../components/StatusPill';
import { BATTERY_TEXT, CHARGE_MODES, USAGE, MANAGEMENT_TEXT, SAFETY_TEXT } from '../data/batteryLab';
import '../styles/lab.css';
import '../styles/performanceLab.css';

const TABS = [
  ['charge', 'Level'],
  ['charging', 'Charging'],
  ['usage', 'Usage'],
  ['management', 'Management'],
  ['safety', 'Safety'],
];

export default function BatteryLab({ open, onClose }) {
  const [tab, setTab] = useState('charge');
  const [level, setLevel] = useState(80);
  const [shown, setShown] = useState(80);
  const [mode, setMode] = useState('wired');
  const [usage, setUsage] = useState('idle');

  const m = CHARGE_MODES.find((x) => x.id === mode) ?? CHARGE_MODES[0];
  const u = USAGE.find((x) => x.id === usage) ?? USAGE[0];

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

  // when the tab changes, the animated bar starts from the chosen level
  useEffect(() => {
    setShown(level);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  // charging fills the bar; usage drains it. Both are illustrations on this page only.
  useEffect(() => {
    if (!open) return undefined;
    const id = setInterval(() => {
      setShown((s) => {
        if (tab === 'charging') return Math.min(100, s + 1);
        if (tab === 'usage') return Math.max(5, s - u.drain * 0.3);
        return s;
      });
    }, 300);
    return () => clearInterval(id);
  }, [open, tab, u.drain]);

  if (!open) return null;

  const displayed = tab === 'charge' ? level : shown;

  return createPortal(
    <div className="lab" role="dialog" aria-modal="true" aria-label="ORBIT Battery Lab">
      <div className="lab__head">
        <p className="eyebrow">ORBIT Battery Lab</p>
        <button className="xray-chip" onClick={onClose} data-cursor>Close</button>
      </div>
      <p className="lab__note">
        Illustrative demonstrations. Nothing here measures the battery of ORBIT ONE, and no capacity or endurance is claimed.
      </p>

      <div className="lab__body">
        <div className="lab__view" aria-label="Battery illustration">
          <div className="perf-bars">
            <div className="perf-bars__track"><span style={{ height: `${displayed}%` }} /></div>
            <p className="perf-bars__label">Illustrative level: {Math.round(displayed)}%</p>
          </div>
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

          {tab === 'charge' && (
            <div className="lab__section">
              <label className="lab__slider">
                <span>Illustrative level <strong>{level}%</strong></span>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="1"
                  value={level}
                  aria-label="Illustrative battery level"
                  onChange={(e) => setLevel(Number(e.target.value))}
                />
              </label>
              <p className="lab__text">{BATTERY_TEXT[0]}</p>
              <p className="lab__text">Battery capacity: <StatusPill status="tbc" /></p>
            </div>
          )}

          {tab === 'charging' && (
            <div className="lab__section">
              <div className="lab__row">
                {CHARGE_MODES.map((c) => (
                  <button
                    key={c.id}
                    className="xray-chip"
                    aria-pressed={mode === c.id}
                    onClick={() => setMode(c.id)}
                    data-cursor
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <p className="lab__text">{m.note} <StatusPill status={m.status} /></p>
              <p className="lab__text">The bar fills on this page only. It is not a charging measurement.</p>
            </div>
          )}

          {tab === 'usage' && (
            <div className="lab__section">
              <div className="lab__row">
                {USAGE.map((x) => (
                  <button
                    key={x.id}
                    className="xray-chip"
                    aria-pressed={usage === x.id}
                    onClick={() => setUsage(x.id)}
                    data-cursor
                  >
                    {x.name}
                  </button>
                ))}
              </div>
              <p className="lab__text">{u.note}</p>
              <p className="lab__text">Relative drain for illustration. It is not hours of use.</p>
              <p className="lab__text">Endurance: <StatusPill status="dev" /></p>
            </div>
          )}

          {tab === 'management' && (
            <div className="lab__section">
              {MANAGEMENT_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
              <p className="lab__text">Charge management: <StatusPill status="dev" /></p>
            </div>
          )}

          {tab === 'safety' && (
            <div className="lab__section">
              {SAFETY_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
              <p className="lab__text">Cell certification: <StatusPill status="dev" /></p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}