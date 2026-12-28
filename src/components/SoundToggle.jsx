import { Volume2, VolumeX } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { playTone } from '../hooks/sound';

export default function SoundToggle() {
  const on = useStore(productStore, (s) => s.sound);

  const toggle = () => {
    const next = !productStore.get().sound;
    productStore.set({ sound: next });
    if (next) playTone(660, 0.25, 0.05);
  };

  return (
    <button
      className="icon-btn"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Mute interface sounds' : 'Enable interface sounds'}
      data-cursor
    >
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}