import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { pointerState, scrollState, phoneRig } from '../hooks/store';

const goal = new THREE.Vector3();
const look = new THREE.Vector3();

export default function CameraController() {
  const { camera, size } = useThree();

  useFrame((_, dt) => {
    const narrow = size.width / size.height < 0.8;
    const base = narrow ? 8.4 : 6.2;
    const depth = Math.sin(scrollState.progress * Math.PI);

    goal.set(
      pointerState.nx * 0.3 + phoneRig.x * 0.2,
      pointerState.ny * 0.18 + phoneRig.y * 0.2,
      base - depth * 0.6
    );
    camera.position.lerp(goal, 1 - Math.exp(-3 * dt));

    look.set(phoneRig.x * 0.3, phoneRig.y * 0.25, 0);
    camera.lookAt(look);
  });

  return null;
}