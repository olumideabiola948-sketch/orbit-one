import { ArrowUp } from 'lucide-react';
import Headline from '../components/Headline';
import OrbitLogo from '../components/OrbitLogo';
import { useMagnetic } from '../hooks/magnetic';
import { scrollToId } from '../hooks/smooth';
import { playTone } from '../hooks/sound';

export default function Footer() {
  const cta = useMagnetic(0.25);

  return (
    <section id="final" className="panel panel--final">
      <div className="final__top">
        <p className="eyebrow" data-reveal>07 · Final reveal</p>
        <Headline as="h2" text="THE NEXT DIMENSION." className="final__title" />
      </div>

      <div className="final__bottom">
        <button
          ref={cta}
          className="btn btn--primary btn--xl"
          data-cursor
          onClick={() => {
            playTone(660, 0.3);
            scrollToId('intro');
          }}
        >
          Explore ORBIT ONE <ArrowUp size={20} aria-hidden="true" />
        </button>
      </div>

      <footer className="site-footer">
        <OrbitLogo />
        <p>© 2026 ORBIT. ORBIT ONE is an original smartphone project currently in development. Product specifications, design details and features are subject to engineering validation and change.</p>
      </footer>
    </section>
  );
}

