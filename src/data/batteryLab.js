// Battery lab data. Every demonstration is an illustration in this browser.
// No capacity, charging speed or endurance figure is claimed.
export const BATTERY_TEXT = [
  'Battery capacity is to be confirmed with cell suppliers.',
  'Battery size and cell thickness compete with the body thickness, the cooling layer and the wireless coil position.',
  'Battery endurance has not been tested. No hours-of-use figure is published.',
];

export const CHARGE_MODES = [
  { id: 'wired', name: 'Wired', status: 'target', note: 'USB-C wired charging. The charging speed is a target and is to be confirmed.' },
  { id: 'wireless', name: 'Wireless', status: 'tbc', note: 'Wireless charging is not yet decided. This is a demonstration of the idea only.' },
];

// relative drain per step, for illustration only; not hours or percentages of real use
export const USAGE = [
  { id: 'idle', name: 'Idle', drain: 1, note: 'Mostly standby. Shown as the slowest drain.' },
  { id: 'video', name: 'Video', drain: 3, note: 'Sustained screen and video decoding.' },
  { id: 'game', name: 'Gaming', drain: 5, note: 'Sustained processor and graphics work. The fastest drain shown.' },
];

export const MANAGEMENT_TEXT = [
  'Charge management is under development. Options such as adaptive charging and a charge limit are being evaluated, not confirmed.',
  'Power management will be tuned together with the processor platform, since the platform controls much of the power use.',
];

export const SAFETY_TEXT = [
  'Battery safety depends on certified cells, charge control and transport testing. None of these has been completed.',
  'Cell certification has not been obtained.',
];