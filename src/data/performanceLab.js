// Performance lab data. Every demonstration is an illustration in this browser.
// Nothing here measures ORBIT ONE. No benchmark score, clock speed or core count is claimed.
export const PIPELINE = [
  { id: 'input', name: 'Input', text: 'Touch, sensors and camera feed arrive at the system.' },
  { id: 'cpu', name: 'CPU', text: 'General tasks: the operating system, apps and coordination.' },
  { id: 'gpu', name: 'GPU', text: 'Graphics and parallel work: drawing the screen and 3D scenes.' },
  { id: 'npu', name: 'AI processor', text: 'On-device AI tasks. Whether a dedicated AI processor is included depends on the platform chosen.' },
  { id: 'out', name: 'Display', text: 'The finished frame is sent to the screen.' },
];

export const WORKLOADS = [
  { id: 'browse', name: 'Browsing', load: 35, heat: 25, note: 'Light work. Mostly the CPU, briefly.' },
  { id: 'camera', name: 'Camera processing', load: 65, heat: 50, note: 'Image processing on the camera pipeline.' },
  { id: 'game', name: 'Gaming', load: 90, heat: 80, note: 'Sustained GPU work. Heat builds over time.' },
  { id: 'ai', name: 'AI task', load: 75, heat: 60, note: 'On-device model work. Its speed depends on the platform.' },
];

export const MEMORY_TEXT = [
  'RAM holds apps and data the system is actively using. The capacity is to be confirmed (see the Memory and storage specifications).',
  'Storage keeps the system, apps and files when power is off. Capacities are to be confirmed.',
  'Memory and storage types depend on the processor platform chosen.',
];

export const THERMAL_TEXT = [
  'Heat from the processor is spread by a vapour chamber over it. This is a design target.',
  'The cooling approach competes with battery space in a thin body, so it is still under engineering review.',
  'The demonstration bar rises during heavy work to show the idea. It is not a temperature reading.',
];

export const AI_TEXT = [
  'On-device AI means the model runs on the phone, so the request does not have to leave the device.',
  'The AI feature itself is planned. Its speed and capability depend on the processor platform, which is not yet selected.',
];