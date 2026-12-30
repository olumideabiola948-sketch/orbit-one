import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import InternalParts from './InternalParts';
import { scrollState, pointerState, dragState, phoneRig, productStore, tiltState, easeTilt, explodeState } from '../hooks/store';
import {
  PHONE, PARTS, COLORWAYS, LENSES, EXPLODE_DISTANCE, VIEWS, XRAY_SECTION, ASSEMBLY_SECTION, ASSEMBLY_ORDER, LIVE_SECTION, SHOWCASE_SECTION, DESIGN_SECTION,
} from '../data/phoneParts';

const { W, H, D } = PHONE;
const SCREEN_W = 512;
const SCREEN_H = 1079;
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PART_BY_ID = Object.fromEntries(PARTS.map((p) => [p.id, p]));
const at = (id) => PART_BY_ID[id].position;

// one keyframe per section, in page order (index 0 = hero, 9 = final)
const KEYFRAMES = [
  { pos: [0, -0.15, 0], rot: [0.05, 0.35, 0], scale: 0.98 },      // 0 intro
  { pos: [1.2, -0.05, 0], rot: [0.15, -1.05, 0.04], scale: 1.12 }, // 1 design
  { pos: [-1.15, 0.1, 0], rot: [0.02, 0.25, 0], scale: 1.02 },     // 2 display
  { pos: [1.1, -0.25, 0], rot: [-0.3, 2.3, 0.04], scale: 1.18 },   // 3 camera
  { pos: [1.1, 0.1, 0], rot: [0.22, 3.45, 0.1], scale: 1.0 },      // 4 performance
  { pos: [0, 0, 0], rot: [0.12, 0.6, 0.02], scale: 1.2 },          // 5 showcase
  { pos: [1.1, 0, 0], rot: [0.15, 0.6, 0.03], scale: 1.0 },        // 6 x-ray
  { pos: [1.1, 0, 0], rot: [0.1, 1.9, 0.02], scale: 1.0 },         // 7 assembly
  { pos: [1.1, 0, 0], rot: [0, 4.9, 0], scale: 1.0 },              // 8 live (phone hidden)
  { pos: [-1.15, 0.2, 0], rot: [-0.05, 6.6, 0], scale: 0.98 },     // 9 intelligence
  { pos: [0, 0, 0], rot: [0, 6.2832, 0], scale: 1.05 },            // 10 final
];

function sample(p, out) {
  const t = Math.min(Math.max(p, 0), 1) * (KEYFRAMES.length - 1);
  const i = Math.min(Math.floor(t), KEYFRAMES.length - 2);
  const f = t - i;
  const e = f * f * (3 - 2 * f);
  const a = KEYFRAMES[i];
  const b = KEYFRAMES[i + 1];
  for (let k = 0; k < 3; k++) {
    out.pos[k] = a.pos[k] + (b.pos[k] - a.pos[k]) * e;
    out.rot[k] = a.rot[k] + (b.rot[k] - a.rot[k]) * e;
  }
  out.scale = a.scale + (b.scale - a.scale) * e;
  return out;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawScreen(ctx, t) {
  const w = SCREEN_W;
  const h = SCREEN_H;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  roundRect(ctx, 0, 0, w, h, 64);
  ctx.clip();

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, `hsl(${212 + Math.sin(t * 0.3) * 18}, 80%, 9%)`);
  bg.addColorStop(1, `hsl(${198 + Math.cos(t * 0.22) * 22}, 90%, 20%)`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * (0.5 + 0.22 * Math.sin(t * 0.5));
  const cy = h * (0.42 + 0.12 * Math.cos(t * 0.4));
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.7);
  glow.addColorStop(0, 'rgba(110,180,255,0.65)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 3; i++) {
    const rx = 120 + i * 60;
    const ry = 46 + i * 24;
    const rot = t * 0.15 * (i % 2 ? -1 : 1);
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.42, rx, ry, rot, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(200,230,255,${0.28 - i * 0.07})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    const a = t * (0.9 + i * 0.4);
    const px = w / 2 + Math.cos(a) * rx * Math.cos(rot) - Math.sin(a) * ry * Math.sin(rot);
    const py = h * 0.42 + Math.cos(a) * rx * Math.sin(rot) + Math.sin(a) * ry * Math.cos(rot);
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#e8f4ff';
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#eaf3ff';
  ctx.font = '600 58px Syne, Inter, sans-serif';
  ctx.fillText('ORBIT', w / 2, h * 0.78);
  ctx.font = '400 26px Inter, sans-serif';
  ctx.fillStyle = 'rgba(200,225,255,0.7)';
  ctx.fillText('ONE', w / 2, h * 0.83);
  ctx.restore();

  ctx.fillStyle = '#000';
  roundRect(ctx, w / 2 - 70, 26, 140, 40, 20);
  ctx.fill();
}

export default function Phone({ lowPower }) {
  const { size } = useThree();
  const group = useRef(null);
  const partRefs = useRef({});
  const partMats = useRef({});
  const partOpacity = useRef({});
  const frameMat = useRef(null);
  const backMat = useRef(null);
  const lensMats = useRef([]);
  const frameCount = useRef(0);
  const explodeNow = useRef(0);
  const spin = useRef(0);
  const partOffset = useRef({});

  const screenCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = SCREEN_W;
    c.height = SCREEN_H;
    return c;
  }, []);

  const screenTex = useMemo(() => {
    const t = new THREE.CanvasTexture(screenCanvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [screenCanvas]);

  const ctx2d = useMemo(() => screenCanvas.getContext('2d'), [screenCanvas]);

  const target = useMemo(() => ({ pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 }), []);
  const frameTarget = useMemo(() => new THREE.Color(), []);
  const backTarget = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    if (ctx2d) {
      drawScreen(ctx2d, 0);
      screenTex.needsUpdate = true;
    }
    return () => screenTex.dispose();
  }, [ctx2d, screenTex]);

  useEffect(() => {
    for (const p of PARTS) {
      const g = partRefs.current[p.id];
      if (!g) continue;
      const mats = [];
      g.traverse((o) => {
        if (o.isMesh && o.material) mats.push(o.material);
      });
      partMats.current[p.id] = mats;
    }
  }, []);

  const setPart = (id) => (el) => {
    partRefs.current[id] = el;
  };

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;

    const s = productStore.get();
    const xrayActive = s.section === XRAY_SECTION;
    const showcaseActive = s.section === SHOWCASE_SECTION;
    const assemblyActive = s.section === ASSEMBLY_SECTION;
    const liveActive = s.section === LIVE_SECTION;
    const narrow = size.width / size.height < 0.8;
    sample(scrollState.progress, target);

    // the 3D phone steps aside while the HTML ORBIT LIVE device is on screen
    g.visible = !liveActive;

    const k = 1 - Math.exp(-4 * dt);
    if (!dragState.active) {
      const decay = Math.exp(-2 * dt);
      dragState.rx *= decay;
      dragState.ry *= decay;
    }

    const spinning = xrayActive ? s.autoRotate : showcaseActive && !tiltState.active;
    if (spinning) spin.current += dt * 0.3;
    else spin.current *= Math.exp(-3 * dt);

    const designActive = s.section === DESIGN_SECTION;
    const viewKey = xrayActive ? s.view : designActive ? s.designView : null;
    const view = viewKey ? VIEWS[viewKey] : null;
    const rotX = view ? view[0] : target.rot[0];
    const rotY = (view ? view[1] : target.rot[1]) + spin.current;
    const rotZ = view ? view[2] : target.rot[2];

    const t = state.clock.elapsedTime;
    const floatY = REDUCED ? 0 : Math.sin(t * 0.8) * 0.06;
    const xScale = narrow ? 0.5 : 1;
    const tiltY = pointerState.nx * 0.22 + tiltState.yaw;
    const tiltX = pointerState.ny * 0.14 + tiltState.pitch;
    easeTilt(dt);

    g.position.x += (target.pos[0] * xScale - g.position.x) * k;
    g.position.y += (target.pos[1] + floatY - g.position.y) * k;
    g.position.z += (target.pos[2] - g.position.z) * k;
    g.scale.setScalar(g.scale.x + (target.scale * (narrow ? 0.8 : 1) - g.scale.x) * k);

    g.rotation.x += (rotX + tiltX + dragState.rx - g.rotation.x) * k;
    g.rotation.y += (rotY + tiltY + dragState.ry - g.rotation.y) * k;
    g.rotation.z += (rotZ - g.rotation.z) * k;

    phoneRig.x = g.position.x;
    phoneRig.y = g.position.y;

    // explosion: X-RAY uses the slider; ASSEMBLY uses how many parts are still apart
    const expTarget = xrayActive || showcaseActive ? s.explosion : 0;
    explodeNow.current += (expTarget - explodeNow.current) * k;
    const explodeE = explodeNow.current * EXPLODE_DISTANCE;
    explodeState.value = explodeNow.current;

    // per-part offsets: assembly places parts one at a time in ASSEMBLY_ORDER
    const placedCount = assemblyActive ? s.assemblyStep : ASSEMBLY_ORDER.length;
    ASSEMBLY_ORDER.forEach((id, idx) => {
      const want = assemblyActive ? (idx < placedCount ? 0 : 1) : 0;
      const cur = partOffset.current[id] ?? 0;
      partOffset.current[id] = cur + (want - cur) * k;
    });

    const selected = xrayActive ? s.selected : null;
    const hiddenIds = xrayActive ? s.hidden : [];
    const xrayOn = xrayActive && s.xray;

    for (const p of PARTS) {
      const pg = partRefs.current[p.id];
      if (!pg) continue;

      const apart = partOffset.current[p.id] ?? 0;
      const travel = explodeE + apart * EXPLODE_DISTANCE;
      pg.position.set(
        p.position[0] + p.explode[0] * travel,
        p.position[1] + p.explode[1] * travel,
        p.position[2] + p.explode[2] * travel
      );

      const isHidden = hiddenIds.includes(p.id);
      pg.visible = !isHidden;

      const want = isHidden ? 0 : selected && selected !== p.id ? 0.12 : xrayOn ? 0.35 : 1;
      const cur = partOpacity.current[p.id] ?? 1;
      const next = cur + (want - cur) * k;
      partOpacity.current[p.id] = next;
      for (const m of partMats.current[p.id] || []) {
        m.opacity = next;
        m.transparent = next < 0.999;
        m.depthWrite = next >= 0.999;
      }
    }

    const { colorway, lens } = s;
    const cw = COLORWAYS[colorway] || COLORWAYS.titanium;
    if (frameMat.current) frameMat.current.color.lerp(frameTarget.set(cw.frame), k);
    if (backMat.current) backMat.current.color.lerp(backTarget.set(cw.back), k);

    lensMats.current.forEach((m, i) => {
      if (!m) return;
      const goal = i === lens ? 1.6 : 0.15;
      m.emissiveIntensity += (goal - m.emissiveIntensity) * k;
    });

    frameCount.current++;
    const every = lowPower ? 4 : 2;
    if (ctx2d && frameCount.current % every === 0 && !(REDUCED && frameCount.current > 2)) {
      drawScreen(ctx2d, t);
      screenTex.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <InternalParts />
      <group ref={setPart('frame')} position={at('frame')}>
        <RoundedBox args={[W, H, D]} radius={0.16} smoothness={4}>
          <meshPhysicalMaterial
            ref={frameMat}
            color={COLORWAYS.titanium.frame}
            metalness={1}
            roughness={0.22}
            clearcoat={0.6}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>
      </group>

      <group ref={setPart('backGlass')} position={at('backGlass')}>
        <RoundedBox args={[W - 0.03, H - 0.03, 0.02]} radius={0.14} smoothness={4}>
          <meshPhysicalMaterial
            ref={backMat}
            color={COLORWAYS.titanium.back}
            metalness={0.3}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </RoundedBox>
      </group>

      <group ref={setPart('bezel')} position={at('bezel')}>
        <RoundedBox args={[W - 0.05, H - 0.05, 0.012]} radius={0.13} smoothness={4}>
          <meshStandardMaterial color="#05060a" roughness={0.35} metalness={0.2} />
        </RoundedBox>
      </group>

      <group ref={setPart('screen')} position={at('screen')}>
        <mesh>
          <planeGeometry args={[W - 0.1, H - 0.1]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
      </group>

      <group ref={setPart('cameraModule')} position={at('cameraModule')}>
        <RoundedBox args={[0.62, 0.62, 0.05]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial color="#0c0e14" metalness={0.6} roughness={0.25} clearcoat={0.4} />
        </RoundedBox>

        {LENSES.map((l, i) => (
          <group key={i} position={[l.x, l.y, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.065]}>
              <cylinderGeometry args={[0.1, 0.11, 0.08, 40]} />
              <meshStandardMaterial color="#20242e" metalness={1} roughness={0.25} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.108]}>
              <cylinderGeometry args={[0.075, 0.075, 0.01, 40]} />
              <meshPhysicalMaterial
                ref={(el) => (lensMats.current[i] = el)}
                color="#070b16"
                emissive="#3da0ff"
                emissiveIntensity={0.15}
                metalness={0.1}
                roughness={0.05}
                clearcoat={1}
              />
            </mesh>
          </group>
        ))}

        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0.13, -0.13, -0.027]}>
          <cylinderGeometry args={[0.04, 0.04, 0.01, 24]} />
          <meshStandardMaterial color="#fff6e0" emissive="#ffd9a0" emissiveIntensity={0.6} />
        </mesh>
      </group>

      <group ref={setPart('sideRight')} position={at('sideRight')}>
        <RoundedBox args={[0.05, 0.42, 0.07]} radius={0.02} smoothness={3}>
          <meshStandardMaterial color="#3b404c" metalness={1} roughness={0.3} />
        </RoundedBox>
      </group>

      <group ref={setPart('sideLeftTop')} position={at('sideLeftTop')}>
        <RoundedBox args={[0.05, 0.3, 0.07]} radius={0.02} smoothness={3}>
          <meshStandardMaterial color="#3b404c" metalness={1} roughness={0.3} />
        </RoundedBox>
      </group>

      <group ref={setPart('sideLeftBottom')} position={at('sideLeftBottom')}>
        <RoundedBox args={[0.05, 0.3, 0.07]} radius={0.02} smoothness={3}>
          <meshStandardMaterial color="#3b404c" metalness={1} roughness={0.3} />
        </RoundedBox>
      </group>
    </group>
  );
}








