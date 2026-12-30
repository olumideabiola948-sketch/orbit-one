// Camera lab data. Everything here is a design target or to be confirmed.
// The lens framing and visual effects are illustrations, not measurements.
// Lens order matches the 3D phone highlight: main, telephoto, ultra-wide.
export const LENS_LAB = [
  { name: 'Main', scale: 1, status: 'tbc', detail: 'Sensor size, stabilisation and processing to be confirmed', role: 'The primary rear camera and the default framing in this demo.' },
  { name: 'Telephoto', scale: 1.5, status: 'target', detail: 'Included in the proposed configuration. Optical zoom to be confirmed.', role: 'Closer framing from a distance. The magnification shown is illustrative; no zoom figure has been set.' },
  { name: 'Ultra-wide', scale: 0.7, status: 'tbc', detail: 'Field of view to be confirmed', role: 'A wider view for groups, landscapes and tight spaces. The framing here is illustrative.' },
];

export const MODE_LAB = [
  { id: 'photo', name: 'Photo', status: 'dev', description: 'Standard capture. Processing and colour pipeline are under development.' },
  { id: 'night', name: 'Night', status: 'dev', description: 'Low-light look. The darkening shown is a drawing, not a measured low-light result.' },
  { id: 'portrait', name: 'Portrait', status: 'dev', description: 'Keeps the subject sharp and softens the background in this demo. The depth method is not yet selected.' },
  { id: 'video', name: 'Video', status: 'tbc', description: 'Recording mode. Resolution and frame rate are to be confirmed.' },
];

export const STABILISATION_TEXT = [
  'Optical image stabilisation (OIS) moves part of the lens or sensor to counter hand shake during capture.',
  'The demonstration shakes the viewfinder when stabilisation is off and holds it still when on. It illustrates the principle; it is not a measured result.',
  'Whether ORBIT ONE uses OIS on each camera, and how well it performs, is to be confirmed through testing.',
];

export const CAMERA_SETTINGS = [
  { label: 'Photo resolution', value: 'To be confirmed', status: 'tbc' },
  { label: 'Video resolution and frame rate', value: 'To be confirmed', status: 'tbc' },
  { label: 'Night mode', value: 'Under development', status: 'dev' },
  { label: 'RAW capture', value: 'Not decided', status: 'tbc' },
];