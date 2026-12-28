export default function OrbitLogo({ size = 'md' }) {
  return (
    <span className={`orbit-logo orbit-logo--${size}`} aria-label="ORBIT">
      <svg className="orbit-logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <g className="orbit-logo__spin">
          <ellipse
            className="orbit-logo__ring"
            cx="24"
            cy="24"
            rx="21"
            ry="8"
            transform="rotate(-22 24 24)"
          />
          <circle className="orbit-logo__sat" cx="43.5" cy="16.1" r="2.6" />
        </g>
        <circle className="orbit-logo__core" cx="24" cy="24" r="5.5" />
      </svg>
      <span className="orbit-logo__word">ORBIT</span>
    </span>
  );
}