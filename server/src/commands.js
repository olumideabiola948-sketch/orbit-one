const APP_IDS = ['camera', 'gallery', 'music', 'intelligence', 'settings', 'display', 'wallpaper', 'battery', 'clock', 'notes', 'calendar', 'files'];
const WALLPAPER_IDS = ['aurora', 'midnight', 'ember'];
const SECTION_IDS = ['intro', 'design', 'display', 'camera', 'performance', 'showcase', 'xray', 'assembly', 'live', 'intelligence', 'studio', 'final'];
const VIEW_IDS = ['auto', 'front', 'rear', 'side', 'internal', 'threeQuarter'];
const COLOURWAY_IDS = ['titanium', 'midnight', 'obsidian'];

const inRange = (lo, hi) => (v) => Number.isInteger(v) && v >= lo && v <= hi;
const oneOf = (list) => (v) => list.includes(v);
const bounded = (v, lim) => Number.isFinite(v) && Math.abs(v) <= lim;
const spinDelta = (v) => !!v && typeof v === 'object' && bounded(v.dx, 200) && bounded(v.dy, 200);
const tiltVal = (v) => !!v && typeof v === 'object' && bounded(v.roll, 45) && bounded(v.pitch, 45);

// null = no value needed; otherwise a validator for msg.value
const SPEC = {
  home: null,
  lock: null,
  unlock: null,
  takePhoto: null,
  toggleWifi: null,
  toggleBluetooth: null,
  reset: null,
  recenter: null,
  open: oneOf(APP_IDS),
  setBrightness: inRange(20, 100),
  setVolume: inRange(0, 100),
  setWallpaper: oneOf(WALLPAPER_IDS),
  setPage: inRange(0, 1),
  scrollTo: oneOf(SECTION_IDS),
  nudge: oneOf([-1, 1]),
  explode: inRange(0, 100),
  xrayView: oneOf(VIEW_IDS),
  assembly: oneOf(['next', 'prev', 'restart']),
  colorway: oneOf(COLOURWAY_IDS),
  lens: inRange(0, 2),
  spin: spinDelta,
  tilt: tiltVal,
};

export function validateCommand(msg) {
  if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') {
    return { ok: false, error: 'bad message' };
  }
  if (!Object.prototype.hasOwnProperty.call(SPEC, msg.type)) {
    return { ok: false, error: 'unknown command' };
  }
  const check = SPEC[msg.type];
  if (check === null) return { ok: true, cmd: { type: msg.type } };
  if (!check(msg.value)) return { ok: false, error: 'invalid value' };
  return { ok: true, cmd: { type: msg.type, value: msg.value } };
}


