import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Headline from '../components/Headline';
import Counter from '../components/Counter';

const BARS = [
  { label: 'CPU · multi-core', prev: 62, now: 100 },
  { label: 'GPU · sustained', prev: 58, now: 94 },
  { label: 'Neural engine', prev: 40, now: 100 },
  { label: 'Storage · read', prev: 50, now: 88 },
];

export default function Performance() {
  const wrap = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.bar__fill').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="performance" className="panel panel--left panel--performance" ref={wrap}>
      <div className="stack">
        <p className="eyebrow" data-reveal>05 · Performance</p>
        <Headline as="h2" text="THE SPEED OF THOUGHT." />

        <div className="stats" data-reveal>
          <div className="stat">
            <span className="stat__value"><Counter to={12} suffix="-core" /></span>
            <span className="stat__label">ORBIT CORE CPU</span>
          </div>
          <div className="stat">
            <span className="stat__value"><Counter to={8.4} decimals={1} suffix=" TFLOPS" /></span>
            <span className="stat__label">NEURAL THROUGHPUT</span>
          </div>
          <div className="stat">
            <span className="stat__value"><Counter to={3.4} decimals={1} suffix=" GHz" /></span>
            <span className="stat__label">PEAK CLOCK</span>
          </div>
          <div className="stat">
            <span className="stat__value"><Counter to={7.2} decimals={1} suffix=" GB/s" /></span>
            <span className="stat__label">STORAGE READ</span>
          </div>
        </div>

        <div className="bars" data-reveal>
          {BARS.map((b) => (
            <div className="bar" key={b.label}>
              <div className="bar__meta">{b.label}</div>
              <div className="bar__track">
                <div className="bar__prev" style={{ width: `${b.prev}%` }} />
                <div className="bar__fill" style={{ width: `${b.now}%` }} />
              </div>
            </div>
          ))}
        </div>

        <p className="fineprint">Relative scores, ORBIT ONE = 100 per row. Fictional figures for demonstration.</p>
      </div>
    </section>
  );
}