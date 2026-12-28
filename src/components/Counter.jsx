import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Counter({ to, decimals = 0, suffix = '', duration = 2 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const format = (v) => v.toFixed(decimals) + suffix;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = format(to);
      return;
    }

    el.textContent = format(0);
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to,
      duration,
      ease: 'power3.out',
      paused: true,
      onUpdate: () => {
        el.textContent = format(obj.v);
      },
    });
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => tween.play(),
    });
    return () => {
      st.kill();
      tween.kill();
    };
  }, [to, decimals, suffix, duration]);

  return <span ref={ref} className="counter" />;
}