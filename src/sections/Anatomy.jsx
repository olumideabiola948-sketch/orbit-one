import Headline from '../components/Headline';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';

const FINISHES = [
  { id: 'titanium', name: 'Titanium', swatch: '#c9ccd3' },
  { id: 'midnight', name: 'Midnight', swatch: '#3a4a6b' },
  { id: 'obsidian', name: 'Obsidian', swatch: '#1b1d22' },
];

const HOTSPOTS = [
  {
    title: 'Aerospace frame',
    body: 'A single machined band of titanium. The edges are cut to a tight radius so light travels cleanly around every turn.',
  },
  {
    title: 'Two-sided glass',
    body: 'Ion-strengthened glass on both faces, polished to reflect the room rather than the lamp above it.',
  },
  {
    title: 'Precision keys',
    body: 'Side controls with a short, deliberate travel, tuned to feel the same at every temperature.',
  },
];

export default function Anatomy() {
  const colorway = useStore(productStore, (s) => s.colorway);

  return (
    <section id="design" className="panel panel--left">
      <div className="stack">
        <p className="eyebrow" data-reveal>02 · Design</p>
        <Headline as="h2" text="FORGED IN LIGHT." />
        <p className="body-lg" data-reveal>
          Every surface was drawn to be held. Drag the phone to turn it, or pick a finish to change its frame and glass.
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

        <ul className="hotspots" data-reveal>
          {HOTSPOTS.map((h, i) => (
            <li className="hotspot" key={h.title} tabIndex={0}>
              <span className="hotspot__index">0{i + 1}</span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}