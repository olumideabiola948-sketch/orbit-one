import { lazy, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

// the 3D scene is its own chunk, so the page paints before the GPU work starts
const Experience = lazy(() => import('./Experience'));

export default function SceneCanvas({ lowPower }) {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={lowPower ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 34, near: 0.1, far: 50 }}
        gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Experience lowPower={lowPower} />
        </Suspense>
      </Canvas>
    </div>
  );
}