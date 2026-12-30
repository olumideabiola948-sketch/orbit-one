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
const DEFAULT_ACCENT = '#4ea8ff';

// finishes are proposed; colours are not final and renders are illustrative
const COLOURWAYS = [
  { id: 'titanium', name: 'Titanium', swatch: '#c9ccd3' },
  { id: 'midnight', name: 'Midnight', swatch: '#3a4a6b' },
  { id: 'obsidian', name: 'Obsidian', swatch: '#1b1d22' },
  { id: 'arctic', name: 'Arctic Blue', swatch: '#8fc4e8' },
  { id: 'graphite', name: 'Graphite', swatch: '#4a4e57' },
];

const ACCENTS = [
  { id: '#4ea8ff', name: 'Electric blue' },
  { id: '#9fd6ff', name: 'Ice' },
  { id: '#7a5ad6', name: 'Violet' },
  { id: '#3f9e6b', name: 'Green' },
];

// the accent changes the site's main blue for this visitor only
const setAccent = (hex) => document.documentElement.style.setProperty('--blue', hex);

export default function Studio() {
  const colorway = useStore(productStore, (s) => s.colorway);
  const wallpaper = useStore(liveStore, (s) => s.wallpaper);
  const [accent, setAccentState] = useState(DEFAULT_ACCENT);
  const [note, setNote] = useState('');

  const colour = COLOURWAYS.find((c) => c.id === colorway) ?? COLOURWAYS[0];
  const accentName = ACCENTS.find((a) => a.id === accent)?.name ?? 'Custom';

  const pickColour = (id) => {
    playTone(440);
    productStore.set({ colorway: id });
  };

  const pickWallpaper = (id) => {
    playTone(600);
    liveActions.setWallpaper(id);
  };

  const pickAccent = (hex) => {
    playTone(520);
    setAccentState(hex);
    setAccent(hex);
  };

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ colorway, wallpaper, accent }));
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
      if (ACCENTS.some((a) => a.id === saved.accent)) pickAccent(saved.accent);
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
    pickAccent(DEFAULT_ACCENT);
    setNote('Reset to the default. The saved configuration is unchanged.');
  };

  return (
    <section id="studio" className="panel panel--right studio">
      <div className="stack">
        <p className="eyebrow" data-reveal>ORBIT Studio</p>
        <Headline as="h2" text="MAKE IT YOURS." />
        <p className="body-lg" data-reveal>
          Choose a frame finish for the 3D phone, a wallpaper for the simulated screen, and an accent colour for this page. Changes apply to this visit only.
        </p>

        <div className="xray-group" data-reveal>
          <p className="xray-label">Frame finish <StatusPill status="tbc" /></p>
          <div className="finishes" role="radiogroup" aria-label="Frame finish">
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

        <div className="xray-group" data-reveal>
          <p className="xray-label">Accent colour</p>
          <div className="finishes" role="radiogroup" aria-label="Accent colour">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                role="radio"
                aria-checked={accent === a.id}
                className={`finish ${accent === a.id ? 'is-active' : ''}`}
                onClick={() => pickAccent(a.id)}
                data-cursor
              >
                <span className="finish__swatch" style={{ background: a.id }} />
                {a.name}
              </button>
            ))}
          </div>
        </div>

        <div className="xray-group studio__actions" data-reveal>
          <button className="xray-chip" onClick={save} data-cursor>Save in this browser</button>
          <button className="xray-chip" onClick={load} data-cursor>Load saved</button>
          <button className="xray-chip" onClick={reset} data-cursor>Reset</button>
        </div>
        <p className="studio__note" role="status">{note}</p>

        <div className="studio__summary" data-reveal aria-label="Configuration summary">
          <p className="xray-label">Configuration summary</p>
          <dl>
            <div><dt>Frame finish</dt><dd>{colour.name} <StatusPill status="tbc" /></dd></div>
            <div><dt>Wallpaper</dt><dd>{WALLPAPER_NAMES[wallpaper]}</dd></div>
            <div><dt>Accent</dt><dd>{accentName}</dd></div>
          </dl>
          <p className="xray-note">
            A visual preview only. Finishes are proposed, colours are not final, and no configuration can be ordered.
          </p>
        </div>
      </div>
    </section>
  );
}