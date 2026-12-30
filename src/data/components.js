// ORBIT ONE internal and external components. Positions and purposes are design targets.
// Status: proposed, target, tbc (to be confirmed) or dev (under development).
// No component here has been tested or verified.
export const COMPONENTS = [
  { id: 'display', no: 1, name: 'Display assembly', position: 'Front face, covering the full front', purpose: 'Shows the screen and receives touch input.', note: 'Panel type and touch layer to be confirmed with the supplier.', status: 'proposed' },
  { id: 'frontGlass', no: 2, name: 'Front glass', position: 'Top layer over the display', purpose: 'Protects the display and sets the edge shape.', note: 'Strengthening treatment and durability not tested.', status: 'proposed' },
  { id: 'rearGlass', no: 3, name: 'Rear glass', position: 'Back of the phone, under the frame', purpose: 'Covers the back and passes wireless charging through.', note: 'Wireless charging zone is to be confirmed.', status: 'tbc' },
  { id: 'frame', no: 4, name: 'Titanium frame', position: 'Outer band around the edge', purpose: 'Structure and antenna sections.', note: 'Segment layout under engineering review.', status: 'proposed' },
  { id: 'cameraHousing', no: 5, name: 'Camera housing', position: 'Rear, top left, raised from the back', purpose: 'Holds the rear lenses in one module.', note: 'Module height limits the thickness budget.', status: 'target' },
  { id: 'mainSensor', no: 6, name: 'Main camera sensor', position: 'Inside the camera housing', purpose: 'Captures the primary image.', note: 'Sensor size and stabilisation to be confirmed.', status: 'tbc' },
  { id: 'ultraWide', no: 7, name: 'Ultra-wide camera', position: 'Inside the camera housing', purpose: 'Wide-angle capture.', note: 'Specifications to be confirmed.', status: 'tbc' },
  { id: 'telephoto', no: 8, name: 'Telephoto camera', position: 'Inside the camera housing', purpose: 'Zoom capture. Included in the proposed configuration.', note: 'Optical zoom and module type not yet selected.', status: 'target' },
  { id: 'frontCamera', no: 9, name: 'Front camera', position: 'Top of the screen, in a small opening', purpose: 'Selfie and video calls.', note: 'Specifications to be confirmed.', status: 'tbc' },
  { id: 'motherboard', no: 10, name: 'Motherboard', position: 'Lower half, inside the frame', purpose: 'Carries the processor, memory, storage and radio parts.', note: 'Layout depends on the platform chosen.', status: 'dev' },
  { id: 'processor', no: 11, name: 'Processor', position: 'Motherboard, under the vapour chamber', purpose: 'Runs the operating system and apps.', note: 'Licensed platform; vendor and model to be selected.', status: 'tbc' },
  { id: 'ram', no: 12, name: 'Memory (RAM)', position: 'Motherboard, next to the processor', purpose: 'Working memory for apps and the system.', note: 'Capacity and memory type to be confirmed.', status: 'tbc' },
  { id: 'storage', no: 13, name: 'Storage', position: 'Motherboard', purpose: 'Stores the system, apps and user data.', note: 'Capacities to be confirmed.', status: 'tbc' },
  { id: 'battery', no: 14, name: 'Battery', position: 'Largest internal area, behind the display', purpose: 'Stores energy for the phone.', note: 'Capacity and cell thickness to be confirmed with suppliers.', status: 'tbc' },
  { id: 'charging', no: 15, name: 'Charging system', position: 'Bottom edge, near the USB-C port', purpose: 'Controls wired charging and battery safety.', note: 'Charging speed to be confirmed; safety validation not done.', status: 'target' },
  { id: 'cooling', no: 16, name: 'Cooling system', position: 'Over the processor', purpose: 'Spreads heat away from the processor.', note: 'Vapour chamber thickness competes with battery space.', status: 'target' },
  { id: 'speakers', no: 17, name: 'Speakers', position: 'Earpiece at the top; main grille at the bottom', purpose: 'Stereo sound and calls.', note: 'Speaker modules to be selected.', status: 'target' },
  { id: 'microphones', no: 18, name: 'Microphones', position: 'Top edge and bottom edge', purpose: 'Voice capture, calls and noise reduction.', note: 'Count and positions under review.', status: 'dev' },
  { id: 'antennas', no: 19, name: 'Antennas', position: 'Frame segments at the top and bottom corners', purpose: 'Cellular, Wi-Fi, Bluetooth and positioning.', note: 'Needs RF simulation and testing. Camera bump and battery reduce space.', status: 'dev' },
  { id: 'usbc', no: 20, name: 'USB-C port', position: 'Bottom edge, centre', purpose: 'Charging and data.', note: 'Port type is set; data speed to be confirmed.', status: 'target' },
  { id: 'buttons', no: 21, name: 'Side buttons', position: 'Power on the right; volume and action on the left', purpose: 'Power, volume and the action key.', note: 'Key travel and material to be confirmed.', status: 'target' },
  { id: 'fingerprint', no: 22, name: 'Fingerprint sensor', position: 'Under the display', purpose: 'Unlocks the phone and confirms payments.', note: 'Depends on the display stack; to be tested with the panel.', status: 'proposed' },
  { id: 'biometrics', no: 23, name: 'Other biometric sensors', position: 'Front, near the front camera', purpose: 'Face unlock, if included.', note: 'Not decided.', status: 'tbc' },
];