// Internal layout for the 3D model, in model units (52.5 mm each).
// These are design envelopes for layout review, not measured or supplier-confirmed parts.
// Battery size is a volume envelope; cell capacity and thickness are not yet confirmed.
export const INTERNALS = [
  { id: 'battery', label: 'Battery (envelope)', size: [1.1, 2.55, 0.06], position: [0, 0.2, -0.02], explode: [0, 0, -0.5], color: '#2b5a8a' },
  { id: 'motherboard', label: 'Motherboard (layout)', size: [0.62, 0.85, 0.02], position: [0.14, -0.95, -0.04], explode: [0, 0, -0.9], color: '#1f6b4a' },
  { id: 'processor', label: 'Processor (platform TBC)', size: [0.2, 0.2, 0.02], position: [0.08, -0.78, -0.06], explode: [0, 0, -1.4], color: '#9a9a9a' },
  { id: 'cooling', label: 'Cooling (vapour chamber target)', size: [0.5, 0.62, 0.008], position: [0.08, -0.78, -0.05], explode: [0, 0, -0.7], color: '#c9ccd3' },
  { id: 'speaker', label: 'Speaker (module TBC)', size: [0.3, 0.07, 0.03], position: [0.35, -1.42, 0], explode: [0.6, -0.6, 0], color: '#3b404c' },
  { id: 'coil', label: 'Wireless coil (TBC)', size: [0.55, 0.55, 0.01], position: [0, 0, -0.08], explode: [0, 0, -0.3], color: '#6b4a1f' },
  { id: 'mainSensor', label: 'Main camera sensor (TBC)', size: [0.22, 0.22, 0.06], position: [-0.36, 1.0, -0.03], explode: [0, 0, -1.8], color: '#15181f' },
  { id: 'haptic', label: 'Haptic actuator (TBC)', size: [0.3, 0.3, 0.05], position: [-0.1, -0.4, 0], explode: [-0.8, 0, 0], color: '#4a4f5c' },
];