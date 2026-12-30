import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Headline from '../components/Headline';
import { playTone } from '../hooks/sound';

const FEATURES = [
  { id: 'night', name: 'Night Sense', body: 'Planned feature, under development. Intended to adjust camera and display settings in low light. Behaviour will be defined after testing.' },
  { id: 'focus', name: 'Focus Flow', body: 'Planned feature, under development. Intended to filter notifications. No behaviour is shipped yet.' },
  { id: 'lingo', name: 'Live Lingo', body: 'Planned feature, under development. Intended for on-device speech translation. Languages and latency are not yet set.' },
];

function NightDemo() {
  return (
    <div className="demo demo--night" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.span
          key={i}
          className="demo__cell"
          animate={{ opacity: [0.08, 0.9, 0.08] }}
          transition={{ duration: 3, repeat: Infinity, delay: (i % 6) * 0.35, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

const ROWS = ['Message · Mum', 'Calendar · 14:30', 'Promo · 40% off', 'Build finished'];

function FocusDemo() {
  const [active, setActive] = useState(0);
  return (
    <ul className="demo demo--focus">
      {ROWS.map((row, i) => (
        <li
          key={row}
          className="focus-row"
          tabIndex={0}
          data-cursor
          style={{ opacity: i === active ? 1 : 0.4 }}
          onClick={() => setActive(i)}
          onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
        >
          {i === active && (
            <motion.span layoutId="focus-pill" className="focus-row__pill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
          )}
          {row}
        </li>
      ))}
    </ul>
  );
}

const PAIRS = [
  ['Where is the nearest station?', '¿Dónde está la estación más cercana?'],
  ['Let’s meet at seven.', 'Nos vemos a las siete.'],
];

function LingoDemo() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => s + 1), 2200);
    return () => clearInterval(id);
  }, []);

  const idx = Math.floor(step / 2) % PAIRS.length;
  const showTranslation = step % 2 === 1;

  return (
    <div className="demo demo--lingo">
      <div className="bubble bubble--src">{PAIRS[idx][0]}</div>
      <AnimatePresence mode="wait">
        {showTranslation && (
          <motion.div
            key={idx}
            className="bubble bubble--out"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {PAIRS[idx][1]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const DEMOS = { night: NightDemo, focus: FocusDemo, lingo: LingoDemo };

export default function Intelligence() {
  const [active, setActive] = useState('night');
  const feature = FEATURES.find((f) => f.id === active);
  const Demo = DEMOS[active];

  return (
    <section id="intelligence" className="panel panel--right">
      <div className="stack">
        <p className="eyebrow" data-reveal>06 · Intelligence</p>
        <Headline as="h2" text="PLANNED INTELLIGENCE." />

        <p className="xray-note">Demonstration only. These features are under development.</p>
        <div className="intel">
          <div className="intel__tabs" role="tablist" data-reveal>
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={f.id === active}
                className={`intel__tab ${f.id === active ? 'is-active' : ''}`}
                onClick={() => {
                  setActive(f.id);
                  playTone(560 + i * 80);
                }}
                data-cursor
              >
                {f.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="intel__panel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Demo />
              <p className="body-lg">{feature.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
