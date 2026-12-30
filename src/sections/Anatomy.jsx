import Headline from '../components/Headline';
import StatusPill from '../components/StatusPill';
import { useStore } from '../hooks/useStore';
import { productStore, dragState } from '../hooks/store';
import { playTone } from '../hooks/sound';

const FINISHES = [
  { id: 'titanium', name: 'Titanium', swatch: '#c9ccd3' },
  { id: 'midnight', name: 'Midnight', swatch: '#3a4a6b' },
  { id: 'obsidian', name: 'Obsidian', swatch: '#1b1d22' },
  { id: 'arctic', name: 'Arctic Blue', swatch: '#8fc4e8' },
  { id: 'graphite', name: 'Graphite', swatch: '#4a4e57' },
];

// the six faces the 3D phone snaps to; drag anywhere to turn it freely
const FACES = [
  ['front', 'Front'],
  ['rear', 'Rear'],
  ['left', 'Left side'],
  ['right', 'Right side'],
  ['top', 'Top'],
  ['bottom', 'Bottom'],
];

const HOTSPOTS = [
  {
    title: 'Titanium frame',
    status: 'proposed',
    body: 'A titanium band with antenna sections separated by non-metal inserts. The segment layout is under engineering review.',
  },
  {
    title: 'Glass front and back',
    status: 'proposed',
    body: 'Glass on both faces. The strengthening process and its durability have not been tested.',
  },
  {
    title: 'Side keys',
    status: 'target',
    body: 'Power key on the right; volume and action keys on the left. Key travel and material are to be confirmed.',
  },
  {
    title: 'Rear camera module',
    status: 'target',
    body: 'Three rear cameras in one raised module, telephoto included. Module size and specifications are under development.',
  },
  {
    title: 'Charging and audio',
    status: 'target',
    body: 'USB-C on the bottom edge, with the main speaker beside it. Microphone placement is under review.',
  },
];

export default function Anatomy() {
  const colorway = useStore(productStore, (s) => s.colorway);
  const designView = useStore(productStore, (s) => s.designView);

  const face = (key) => {
    playTone(600);
    productStore.set({ designView: key });
  };

  const reset = () => {
    playTone(480);
    dragState.rx = 0;
    dragState.ry = 0;
    productStore.set({ designView: null });
  };

  return (
    <section id="design" className="panel panel--left">
      <div className="stack">
        <p className="eyebrow" data-reveal>02 · Design</p>
        <Headline as="h2" text="DESIGN AND MATERIALS." />
        <p className="body-lg" data-reveal>
          A proposed titanium and glass design. Drag the phone to turn it freely, or choose a face below. Materials, finishes and dimensions are design targets, not measured.
        </p>

        <div className="finishes" role="radiogroup" aria-label="Frame finish" data-reveal>
          {FINISHES.map((f, i) => (
            <button
              key={f.id}
              role="radio"
              aria-checked={colorway === f.id}
              className={`finish ${colorway === f.id ? 'is-active' : ''}`}
              onClick={() => {
                productStore.set({ colorway: f.id });
                playTone(440 + i * 90);
              }}
              data-cursor
            >
              <span className="finish__swatch" style={{ background: f.swatch }} />
              {f.name}
            </button>
          ))}
        </div>
        <p className="xray-note" data-reveal>Colour to be confirmed. Renders are illustrative.</p>

        <div className="xray-group" data-reveal>
          <p className="xray-label">View</p>
          <div className="xray-row">
            {FACES.map(([key, label]) => (
              <button
                key={key}
                className="xray-chip"
                aria-pressed={designView === key}
                onClick={() => face(key)}
                data-cursor
              >
                {label}
              </button>
            ))}
            <button className="xray-chip" onClick={reset} data-cursor>
              Reset
            </button>
          </div>
        </div>

        <ul className="hotspots" data-reveal>
          {HOTSPOTS.map((h, i) => (
            <li className="hotspot" key={h.title} tabIndex={0}>
              <span className="hotspot__index">0{i + 1}</span>
              <div>
                <h3>
                  {h.title} <StatusPill status={h.status} />
                </h3>
                <p>{h.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

