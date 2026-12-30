// Comparison data. Both columns are ORBIT ONE configurations under consideration, not measured products.
// No competing device is named or compared. Values marked tbc or target are not confirmed.
export const CONFIGS = {
  a: { name: 'Proposed configuration', note: 'Includes a telephoto camera (target).' },
  b: { name: 'Alternative without telephoto', note: 'Drops the telephoto camera. This option is not decided.' },
};

export const COMPARE_ROWS = [
  { label: 'Telephoto camera', a: { value: 'Included. Optical zoom to be confirmed.', status: 'target' }, b: { value: 'Not included', status: 'tbc' } },
  { label: 'Main and ultra-wide cameras', a: { value: 'Specifications to be confirmed', status: 'tbc' }, b: { value: 'Specifications to be confirmed', status: 'tbc' } },
  { label: 'Rear camera module', a: { value: 'Three lenses in one raised module', status: 'target' }, b: { value: 'Two lenses; module size to be confirmed', status: 'tbc' } },
  { label: 'Display', a: { value: '6.9 inch OLED (design target)', status: 'target' }, b: { value: '6.9 inch OLED (design target)', status: 'target' } },
  { label: 'Thickness', a: { value: '8.6 mm (design target)', status: 'target' }, b: { value: 'To be confirmed; may change with a smaller module', status: 'tbc' } },
  { label: 'Processor', a: { value: 'Platform to be selected', status: 'tbc' }, b: { value: 'Platform to be selected', status: 'tbc' } },
  { label: 'Battery', a: { value: 'To be confirmed', status: 'tbc' }, b: { value: 'To be confirmed', status: 'tbc' } },
  { label: 'Operating system', a: { value: 'Android-based ORBIT OS', status: 'decided' }, b: { value: 'Android-based ORBIT OS', status: 'decided' } },
];