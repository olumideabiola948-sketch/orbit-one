import Headline from '../components/Headline';
import SpecList from '../components/SpecList';
import { SPEC_SECTIONS } from '../data/productSpec';

const rowsOf = (id) => SPEC_SECTIONS.find((s) => s.id === id).rows;

export default function Performance() {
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
      </div>
    </section>
  );
}
