import { statusLabel } from '../data/productSpec';
import '../styles/status.css';

export default function StatusPill({ status }) {
  return <span className={`status-pill status-pill--${status}`}>{statusLabel(status)}</span>;
}
