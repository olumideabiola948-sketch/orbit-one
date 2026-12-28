import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '@react-three/drei';
import OrbitLogo from './OrbitLogo';

export default function Loader({ onDone }) {
  const { active, progress } = useProgress();
  const live = useRef({ active, progress });
  const [value, setValue] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    live.current = { active, progress };
  }, [active, progress]);

  // minimum 2s cinematic count, held until real asset progress catches up
  useEffect(() => {
    const start = performance.now();
    const DURATION = 2000;
    let raf;
    const frame = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const { active: a, progress: p } = live.current;
      const real = a ? p / 100 : 1;
      const v = Math.min(eased, real) * 100;
      setValue(v);
      if (t >= 1 && v >= 99.9) {
        setLeaving(true);
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <OrbitLogo size="lg" />
      <div className="loader__bar">
        <span style={{ transform: `scaleX(${value / 100})` }} />
      </div>
      <p className="loader__value">{Math.round(value).toString().padStart(3, '0')}</p>
    </motion.div>
  );
}
