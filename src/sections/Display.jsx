import Headline from '../components/Headline';
import Counter from '../components/Counter';

const SPECS = [
  { label: 'LTPO OLED', value: 6.9, decimals: 1, suffix: '"' },
  { label: 'Peak brightness', value: 2800, suffix: ' nits' },
  { label: 'Adaptive refresh', value: 120, suffix: ' Hz' },
  { label: 'DCI-P3 coverage', value: 99.9, decimals: 1, suffix: '%' },
];

export default function Display() {
  return (
    <section id="display" className="panel panel--right">
      <div className="stack">
        <p className="eyebrow" data-reveal>03 · Display</p>
        <Headline as="h2" text="EVERY PIXEL, LIT FROM WITHIN." className="headline--gradient" />
        <p className="body-lg" data-reveal>
          The panel dims to near-silence at night and blooms to 2800 nits in direct sun. The screen on the phone is rendered live.
        </p>
        <dl className="specs" data-reveal>
          {SPECS.map((s) => (
            <div className="spec" key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <Counter to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}