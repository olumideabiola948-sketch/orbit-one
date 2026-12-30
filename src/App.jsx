import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { detectCapabilities } from './hooks/capabilities';
import { initSmoothScroll } from './hooks/smooth';
import { useMouseInteraction } from './interactions/MouseInteraction';
import { useScrollProgress } from './interactions/ScrollInteraction';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import SceneCanvas from './scene/SceneCanvas';
import PhoneFallback from './scene/PhoneFallback';
import Hero from './sections/Hero';
import Anatomy from './sections/Anatomy';
import Display from './sections/Display';
import CameraSection from './sections/CameraSection';
import Performance from './sections/Performance';
import Showcase from './sections/Showcase';
import XRay from './sections/XRay';
import Assembly from './sections/Assembly';
import Live from './sections/Live';
import Intelligence from './sections/Intelligence';
import Studio from './sections/Studio';
import ProductInfo from './sections/ProductInfo';
import Footer from './sections/Footer';

export default function App() {
  const [caps] = useState(detectCapabilities);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initSmoothScroll({ reduced: caps.reduced });
  }, [caps.reduced]);

  useScrollProgress();
  useMouseInteraction();

  useEffect(() => {
    if (!ready || caps.reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-words]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.word'),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
      ScrollTrigger.refresh();
    });
    return () => ctx.revert();
  }, [ready, caps.reduced]);

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      {!caps.coarse && <CustomCursor />}
      <Navbar />
      {caps.webgl ? <SceneCanvas lowPower={caps.lowPower} /> : <PhoneFallback />}
      <main>
        <Hero />
        <Anatomy />
        <Display />
        <CameraSection />
        <Performance />
        <Showcase />
        <XRay />
        <Assembly />
        <Live />
        <Intelligence />
        <Studio />
        <ProductInfo />
        <Footer />
      </main>
    </>
  );
}