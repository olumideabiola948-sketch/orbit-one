import StatusPill from './StatusPill';
import { CONFIGS, COMPARE_ROWS } from '../data/compare';

// rows that differ between the two configurations are marked so the difference is easy to see
export default function CompareTable() {
  return (
    <div className="compare">
      <div className="compare__head">
        <span />
        <span>{CONFIGS.a.name}</span>
        <span>{CONFIGS.b.name}</span>
      </div>
      {COMPARE_ROWS.map((r) => {
        const differs = r.a.value !== r.b.value;
        return (
          <div key={r.label} className={`compare__row ${differs ? 'is-diff' : ''}`}>
            <span className="compare__label">
              {r.label} {differs && <em>differs</em>}
            </span>
            <span>{r.a.value} <StatusPill status={r.a.status} /></span>
            <span>{r.b.value} <StatusPill status={r.b.status} /></span>
          </div>
        );
      })}
      <p className="xray-note">{CONFIGS.a.note} {CONFIGS.b.note}</p>
    </div>
  );
}