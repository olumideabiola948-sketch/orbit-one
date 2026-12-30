import { ArrowDown } from 'lucide-react';
import Headline from '../components/Headline';
import OrbitLogo from '../components/OrbitLogo';
import { useMagnetic } from '../hooks/magnetic';
import { scrollToId } from '../hooks/smooth';
import { playTone } from '../hooks/sound';

export default function Hero() {
  const explore = useMagnetic(0.3);

  return (
    <section id="intro" className="panel panel--hero">
      <header className="hero__top">
        <OrbitLogo size="lg" />
        <p className="eyebrow" data-reveal>Introducing ORBIT ONE</p>
        <Headline as="h1" text="BEYOND THE ORDINARY." className="hero__title" />
      </header>

      <div className="hero__bottom">
        <p className="hero__copy" data-reveal>
          ORBIT ONE is an original smartphone project in development. Specifications and design details are subject to engineering validation.
        </p>
        <button
          ref={explore}
          className="btn btn--primary"
          data-cursor
          onClick={() => {
            playTone(520);
            scrollToId('design');
          }}
        >
          Explore <ArrowDown size={18} aria-hidden="true" />
        </button>
        <span className="scroll-cue" aria-hidden="true">
          <span />
        </span>
      </div>
    </section>
  );
}

