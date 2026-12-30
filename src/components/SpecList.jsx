import StatusPill from './StatusPill';

export default function SpecList({ rows }) {
  return (
    <dl className="spec-list">
      {rows.map((r) => (
        <div className="spec-list__row" key={r.label}>
          <dt>{r.label}</dt>
          <dd>
            {r.value} <StatusPill status={r.status} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
