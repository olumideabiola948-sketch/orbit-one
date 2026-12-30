import Headline from '../components/Headline';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';
import { PARTS } from '../data/phoneParts';
import InternalsExplorer from '../components/InternalsExplorer';
import '../styles/xray.css';

const VIEW_CHIPS = [
  ['front', 'Front'],
  ['rear', 'Rear'],
  ['side', 'Side'],
  ['internal', 'Internal'],
  ['threeQuarter', 'Three-quarter'],
];

export default function XRay() {
  const explosion = useStore(productStore, (s) => s.explosion);
  const selected = useStore(productStore, (s) => s.selected);
  const hidden = useStore(productStore, (s) => s.hidden);
  const xray = useStore(productStore, (s) => s.xray);
  const view = useStore(productStore, (s) => s.view);
  const autoRotate = useStore(productStore, (s) => s.autoRotate);

  const part = PARTS.find((p) => p.id === selected);
  const pct = Math.round(explosion * 100);

  const select = (id) => {
    playTone(600);
    productStore.set({ selected: id === selected ? null : id });
  };

  const toggleHide = (id) => {
    const next = hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id];
    productStore.set({ hidden: next });
  };

  const isolate = () => {
    if (!selected) return;
    playTone(520);
    productStore.set({ hidden: PARTS.filter((p) => p.id !== selected).map((p) => p.id) });
  };

  const showAll = () => productStore.set({ hidden: [] });

  const reset = () => {
    playTone(480);
    productStore.set({ explosion: 0, selected: null, hidden: [], xray: false, view: null, autoRotate: false });
  };

  return (
    <section id="xray" className="panel panel--left xray">
      <div className="stack">
        <p className="eyebrow" data-reveal>ORBIT X-RAY</p>
        <Headline as="h2" text="INSIDE THE ARCHITECTURE." />
        <p className="body-lg" data-reveal>
          Precision is not just what you see. It&apos;s everything you don&apos;t.
        </p>

        <div className="xray-group" data-reveal>
          <label className="xray-slider">
            <span>Explosion <strong>{pct}%</strong></span>
            <input
              type="range"
              min="0"
              max="100"
              value={pct}
              aria-label="Explosion distance"
              onChange={(e) => productStore.set({ explosion: Number(e.target.value) / 100 })}
            />
          </label>
        </div>

        <div className="xray-group" data-reveal>
          <p className="xray-label">Camera preset</p>
          <div className="xray-row">
            <button className="xray-chip" aria-pressed={!view} onClick={() => productStore.set({ view: null })} data-cursor>
              Auto
            </button>
            {VIEW_CHIPS.map(([key, label]) => (
              <button
                key={key}
                className="xray-chip"
                aria-pressed={view === key}
                onClick={() => productStore.set({ view: key })}
                data-cursor
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="xray-group" data-reveal>
          <p className="xray-label">Display</p>
          <div className="xray-row">
            <button
              className="xray-chip"
              aria-pressed={xray}
              onClick={() => productStore.set({ xray: !xray })}
              data-cursor
            >
              X-ray transparency
            </button>
            <button
              className="xray-chip"
              aria-pressed={autoRotate}
              onClick={() => productStore.set({ autoRotate: !autoRotate })}
              data-cursor
            >
              Auto-rotate
            </button>
            <button className="xray-chip" disabled={!selected} onClick={isolate} data-cursor>
              Isolate selected
            </button>
            <button className="xray-chip" onClick={showAll} data-cursor>
              Show all
            </button>
            <button className="xray-chip" onClick={reset} data-cursor>
              Reset
            </button>
          </div>
        </div>

        <ul className="xray-list" data-reveal aria-label="Components">
          {PARTS.map((p) => {
            const isHidden = hidden.includes(p.id);
            const isSel = selected === p.id;
            return (
              <li key={p.id} className={`xray-part ${isSel ? 'is-selected' : ''} ${isHidden ? 'is-hidden' : ''}`}>
                <span className="xray-part__num">{p.num}</span>
                <button className="xray-part__name" onClick={() => select(p.id)} aria-pressed={isSel} data-cursor>
                  {p.name}
                </button>
                <button
                  className="xray-part__eye"
                  onClick={() => toggleHide(p.id)}
                  aria-label={isHidden ? `Show ${p.name}` : `Hide ${p.name}`}
                  data-cursor
                >
                  {isHidden ? 'off' : 'on'}
                </button>
              </li>
            );
          })}
        </ul>

        <InternalsExplorer />
        <div className="xray-info" aria-live="polite">
          {part ? (
            <>
              <h3>{part.name}</h3>
              <p>{part.description}</p>
              <dl>
                <div>
                  <dt>Number</dt>
                  <dd>{part.num}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{part.category}</dd>
                </div>
                <div>
                  <dt>Assembly layer</dt>
                  <dd>{part.layer}</dd>
                </div>
                <div>
                  <dt>Material</dt>
                  <dd>{part.material}</dd>
                </div>
                <div>
                  <dt>Function</dt>
                  <dd>{part.function}</dd>
                </div>
                <div>
                  <dt>Target</dt>
                  <dd>{part.spec}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p>Select a component to read its specification.</p>
          )}
        </div>

        <p className="xray-note">Targets only. Specifications are under development and subject to engineering validation.</p>
      </div>
    </section>
  );
}



