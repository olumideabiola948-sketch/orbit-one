import { useEffect } from 'react';
import { pointerState, dragState } from '../hooks/store';

const SKIP = 'a, button, input, select, textarea, label, [data-nodrag]';

// tracks pointer for tilt/lighting and handles mouse drag-to-rotate
export function useMouseInteraction() {
  useEffect(() => {
    const onMove = (e) => {
      pointerState.x = e.clientX;
      pointerState.y = e.clientY;
      pointerState.nx = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.ny = -((e.clientY / window.innerHeight) * 2 - 1);

      if (dragState.active) {
        const dx = e.clientX - dragState.lastX;
        const dy = e.clientY - dragState.lastY;
        dragState.ry += dx * 0.008;
        dragState.rx = Math.max(-0.6, Math.min(0.6, dragState.rx + dy * 0.004));
        dragState.lastX = e.clientX;
        dragState.lastY = e.clientY;
      }
    };

    const onDown = (e) => {
      if (e.pointerType === 'touch' || e.target.closest(SKIP)) return;
      dragState.active = true;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
      document.body.classList.add('is-dragging');
    };

    const onUp = () => {
      dragState.active = false;
      document.body.classList.remove('is-dragging');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);
}
