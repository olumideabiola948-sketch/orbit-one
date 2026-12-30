import Headline from '../components/Headline';
import SpecList from '../components/SpecList';
import CompareTable from '../components/CompareTable';
import EcosystemList from '../components/EcosystemList';
import { SPEC_SECTIONS, PRODUCT } from '../data/productSpec';
import { FAQ, SUPPORT_TEXT } from '../data/productInfo';
import '../styles/specs.css';
import '../styles/compare.css';
import '../styles/ecosystem.css';

export default function ProductInfo() {
  return (
    <section id="specs" className="panel panel--left specs-page">
      <div className="stack">
        <p className="eyebrow" data-reveal>Full specifications</p>
        <Headline as="h2" text="THE FULL SPECIFICATION." />
        <p className="body-lg" data-reveal>{PRODUCT.stage} {PRODUCT.availability}</p>

        <nav className="specs-index" aria-label="Specification sections">
          {SPEC_SECTIONS.map((s) => (
            <a key={s.id} href={`#spec-${s.id}`}>{s.title}</a>
          ))}
          <a href="#spec-compare">Compare</a>
          <a href="#spec-ecosystem">Ecosystem</a>
        </nav>

        {SPEC_SECTIONS.map((s) => (
          <div key={s.id} id={`spec-${s.id}`} className="specs-group" data-reveal>
            <h3>{s.title}</h3>
            <SpecList rows={s.rows} />
          </div>
        ))}

        <div id="spec-compare" className="specs-group" data-reveal>
          <h3>Compare configurations</h3>
          <p className="lab__text">Two ORBIT ONE configurations under consideration. Neither is confirmed, and no other device is compared.</p>
          <CompareTable />
        </div>

        <div id="spec-ecosystem" className="specs-group" data-reveal>
          <h3>The ORBIT ecosystem</h3>
          <p className="lab__text">Concepts only. Apart from ORBIT ONE, nothing here is announced, specified or available.</p>
          <EcosystemList />
        </div>

        <h3 className="specs-faq-title" data-reveal>Questions</h3>
        {FAQ.map((f) => (
          <details key={f.q} className="specs-faq" data-reveal>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <p className="xray-note">{SUPPORT_TEXT}</p>
      </div>
    </section>
  );
}