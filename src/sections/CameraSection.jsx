import { AnimatePresence, motion } from 'framer-motion';
import Headline from '../components/Headline';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';

const LENSES = [
  {
    name: 'Main',
    spec: '48 MP · f/1.4 · 24 mm',
    note: 'Quad-pixel binning merges four sensor pixels into one brighter one. Night stops being a compromise.',
  },
  {
    name: 'Telephoto',
    spec: '12 MP · f/2.2 · 85 mm',
    note: 'Optical zoom with no digital crop, so distant subjects keep their detail.',
  },
  {
    name: 'Ultra-wide',
    spec: '50 MP · f/1.8 · 13 mm',
    note: 'Macro focus from 2 cm, with edge-to-edge sharpness across the whole frame.',
  },
];

export default function CameraSection() {
  const lens = useStore(productStore, (s) => s.lens);
  const current = LENSES[lens];

  return (
    <section id="camera" className="panel panel--left">
      <div className="stack">
        <p className="eyebrow" data-reveal>04 · Camera system</p>
        <Headline as="h2" text="SEE THE DARK, DIFFERENTLY." />

        <div className="lens-tabs" role="tablist" aria-label="Lens" data-reveal>
          {LENSES.map((l, i) => (
            <button
              key={l.name}
              role="tab"
              aria-selected={i === lens}
              className={`lens-tab ${i === lens ? 'is-active' : ''}`}
              onClick={() => {
                productStore.set({ lens: i });
                playTone(700 + i * 120, 0.12);
              }}
              data-cursor
            >
              {l.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={lens}
            className="lens-card"
            role="tabpanel"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>{current.name}</h3>
            <p className="lens-card__spec">{current.spec}</p>
            <p>{current.note}</p>
          </motion.article>
        </AnimatePresence>

        <p className="camera__hint" data-reveal>Select a lens to light it on the phone.</p>
      </div>
    </section>
  );
}