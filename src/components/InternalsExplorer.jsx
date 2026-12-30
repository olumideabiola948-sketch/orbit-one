import { useState } from 'react';
import StatusPill from './StatusPill';
import { COMPONENTS } from '../data/components';
import '../styles/internals.css';

// lists every internal and external part from the brief; one selected part shows its details
export default function InternalsExplorer() {
  const [id, setId] = useState(COMPONENTS[0].id);
  const current = COMPONENTS.find((c) => c.id === id) ?? COMPONENTS[0];

  return (
    <div className="internals">
      <p className="xray-label">All components</p>
      <div className="internals__grid" role="list">
        {COMPONENTS.map((c) => (
          <button
            key={c.id}
            role="listitem"
            className={`internals__item ${c.id === id ? 'is-active' : ''}`}
            aria-pressed={c.id === id}
            onClick={() => setId(c.id)}
            data-cursor
          >
            <span className="internals__no">{String(c.no).padStart(2, '0')}</span>
            {c.name}
          </button>
        ))}
      </div>

      <article className="xray-info internals__info" aria-live="polite">
        <h3>
          {current.name} <StatusPill status={current.status} />
        </h3>
        <dl>
          <div>
            <dt>Position</dt>
            <dd>{current.position}</dd>
          </div>
          <div>
            <dt>Purpose</dt>
            <dd>{current.purpose}</dd>
          </div>
          <div>
            <dt>Engineering note</dt>
            <dd>{current.note}</dd>
          </div>
        </dl>
        <p className="xray-note">Placeholder shape in 3D, not to scale. The position is a design target.</p>
      </article>
    </div>
  );
}

