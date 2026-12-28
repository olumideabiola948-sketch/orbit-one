import { useRef } from 'react';

// one handler set for mouse, pen and touch. onSwipe gets the direction and where the swipe began
export function useGesture(onSwipe) {
  const start = useRef(null);
  const swiped = useRef(false);

  return {
    onPointerDown: (e) => {
      if (e.target.closest('input, button')) return;
      swiped.current = false;
      const r = e.currentTarget.getBoundingClientRect();
      start.current = { x: e.clientX, y: e.clientY, left: r.left, top: r.top, w: r.width, h: r.height };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    onPointerUp: (e) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < 40 && Math.abs(dy) < 40) return;
      swiped.current = true;
      const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
      onSwipe(dir, { x: s.x - s.left, y: s.y - s.top, w: s.w, h: s.h });
    },
    onClickCapture: (e) => {
      if (swiped.current) {
        e.stopPropagation();
        e.preventDefault();
        swiped.current = false;
      }
    },
  };
}
