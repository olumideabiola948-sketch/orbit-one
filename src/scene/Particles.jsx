import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { pointerState } from '../hooks/store';

export function Particles({ count = 400 }) {
  const ref = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.025;
    ref.current.rotation.x += (pointerState.ny * 0.06 - ref.current.rotation.x) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#9fd0ff"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function LightRays() {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((m, i) => {
      m.material.opacity = 0.035 + Math.sin(state.clock.elapsedTime * 0.6 + i) * 0.02;
    });
  });

  const rays = [
    [-2.2, 0.35, -0.45],
    [2.4, -0.25, 0.4],
    [0.2, 0.9, 0.15],
  ];

  return (
    <group ref={group} position={[0, 0, -1.5]}>
      {rays.map(([x, y, rz], i) => (
        <mesh key={i} position={[x, y, 0]} rotation={[0, 0, rz]}>
          <planeGeometry args={[0.5, 14]} />
          <meshBasicMaterial
            color="#6fb6ff"
            transparent
            opacity={0.04}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

let glowTexture = null;

function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(90,150,255,0.55)');
  g.addColorStop(0.4, 'rgba(40,90,200,0.18)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  glowTexture = new THREE.CanvasTexture(c);
  glowTexture.colorSpace = THREE.SRGBColorSpace;
  return glowTexture;
}

export function AtmosphereGlow() {
  return (
    <mesh position={[0, 0, -2.2]}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial
        map={getGlowTexture()}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}