import { useEffect } from 'react';
import Headline from '../components/Headline';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';
import { PARTS, ASSEMBLY_ORDER } from '../data/phoneParts';
import '../styles/assembly.css';

const TOTAL = ASSEMBLY_ORDER.length;

export default function Assembly() {
  const step = useStore(productStore, (s) => s.assemblyStep);
  const autoPlaying = useStore(productStore, (s) => s.autoPlay);

  const current = step > 0 ? PARTS.find((p) => p.id === ASSEMBLY_ORDER[step - 1]) : null;
  const next = step < TOTAL ? PARTS.find((p) => p.id === ASSEMBLY_ORDER[step]) : null;

  // auto-play: place one part every 1.2s until the sequence completes
  useEffect(() => {
    if (!autoPlaying) return;
    const id = setInterval(() => {
      const s = productStore.get();
      if (s.assemblyStep >= TOTAL) {
        productStore.set({ autoPlay: false });
        playTone(880, 0.4);
        return;
      }
      productStore.set({ assemblyStep: s.assemblyStep + 1 });
      playTone(520 + s.assemblyStep * 40, 0.15);
    }, 1200);
    return () => clearInterval(id);
  }, [autoPlaying]);

  const go = (n) => {
    playTone(600);
    productStore.set({ assemblyStep: Math.max(0, Math.min(TOTAL, n)), autoPlay: false });
  };

  const restart = () => productStore.set({ assemblyStep: 0, autoPlay: false });

  const toggleAuto = () => {
    const s = productStore.get();
    if (s.assemblyStep >= TOTAL) productStore.set({ assemblyStep: 0, autoPlay: true });
    else productStore.set({ autoPlay: !autoPlaying });
  };

  const done = step >= TOTAL;

  return (
    <section id="assembly" className="panel panel--right assembly">
      <div className="stack">
        <p className="eyebrow" data-reveal>ORBIT ASSEMBLY</p>
        <Headline as="h2" text="BUILD THE PHONE." />
        <p className="body-lg" data-reveal>
          Each component moves into its correct position, in the order ORBIT ONE is built.
        </p>

        <div className="assembly-progress" data-reveal>
          <div className="assembly-progress__bar">
            <span style={{ transform: `scaleX(${step / TOTAL})` }} />
          </div>
          <p className="assembly-progress__text">
            {step} / {TOTAL} placed
          </p>
        </div>

        <div className="assembly-controls" data-reveal>
          <button className="xray-chip" onClick={() => go(step - 1)} disabled={step === 0} data-cursor>
            Previous
          </button>
          <button className="xray-chip" onClick={() => go(step + 1)} disabled={done} data-cursor>
            Next
          </button>
          <button className="xray-chip" aria-pressed={autoPlaying} onClick={toggleAuto} data-cursor>
            {autoPlaying ? 'Pause' : done ? 'Replay' : 'Auto assemble'}
          </button>
          <button className="xray-chip" onClick={restart} data-cursor>
            Restart
          </button>
        </div>

        <ol className="assembly-steps" data-reveal aria-label="Assembly sequence">
          {ASSEMBLY_ORDER.map((id, i) => {
            const part = PARTS.find((p) => p.id === id);
            const placed = i < step;
            return (
              <li key={id} className={`assembly-step ${placed ? 'is-placed' : ''}`}>
                <span className="assembly-step__num">{String(i + 1).padStart(2, '0')}</span>
                <span>{part.name}</span>
              </li>
            );
          })}
        </ol>

        <div className="xray-info" aria-live="polite">
          {done ? (
            <>
              <h3>ENGINEERED TO COME TOGETHER.</h3>
              <p>All eight layers are seated. Every part sits where the design intends.</p>
            </>
          ) : current ? (
            <>
              <h3>{current.name}</h3>
              <p>{current.description}</p>
              <p className="assembly-next">
                Next: {next ? next.name : 'none'}
              </p>
            </>
          ) : (
            <p>Press Auto assemble or Next to place the first component.</p>
          )}
        </div>

        <p className="xray-note">Targets only. Specifications are under development and subject to engineering validation.</p>
      </div>
    </section>
  );
}

