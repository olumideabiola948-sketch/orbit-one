import { useCallback, useState } from 'react';
import Headline from '../components/Headline';
import SpecList from '../components/SpecList';
import PerformanceLab from '../labs/PerformanceLab';
import BatteryLab from '../labs/BatteryLab';
import { SPEC_SECTIONS } from '../data/productSpec';

const rowsOf = (id) => SPEC_SECTIONS.find((s) => s.id === id).rows;

export default function Performance() {
  const [perfOpen, setPerfOpen] = useState(false);
  const [batteryOpen, setBatteryOpen] = useState(false);
  const closePerf = useCallback(() => setPerfOpen(false), []);
  const closeBattery = useCallback(() => setBatteryOpen(false), []);

  return (
    <section id="performance" className="panel panel--left panel--performance">
      <div className="stack">
        <p className="eyebrow" data-reveal>05 · Performance</p>
        <Headline as="h2" text="PROCESSING ARCHITECTURE." />
        <p className="body-lg" data-reveal>
          The route is an established licensed flagship-class mobile platform. The vendor and model are still to be selected. No benchmark has been run, so no performance figures are published.
        </p>
        <div data-reveal>
          <SpecList rows={rowsOf('performance')} />
          <SpecList rows={rowsOf('memory')} />
        </div>
        <div data-reveal>
          <button className="xray-chip" onClick={() => setPerfOpen(true)} data-cursor>
            Open Performance Lab
          </button>
          <button className="xray-chip" onClick={() => setBatteryOpen(true)} data-cursor>
            Open Battery Lab
          </button>
          <p className="xray-note">Both labs show illustrations. Neither measures or scores the phone.</p>
        </div>
      </div>
      <PerformanceLab open={perfOpen} onClose={closePerf} />
      <BatteryLab open={batteryOpen} onClose={closeBattery} />
    </section>
  );
}