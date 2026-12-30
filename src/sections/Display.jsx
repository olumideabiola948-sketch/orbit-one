import { useCallback, useState } from 'react';
import Headline from '../components/Headline';
import SpecList from '../components/SpecList';
import DisplayLab from '../labs/DisplayLab';
import { SPEC_SECTIONS, PRODUCT } from '../data/productSpec';

const rowsOf = (id) => SPEC_SECTIONS.find((s) => s.id === id).rows;

export default function Display() {
  const [labOpen, setLabOpen] = useState(false);
  const closeLab = useCallback(() => setLabOpen(false), []);

  return (
    <section id="display" className="panel panel--right">
      <div className="stack">
        <p className="eyebrow" data-reveal>03 · Display</p>
        <Headline as="h2" text="THE DISPLAY." />
        <p className="body-lg" data-reveal>
          A 6.9 inch OLED panel is the design target. Resolution, brightness and colour are not yet chosen or measured, so no figures are shown here.
        </p>
        <div data-reveal>
          <SpecList rows={rowsOf('display')} />
        </div>
        <div data-reveal>
          <button className="xray-chip" onClick={() => setLabOpen(true)} data-cursor>
            Open Display Lab
          </button>
          <p className="xray-note">The lab shows illustrations in this browser. It does not measure the phone.</p>
        </div>
        <p className="xray-note">{PRODUCT.stage}</p>
      </div>
      <DisplayLab open={labOpen} onClose={closeLab} />
    </section>
  );
}