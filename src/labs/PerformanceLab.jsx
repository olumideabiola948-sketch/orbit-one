import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import StatusPill from '../components/StatusPill';
import { PIPELINE, WORKLOADS, MEMORY_TEXT, THERMAL_TEXT, AI_TEXT } from '../data/performanceLab';
import '../styles/lab.css';
import '../styles/performanceLab.css';

const TABS = [
  ['pipeline', 'Architecture'],
  ['workload', 'Workload'],
  ['memory', 'Memory'],
  ['thermal', 'Thermal'],
  ['ai', 'AI'],
];

export default function PerformanceLab({ open, onClose }) {
  const [tab, setTab] = useState('pipeline');
  const [stage, setStage] = useState(0);
  const [workload, setWorkload] = useState('browse');
  const [heat, setHeat] = useState(0);

  const target = WORKLOADS.find((w) => w.id === workload) ?? WORKLOADS[0];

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

  useEffect(() => {
    if (!open || tab !== 'pipeline') return undefined;
    const id = setInterval(() => setStage((s) => (s + 1) % PIPELINE.length), 1200);
    return () => clearInterval(id);
  }, [open, tab]);

  useEffect(() => {
    if (!open || tab !== 'thermal') return undefined;
    const id = setInterval(() => {
      setHeat((h) => h + (target.heat - h) * 0.15);
    }, 200);
    return () => clearInterval(id);
  }, [open, tab, target.heat]);

  if (!open) return null;

  const active = PIPELINE[stage];

  return createPortal(
    <div className="lab" role="dialog" aria-modal="true" aria-label="ORBIT Performance Lab">
      <div className="lab__head">
        <p className="eyebrow">ORBIT Performance Lab</p>
        <button className="xray-chip" onClick={onClose} data-cursor>Close</button>
      </div>
      <p className="lab__note">
        Illustrative diagrams and demonstrations. No benchmark has been run, and nothing here measures ORBIT ONE.
      </p>

      <div className="lab__body">
        <div className="lab__view" aria-label="Performance diagram">
          {tab === 'pipeline' && (
            <div className="perf-pipe">
              {PIPELINE.map((p, i) => (
                <div key={p.id} className={`perf-pipe__node ${i === stage ? 'is-active' : ''}`}>{p.name}</div>
              ))}
            </div>
          )}
          {tab === 'workload' && (
            <div className="perf-bars">
              <div className="perf-bars__track"><span style={{ height: `${target.load}%` }} /></div>
              <p className="perf-bars__label">Illustrative load: {target.name}</p>
            </div>
          )}
          {tab === 'memory' && (
            <div className="perf-blocks" aria-hidden="true">
              <span /><span /><span /><span /><span /><span />
            </div>
          )}
          {tab === 'thermal' && (
            <div className="perf-bars">
              <div className="perf-bars__track perf-bars__track--heat"><span style={{ height: `${heat}%` }} /></div>
              <p className="perf-bars__label">Illustrative heat: {target.name}</p>
            </div>
          )}
          {tab === 'ai' && <div className="perf-orb" aria-hidden="true"><span /></div>}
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

          {tab === 'pipeline' && (
            <div className="lab__section">
              <h3 className="lab__title">{active.name}</h3>
              <p className="lab__text">{active.text}</p>
              <p className="lab__text">Processor platform: <StatusPill status="tbc" /></p>
            </div>
          )}

          {(tab === 'workload' || tab === 'thermal') && (
            <div className="lab__section">
              <div className="lab__row">
                {WORKLOADS.map((w) => (
                  <button
                    key={w.id}
                    className="xray-chip"
                    aria-pressed={workload === w.id}
                    onClick={() => setWorkload(w.id)}
                    data-cursor
                  >
                    {w.name}
                  </button>
                ))}
              </div>
              <p className="lab__text">{target.note}</p>
              <p className="lab__text">These bars are illustrations. They are not measurements, scores or temperatures.</p>
            </div>
          )}

          {tab === 'memory' && (
            <div className="lab__section">
              {MEMORY_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
            </div>
          )}

          {tab === 'thermal' && (
            <div className="lab__section">
              {THERMAL_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
              <p className="lab__text">Thermal design: <StatusPill status="target" /></p>
            </div>
          )}

          {tab === 'ai' && (
            <div className="lab__section">
              {AI_TEXT.map((t) => (
                <p key={t} className="lab__text">{t}</p>
              ))}
              <p className="lab__text">AI processing: <StatusPill status="tbc" /></p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}