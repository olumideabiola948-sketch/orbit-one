export function createStore(initial) {
  let state = { ...initial };
  const subs = new Set();
  return {
    get: () => state,
    set: (patch) => {
      state = { ...state, ...patch };
      subs.forEach((cb) => cb());
    },
    subscribe: (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
  };
}

// React-facing state (UI re-renders only on these)
export const productStore = createStore({
  colorway: 'titanium',
  lens: 0,
  sound: false,
  section: 0,
  explosion: 0,
  selected: null,
  hidden: [],
  xray: false,
  view: null,
  autoRotate: false,
  designView: null,
  assemblyStep: 0,
});

// Render-loop state: mutated every frame, never triggers React renders
export const scrollState = { progress: 0 };
export const pointerState = { x: 0, y: 0, nx: 0, ny: 0 };
export const dragState = { active: false, lastX: 0, lastY: 0, rx: 0, ry: 0 };
export const phoneRig = { x: 0, y: 0 };

// motion link: the phone sets target; current eases toward it, so the 3D phone never jumps
export const tiltState = { target: { yaw: 0, pitch: 0 }, yaw: 0, pitch: 0, lastAt: 0, active: false };

export function easeTilt(dt) {
  const k = 1 - Math.exp(-6 * dt);
  tiltState.yaw += (tiltState.target.yaw - tiltState.yaw) * k;
  tiltState.pitch += (tiltState.target.pitch - tiltState.pitch) * k;
}


// shared explosion value, read by the internal placeholder parts
export const explodeState = { value: 0 };
