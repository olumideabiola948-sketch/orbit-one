// Display lab data. Every demonstration is an illustration in this browser.
// None of it measures ORBIT ONE. No brightness, colour gamut or HDR figure is claimed.
export const COLOUR_MODES = [
  { id: 'natural', name: 'Natural', filter: 'none', note: 'Neutral preview.' },
  { id: 'vivid', name: 'Vivid', filter: 'saturate(1.35) contrast(1.05)', note: 'Stronger colour, for this preview only.' },
  { id: 'warm', name: 'Warm', filter: 'sepia(0.25) saturate(1.1)', note: 'Warmer tone, for this preview only.' },
  { id: 'cool', name: 'Cool', filter: 'hue-rotate(-12deg) saturate(1.05)', note: 'Cooler tone, for this preview only.' },
];

export const REFRESH_RATES = [30, 60, 120];

export const NOTES = {
  brightness: 'This dims a sample image on this page only. It is not a measurement of ORBIT ONE. Peak brightness has not been measured.',
  colour: 'These are filter previews, not calibrated colour profiles. The colour gamut target is to be confirmed.',
  refresh: 'Each step shows how often the picture updates. Your monitor and browser limit what you actually see, so this illustrates the principle. It does not test ORBIT ONE.',
  hdr: 'The HDR preview brightens the highlight on this page only. The HDR format for ORBIT ONE has not been decided.',
};

export const PROTECTION_TEXT = [
  'Front glass is proposed to be ion-strengthened. The treatment has not been confirmed.',
  'Scratch and drop performance have not been tested, so no durability rating is claimed.',
  'Screen protection will be decided together with the front glass supplier.',
];