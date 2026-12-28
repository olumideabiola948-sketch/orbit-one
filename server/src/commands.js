const APP_IDS = ['camera', 'gallery', 'music', 'intelligence', 'settings', 'display', 'wallpaper', 'battery', 'clock', 'notes', 'calendar', 'files'];
const WALLPAPER_IDS = ['aurora', 'midnight', 'ember'];

const inRange = (lo, hi) => (v) => Number.isInteger(v) && v >= lo && v <= hi;
const oneOf = (list) => (v) => list.includes(v);

// null = no value needed; otherwise a validator for msg.value
const SPEC = {
  home: null,
  lock: null,
  unlock: null,
  takePhoto: null,
  toggleWifi: null,
  toggleBluetooth: null,
  open: oneOf(APP_IDS),
  setBrightness: inRange(20, 100),
  setVolume: inRange(0, 100),
  setWallpaper: oneOf(WALLPAPER_IDS),
  setPage: inRange(0, 1),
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
