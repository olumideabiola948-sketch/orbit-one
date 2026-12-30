import { useState } from 'react';
import Headline from '../components/Headline';
import StatusPill from '../components/StatusPill';
import { useStore } from '../hooks/useStore';
import { productStore } from '../hooks/store';
import { liveStore, liveActions } from '../hooks/liveStore';
import { WALLPAPERS, WALLPAPER_NAMES } from '../data/live';
import { playTone } from '../hooks/sound';
import '../styles/studio.css';

const KEY = 'orbit-studio-config';
const COLOURWAYS = [
  { id: 'titanium', name: 'Titanium', swatch: '#c9ccd3' },
  { id: 'midnight', name: 'Midnight', swatch: '#3a4a6b' },
  { id: 'obsidian', name: 'Obsidian', swatch: '#1b1d22' },
];

// the configuration is for this visitor and this browser only. nothing is sent or shared.
export default function Studio() {
  const colorway = useStore(productStore, (s) => s.colorway);
  const wallpaper = useStore(liveStore, (s) => s.wallpaper);
  const [note, setNote] = useState('');

  const pickColour = (id) => {
    playTone(440);
    productStore.set({ colorway: id });
  };

  const pickWallpaper = (id) => {
    playTone(600);
    liveActions.setWallpaper(id);
  };

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ colorway, wallpaper }));
      setNote('Saved in this browser.');
    } catch {
      setNote('This browser would not save the configuration.');
    }
  };

  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (!saved) {
        setNote('Nothing saved yet.');
        return;
      }
      if (COLOURWAYS.some((c) => c.id === saved.colorway)) productStore.set({ colorway: saved.colorway });
      if (WALLPAPERS[saved.wallpaper]) liveActions.setWallpaper(saved.wallpaper);
      playTone(600);
      setNote('Loaded your saved configuration.');
    } catch {
      setNote('The saved configuration could not be read.');
    }
  };

  const reset = () => {
    playTone(480);
    productStore.set({ colorway: 'titanium' });
    liveActions.setWallpaper('aurora');
    setNote('Reset to the default. The saved configuration is unchanged.');
  };

  return (
    <section id="studio" className="panel panel--right studio">
      <div className="stack">
        <p className="eyebrow" data-reveal>ORBIT Studio</p>
        <Headline as="h2" text="MAKE IT YOURS." />
        <p className="body-lg" data-reveal>
          Choose a frame colour for the 3D phone and a wallpaper for the simulated screen. Changes apply to this page only.
        </p>

        <div className="xray-group" data-reveal>
          <p className="xray-label">Frame colour <StatusPill status="tbc" /></p>
          <div className="finishes" role="radiogroup" aria-label="Frame colour">
            {COLOURWAYS.map((c) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={colorway === c.id}
                className={`finish ${colorway === c.id ? 'is-active' : ''}`}
                onClick={() => pickColour(c.id)}
                data-cursor
              >
                <span className="finish__swatch" style={{ background: c.swatch }} />
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="xray-group" data-reveal>
          <p className="xray-label">Wallpaper, shown in ORBIT LIVE</p>
          <div className="studio__wallpapers" role="radiogroup" aria-label="Wallpaper">
            {Object.keys(WALLPAPERS).map((id) => (
              <button
                key={id}
                role="radio"
                aria-checked={wallpaper === id}
                aria-label={WALLPAPER_NAMES[id]}
                className="studio__wall"
                style={{ background: WALLPAPERS[id] }}
                onClick={() => pickWallpaper(id)}
                data-cursor
              />
            ))}
          </div>
        </div>

        <div className="xray-group studio__actions" data-reveal>
          <button className="xray-chip" onClick={save} data-cursor>Save in this browser</button>
          <button className="xray-chip" onClick={load} data-cursor>Load saved</button>
          <button className="xray-chip" onClick={reset} data-cursor>Reset</button>
        </div>

        <p className="studio__note" role="status">{note}</p>
        <p className="xray-note">Colour finishes are to be confirmed. Renders are illustrative.</p>
      </div>
    </section>
  );
}