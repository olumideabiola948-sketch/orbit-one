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
  explosion: 0,        // 0 = assembled, 1 = fully exploded (ORBIT X-RAY)
  selected: null,      // part id selected in X-RAY
  hidden: [],          // part ids hidden in X-RAY
  xray: false,         // x-ray transparency mode
  view: null,          // camera preset key, null = scroll-driven
  autoRotate: false,
  assemblyStep: 0,     // 0..ASSEMBLY_ORDER.length, how many parts are placed
});

// Render-loop state: mutated every frame, never triggers React renders
export const scrollState = { progress: 0 };
export const pointerState = { x: 0, y: 0, nx: 0, ny: 0 };
export const dragState = { active: false, lastX: 0, lastY: 0, rx: 0, ry: 0 };
export const phoneRig = { x: 0, y: 0 };
