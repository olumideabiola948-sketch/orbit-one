import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { INTERNALS } from '../data/internals';
import { EXPLODE_DISTANCE } from '../data/phoneParts';
import { explodeState } from '../hooks/store';

// internal layout parts; the same explosion value moves them as the outer parts
export default function InternalParts() {
  const refs = useRef([]);
  const [hover, setHover] = useState(null);

  useFrame(() => {
    const e = explodeState.value * EXPLODE_DISTANCE;
    INTERNALS.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      m.position.set(
        p.position[0] + p.explode[0] * e,
        p.position[1] + p.explode[1] * e,
        p.position[2] + p.explode[2] * e
      );
    });
  });

  return (
    <group>
      {INTERNALS.map((p, i) => (
        <mesh
          key={p.id}
          ref={(el) => (refs.current[i] = el)}
          position={p.position}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover(p.id);
          }}
          onPointerOut={() => setHover(null)}
        >
          <boxGeometry args={p.size} />
          <meshStandardMaterial color={p.color} metalness={0.4} roughness={0.5} />
          {hover === p.id && (
            <Html center distanceFactor={6} style={{ pointerEvents: 'none' }}>
              <span className="internal-tag">{p.label}</span>
            </Html>
          )}
        </mesh>
      ))}
    </group>
  );
}