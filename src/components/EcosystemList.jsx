import StatusPill from './StatusPill';
import { ECOSYSTEM } from '../data/ecosystem';

export default function EcosystemList() {
  return (
    <ul className="eco-list">
      {ECOSYSTEM.map((d) => (
        <li key={d.name} className="eco-list__item">
          <h4>
            {d.name} <StatusPill status={d.name === 'ORBIT ONE' ? 'decided' : 'dev'} />
          </h4>
          <p className="lab__text">{d.role}</p>
          <p className="xray-note">{d.note}</p>
        </li>
      ))}
    </ul>
  );
}