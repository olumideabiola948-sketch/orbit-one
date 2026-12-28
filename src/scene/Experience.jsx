import { Suspense } from 'react';
import { Environment } from '@react-three/drei';
import CameraController from './CameraController';
import Lighting from './Lighting';
import { AtmosphereGlow, Particles, LightRays } from './Particles';
import Phone from './Phone';

export default function Experience({ lowPower }) {
  return (
    <>
      <CameraController />
      <Lighting lowPower={lowPower} />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <AtmosphereGlow />
      <Particles count={lowPower ? 160 : 520} />
      <LightRays />
      <Phone lowPower={lowPower} />
    </>
  );
}
