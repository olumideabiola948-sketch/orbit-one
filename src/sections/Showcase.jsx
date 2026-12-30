import Headline from '../components/Headline';
import { useStore } from '../hooks/useStore';
import { productStore, dragState } from '../hooks/store';
import { playTone } from '../hooks/sound';
import '../styles/showcase.css';

// freestyle stage: the shared 3D phone is centred here, with live explosion and turning
export default function Showcase() {
  const explosion = useStore(productStore, (s) => s.explosion);
  const linked = useStore(productStore, (s) => !!s.controllerLinked);
  const pct = Math.round(explosion * 100);

  const toggle = () => {
    playTone(540, 0.12, 0.04);
    productStore.set({ explosion: explosion > 0.5 ? 0 : 1 });
  };

  const reset = () => {
    playTone(480);
    dragState.rx = 0;
    dragState.ry = 0;
    productStore.set({ explosion: 0 });
  };

  return (
    <section id="showcase" className="panel showcase">
      <div className="showcase__copy">
        <p className="eyebrow" data-reveal>Showcase</p>
        <Headline as="h2" text="FREESTYLE." />
        <p className="body-lg" data-reveal>
          Drag to turn it. Pull it apart and push it back together. Connect your phone in ORBIT LIVE and tilt it to move this one.
        </p>
        <p className="showcase__badge" role="status">
          {linked ? 'Controlled by your phone' : 'No phone connected. The phone turns slowly on its own.'}
        </p>
      </div>

      <div className="showcase__controls" data-reveal>
        <label className="xray-slider">
          <span>Explosion <strong>{pct}%</strong></span>
          <input
            type="range"
            min="0"
            max="100"
            value={pct}
            aria-label="Explosion"
            onChange={(e) => productStore.set({ explosion: Number(e.target.value) / 100 })}
          />
        </label>
        <div className="showcase__row">
          <button className="xray-chip" onClick={toggle} data-cursor>
            {explosion > 0.5 ? 'Assemble' : 'Explode'}
          </button>
          <button className="xray-chip" onClick={reset} data-cursor>
            Reset view
          </button>
        </div>
      </div>
    </section>
  );
}
