export function detectCapabilities() {
  const mq = (q) => window.matchMedia(q).matches;
  const reduced = mq('(prefers-reduced-motion: reduce)');
  const coarse = mq('(pointer: coarse)');

  let webgl = false;
  try {
    const c = document.createElement('canvas');
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webgl = false;
  }

  const lowPower = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;
  return { reduced, coarse, webgl, lowPower };
}