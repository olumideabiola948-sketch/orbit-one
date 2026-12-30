import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Headline from '../components/Headline';
import SpecList from '../components/SpecList';
import StatusPill from '../components/StatusPill';
import CameraLab from '../labs/CameraLab';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';
import { SPEC_SECTIONS } from '../data/productSpec';
import { LENS_LAB } from '../data/cameraLab';

export default function CameraSection() {
  const lens = useStore(productStore, (s) => s.lens);
  const [labOpen, setLabOpen] = useState(false);
  const closeLab = useCallback(() => setLabOpen(false), []);
  const current = LENS_LAB[lens] ?? LENS_LAB[0];
  const rows = SPEC_SECTIONS.find((s) => s.id === 'cameras').rows;

  return (
    <section id="camera" className="panel panel--left">
      <div className="stack">
        <p className="eyebrow" data-reveal>04 · Camera system</p>
        <Headline as="h2" text="THE CAMERA SYSTEM." />
        <p className="body-lg" data-reveal>
          The proposed configuration has three rear cameras. Front camera and video specifications are under development.
        </p>

        <div className="lens-tabs" role="tablist" aria-label="Lens" data-reveal>
          {LENS_LAB.map((l, i) => (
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
            <p className="lens-card__spec">
              {current.detail} <StatusPill status={current.status} />
            </p>
            <p>{current.role}</p>
          </motion.article>
        </AnimatePresence>

        <div data-reveal>
          <SpecList rows={rows} />
        </div>

        <div data-reveal>
          <button className="xray-chip" onClick={() => setLabOpen(true)} data-cursor>
            Open Camera Lab
          </button>
          <p className="xray-note">The lab is illustrative. Its images are drawn, not photographs taken by ORBIT ONE.</p>
        </div>
      </div>
      <CameraLab open={labOpen} onClose={closeLab} />
    </section>
  );
}