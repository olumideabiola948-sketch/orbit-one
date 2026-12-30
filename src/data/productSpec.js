// ORBIT ONE product data. The single source for every specification on the site.
// Status labels:
//   decided   = a project decision, not a hardware specification
//   proposed  = a proposed material or construction, not verified
//   target    = a design target, not measured or certified
//   tbc       = to be confirmed; the value is not yet chosen
//   dev       = under development; nothing has been tested
// Nothing on this site is verified. No value here comes from a test or a certificate.

export const PRODUCT = {
  name: 'ORBIT ONE',
  brand: 'ORBIT',
  category: 'Premium flagship smartphone',
  slogan: 'BEYOND THE ORDINARY.',
  secondary: "ENGINEERED FOR WHAT'S NEXT.",
  stage: 'Design and development. No units have been manufactured.',
  availability: 'Not announced. No release date, price or ordering process.',
  os: 'Android-based ORBIT OS',
  processor: 'Flagship-class mobile processor. Final platform to be selected.',
  telephoto: 'Included in the proposed configuration. Optical zoom to be confirmed.',
  googleServices: 'Not claimed. Subject to licensing and compatibility requirements.',
};

// one model unit in the 3D scene equals this many millimetres
export const MM_PER_UNIT = 52.5;

export const STATUS_LABEL = {
  decided: 'Decided',
  proposed: 'Proposed',
  target: 'Target specification',
  tbc: 'To be confirmed',
  dev: 'Under development',
};

const row = (label, value, status) => ({ label, value, status });

export const SPEC_SECTIONS = [
  {
    id: 'design',
    title: 'Design',
    rows: [
      row('Frame', 'Titanium band (proposed material); finish to be confirmed', 'proposed'),
      row('Front', 'Glass; strengthening treatment to be confirmed', 'proposed'),
      row('Rear', 'Glass with a wireless charging zone (wireless charging to be confirmed)', 'tbc'),
      row('Side keys', 'Power key on the right; volume and action keys on the left', 'target'),
      row('Charging port', 'USB-C on the bottom edge', 'target'),
      row('Speakers', 'Earpiece at the top; main speaker grille at the bottom', 'target'),
      row('Microphones', 'Count and positions under review', 'dev'),
      row('SIM', 'eSIM; physical SIM to be confirmed', 'tbc'),
    ],
  },
  {
    id: 'dimensions',
    title: 'Dimensions (design targets)',
    rows: [
      row('Width', '78.8 mm', 'target'),
      row('Height', '160.1 mm', 'target'),
      row('Thickness', '8.6 mm', 'target'),
      row('Weight', 'To be confirmed; depends on battery and materials', 'tbc'),
    ],
  },
  {
    id: 'display',
    title: 'Display',
    rows: [
      row('Size', '6.9 inch (design target)', 'target'),
      row('Panel', 'OLED; LTPO type to be confirmed', 'proposed'),
      row('Resolution', 'To be confirmed', 'tbc'),
      row('Refresh rate', 'Adaptive; range to be confirmed', 'tbc'),
      row('Brightness', 'Not measured', 'tbc'),
      row('Colour', 'Wide colour gamut target; to be confirmed', 'tbc'),
      row('HDR', 'Format to be confirmed', 'tbc'),
      row('Protection', 'Under development; no durability claim made', 'dev'),
    ],
  },
  {
    id: 'performance',
    title: 'Processing',
    rows: [
      row('Processor', 'Licensed flagship-class mobile platform. Vendor and model to be selected.', 'tbc'),
      row('CPU', 'Core configuration to be confirmed with the platform', 'tbc'),
      row('GPU', 'To be confirmed with the platform', 'tbc'),
      row('AI processing', 'On-device AI capability to be confirmed with the platform', 'tbc'),
      row('Cooling', 'Vapour chamber over the processor (design target)', 'target'),
      row('Benchmarks', 'None run. No results published.', 'dev'),
    ],
  },
  {
    id: 'memory',
    title: 'Memory and storage',
    rows: [
      row('RAM', 'To be confirmed', 'tbc'),
      row('Storage', 'Flash storage; capacities to be confirmed', 'tbc'),
    ],
  },
  {
    id: 'cameras',
    title: 'Cameras',
    rows: [
      row('Main', 'Primary camera; sensor and stabilisation to be confirmed', 'tbc'),
      row('Ultra-wide', 'Wide-angle camera; specifications to be confirmed', 'tbc'),
      row('Telephoto', 'Included in the proposed configuration. Optical zoom to be confirmed.', 'target'),
      row('Front', 'Front camera; specifications to be confirmed', 'tbc'),
      row('Video', 'Specifications to be confirmed', 'tbc'),
      row('Image quality', 'Not tested. No sample images published.', 'dev'),
    ],
  },
  {
    id: 'battery',
    title: 'Battery and power',
    rows: [
      row('Capacity', 'To be confirmed', 'tbc'),
      row('Wired charging', 'USB-C; charging speed to be confirmed', 'tbc'),
      row('Wireless charging', 'To be confirmed', 'tbc'),
      row('Battery management', 'Charge management under development', 'dev'),
      row('Endurance', 'Not tested', 'dev'),
      row('Cell safety', 'Cell certification not yet obtained', 'dev'),
    ],
  },
  {
    id: 'connectivity',
    title: 'Connectivity',
    rows: [
      row('Wi-Fi', 'Standard to be confirmed with the platform', 'tbc'),
      row('Bluetooth', 'Version to be confirmed', 'tbc'),
      row('NFC', 'Planned; to be confirmed', 'tbc'),
      row('Positioning', 'Satellite positioning; band support to be confirmed', 'tbc'),
      row('Cellular', '5G; band support and mmWave to be confirmed', 'tbc'),
      row('USB', 'USB-C', 'target'),
    ],
  },
  {
    id: 'audio',
    title: 'Audio and haptics',
    rows: [
      row('Speakers', 'Stereo (design target)', 'target'),
      row('Microphones', 'Multiple; count under review', 'dev'),
      row('Haptics', 'Actuator type to be confirmed', 'tbc'),
    ],
  },
  {
    id: 'security',
    title: 'Biometrics and security',
    rows: [
      row('Fingerprint', 'Under-display fingerprint sensor (proposed)', 'proposed'),
      row('Face unlock', 'To be confirmed', 'tbc'),
      row('Secure element', 'Dedicated hardware for keys (planned)', 'proposed'),
      row('Storage encryption', 'Hardware-backed full-disk encryption (planned)', 'proposed'),
    ],
  },
  {
    id: 'durability',
    title: 'Durability',
    rows: [
      row('Water and dust', 'No rating claimed. Protection targets under evaluation.', 'dev'),
      row('Drop', 'Under development. Not tested.', 'dev'),
      row('Repairability', 'Service approach under development', 'dev'),
    ],
  },
  {
    id: 'software',
    title: 'Software',
    rows: [
      row('Operating system', 'Android-based ORBIT OS', 'decided'),
      row('Google services', 'Not claimed. Subject to licensing and compatibility.', 'tbc'),
      row('Update support', 'Policy to be confirmed', 'tbc'),
      row('Security patches', 'Schedule to be confirmed', 'tbc'),
    ],
  },
  {
    id: 'finishes',
    title: 'Finishes',
    rows: [
      row('Titanium', 'Colour to be confirmed. Renders are illustrative.', 'tbc'),
      row('Midnight', 'Colour to be confirmed', 'tbc'),
      row('Obsidian', 'Colour to be confirmed', 'tbc'),
      row('Cosmic Blue', 'Colour to be confirmed', 'tbc'),
      row('Arctic Silver', 'Colour to be confirmed', 'tbc'),
    ],
  },
  {
    id: 'box',
    title: 'In the box',
    rows: [
      row('Accessories', 'To be confirmed', 'tbc'),
    ],
  },
];

export function statusLabel(status) {
  return STATUS_LABEL[status] ?? status;
}
