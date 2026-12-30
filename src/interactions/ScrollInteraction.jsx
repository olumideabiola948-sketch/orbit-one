import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState, productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';

// hero, design, display, camera, performance, x-ray, assembly, intelligence, final
export const SECTION_COUNT = 12;

// page progress 0..1 feeds the phone keyframes; section index feeds nav + audio cues
export function useScrollProgress() {
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollState.progress = self.progress;
        const idx = Math.round(self.progress * (SECTION_COUNT - 1));
        if (idx !== productStore.get().section) {
          productStore.set({ section: idx });
          playTone(392 + idx * 58, 0.25);
        }
      },
    });
    return () => st.kill();
  }, []);
}




