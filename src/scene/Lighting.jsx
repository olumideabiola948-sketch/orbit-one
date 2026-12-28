import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { pointerState } from '../hooks/store';

export default function Lighting({ lowPower }) {
  const keyLight = useRef(null);

  // key light follows the cursor for mouse-responsive lighting
  useFrame(() => {
    if (!keyLight.current) return;
    const p = keyLight.current.position;
    p.x += (pointerState.nx * 4 - p.x) * 0.05;
    p.y += (pointerState.ny * 3 + 2 - p.y) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.25} color="#8fb4ff" />
      <directionalLight ref={keyLight} position={[3, 2, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -1, -3]} intensity={18} color="#2f7bff" distance={12} />
      <spotLight
        position={[0, 6, 2]}
        angle={0.5}
        penumbra={1}
        intensity={lowPower ? 0 : 40}
        color="#bfe0ff"
      />
    </>
  );
}