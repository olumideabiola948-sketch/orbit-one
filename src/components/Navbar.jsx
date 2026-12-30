import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import OrbitLogo from './OrbitLogo';
import SoundToggle from './SoundToggle';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { scrollToId } from '../hooks/smooth';
import { playTone } from '../hooks/sound';

const LINKS = [
  { id: 'design', label: 'Design', index: 1 },
  { id: 'display', label: 'Display', index: 2 },
  { id: 'camera', label: 'Camera', index: 3 },
  { id: 'performance', label: 'Performance', index: 4 },
  { id: 'showcase', label: 'Showcase', index: 5 },
  { id: 'xray', label: 'X-Ray', index: 6 },
  { id: 'assembly', label: 'Assembly', index: 7 },
  { id: 'live', label: 'Live', index: 8 },
  { id: 'intelligence', label: 'Intelligence', index: 9 },
  { id: 'studio', label: 'Studio', index: 10 },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const section = useStore(productStore, (s) => s.section);

  const go = (id) => {
    playTone(480);
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="navbar">
      <button className="navbar__logo" onClick={() => go('intro')} data-cursor aria-label="ORBIT, back to top">
        <OrbitLogo />
      </button>

      <nav className="navbar__links" aria-label="Sections">
        {LINKS.map((l) => (
          <button
            key={l.id}
            className={`navbar__link ${section === l.index ? 'is-active' : ''}`}
            onClick={() => go(l.id)}
            data-cursor
          >
            {l.label}
          </button>
        ))}
      </nav>

      <div className="navbar__actions">
        <SoundToggle />
        <button
          className="navbar__menu"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Menu"
          data-cursor
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="navbar__sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            aria-label="Mobile sections"
          >
            {LINKS.map((l) => (
              <button key={l.id} className="navbar__sheet-link" onClick={() => go(l.id)}>
                {l.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}


