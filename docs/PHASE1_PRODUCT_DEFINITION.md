# ORBIT ONE: Phase 1 product definition and engineering blueprint

Status: development project. No prototype, no manufactured units, no certifications, no supplier contracts.
Status labels used below:
- CONFIRMED: decided by the project owner.
- TARGET: proposed value, to be validated by component datasheets and engineering.
- OPEN: decision still needed.
- VERIFY: an external fact that must be checked against a current source before it is published.

## 1. Confirmed decisions (CONFIRMED)
- Product: ORBIT ONE. Brand: ORBIT. Category: premium flagship smartphone.
- Operating system: Android-based ORBIT OS.
- Product philosophy: balanced flagship (no single extreme spec as the headline).
- Industrial design: original. No copying of another manufacturer's design.
- Slogan: BEYOND THE ORDINARY. Secondary: ENGINEERED FOR WHAT'S NEXT.
- Prefer an existing mobile platform over a custom processor (CONFIRMED as direction).

## 2. Open decisions (OPEN)
1. Telephoto: included in the first model or not.
2. Processor route: a licensed flagship mobile platform bought as a chip, or a reference design built with an original design house (ODM). This is the largest commercial decision.
3. Google services: ship with Google Mobile Services (Play Store, Play services), or ship an open Android build without them. Shipping with GMS needs a licence from Google and a compatibility certification.
4. Target market and regions. Radio and charging rules depend on this.
5. Target price tier and launch volume. Not yet defined.
6. Storage options (256 GB and 512 GB are targets only).
7. eSIM only, or physical SIM too.
8. 5G mmWave: included or sub-6 GHz only.
9. Launch timing. No date is set and none should be published yet.

## 3. Product requirements document (PRD)

### 3.1 Target customer and positioning
- A buyer who wants a premium phone that is not the most expensive option in its category.
- Positioning: a balanced flagship with a distinct design, a clean software experience, and a long support commitment (length not yet set).
- Differentiators (all TARGET until the features are proven):
  - Original industrial design with a recognisable camera module and frame profile.
  - A clean ORBIT OS layer on Android with a documented privacy dashboard.
  - A published software support policy (length OPEN).

### 3.2 Requirements by area
| Area | Requirement | Status |
|---|---|---|
| Size | 78.8 × 160.1 × 8.6 mm, 215 g | TARGET |
| Display | 6.9 in LTPO OLED, 2868 × 1320, 1 to 120 Hz adaptive | TARGET |
| Display | Peak brightness and HDR format to be measured | OPEN |
| Processor | Flagship-class mobile platform, 8 CPU cores | TARGET |
| Memory | 12 GB LPDDR5X | TARGET |
| Storage | 256 GB and 512 GB, UFS flash | TARGET |
| Cameras | 50 MP main, 12 MP ultra-wide, 12 MP front | TARGET |
| Cameras | Telephoto 10 MP 3× optical | OPEN |
| Video | Up to 4K at 60 fps | TARGET |
| Battery | 5000 mAh cell capacity | TARGET |
| Charging | 45 W wired, USB-C | TARGET |
| Charging | Wireless charging, 15 W | OPEN |
| Connectivity | Wi-Fi 7, Bluetooth 5.4, NFC, dual-frequency GNSS, 5G sub-6 GHz | TARGET |
| Audio | Stereo speakers, three microphones | TARGET |
| Security | Secure element, hardware-backed full-disk encryption | TARGET |
| Biometrics | Under-display fingerprint sensor | TARGET |
| Durability | IP68 target, drop target | TARGET, untested |
| Software | Android-based ORBIT OS, update policy | OPEN |

Every TARGET must be validated before public use. Each one needs a datasheet from the component supplier.

### 3.3 Things this document does not claim
- No certification, no IP rating, no drop rating.
- No benchmark, battery endurance, or camera image quality result.
- No price, release date, warranty terms, or support length.

## 4. Hardware architecture

### 4.1 Processor
- Options: a licensed flagship mobile platform from an established vendor, bought as a chip. This gives the fastest route to a working phone, plus the vendor's drivers, camera image pipeline, modem, and Android board support.
- Alternative: an ODM reference design, where a design house supplies the board layout and firmware base and ORBIT adds the design and software.
- Not recommended for a first model: designing an original mobile SoC. It needs years of silicon work and is outside a first product programme.
- Dependency: the chip choice fixes the modem bands, camera pipeline, memory generation, and charging path. Those cannot be chosen independently.
- VERIFY: current generation availability, supply lead times, and which vendors sell to small brands.

### 4.2 Display
- LTPO OLED panel, 6.9 in. Panel suppliers sell to small brands only in volume. A minimum order quantity is likely to be a constraint (VERIFY).
- Under-display fingerprint sensor depends on the display stack. The sensor vendor and display must be chosen together.
- The front glass choice (ion-strengthened or other) changes the curved-edge and ink-border design.

### 4.3 Cameras
- Main: a 1/1.4 in class sensor is a target. Sensor size directly sets module height and the rear camera bump.
- Ultra-wide and front: smaller sensors, mostly limited by module height and frame space.
- Telephoto: adds a third lens and a periscope or tele module if the zoom target is optical. Decision changes the camera bump size and the internal layout.
- Image stabilisation: the main camera needs optical stabilisation for the target video spec. The module vendor sets the actual performance.

### 4.4 Memory and storage
- LPDDR5X RAM and UFS flash are current mobile standards. The platform chip must support the chosen generation.
- Storage tiers are a commercial decision, not only engineering.

### 4.5 Battery and charging
- A 5000 mAh target in an 8.6 mm body is feasible only with a thin pouch cell and a rigid, tightly packed internal layout. The cell's thickness is the limiting factor (VERIFY with cell suppliers).
- Charging: the chip, the charge IC, and the USB-C port must all support the wired target. Fast charging also raises heat and needs safety validation.
- Wireless charging: the rear coil must sit in a region without metal, which constrains the battery and the vapour chamber layout.
- Battery safety and transport need certified cells and transport testing (see regulatory list).

### 4.6 Connectivity and antennas
- Antennas are built into the titanium frame, split into segments with non-metal inserts. Each segment is a design constraint, not a free choice.
- The rear camera bump and the battery both reduce antenna space. Antenna keep-out zones must be set early.
- Modem and RF front-end: decided by the platform chip. mmWave adds extra modules and antenna space.
- Wireless standards (Wi-Fi 7, Bluetooth 5.4) depend on the chip and Wi-Fi module support.

### 4.7 Audio and sensors
- Stereo speakers: earpiece at the top, main grille at the bottom beside the USB-C port.
- Three microphones: one at the top edge, two at the bottom.
- Sensors (accelerometer, gyroscope, proximity, ambient light, magnetometer) are standard mobile parts. Their placement is tied to the display and front camera layout.
- Haptics: a linear resonant actuator. Its mass and mounting affect the internal layout.

### 4.8 Security hardware
- Secure element for keys, hardware-backed storage encryption.
- Biometric sensor and its secure path must come from the platform vendor.

### 4.9 Cooling
- A vapour chamber over the processor is the target. Its thickness competes directly with the battery and the 8.6 mm body.
- Thermal performance must be validated with real workload tests (not yet done).

### 4.10 Dependency summary
| Decision | Depends on | Affects |
|---|---|---|
| Processor platform | Modem, camera pipeline, memory, charging | Almost everything |
| Display | Fingerprint sensor, front camera, front glass | Front design, biometrics |
| Battery cell | Body thickness, wireless coil position, cooling | Size, charging, safety |
| Camera module | Telephoto decision, rear layout, stabilisation | Rear bump, battery space |
| Frame antennas | Camera bump, battery, mmWave decision | Connectivity, design |
| Vapour chamber | Processor, thickness budget | Thermal, battery space |

## 5. Industrial design
- Full detail is in docs/ORBIT_ONE_DESIGN_SPEC.md. This section summarises the decisions.
- Dimensions are the same as in src/data/productSpec.js. If they disagree, the data file wins.
- Pending model change: the 3D phone in the website uses a body thickness of 0.2 units (10.5 mm). The target is 8.6 mm, about 0.164 units, at 52.5 mm per unit. Change this before any renders are used publicly.
- The rear camera module, side keys, USB-C port, and frame segments need dimension drawings before tooling. Those drawings are Phase 3 work.

## 6. ORBIT OS architecture

### 6.1 Layers
1. Android Open Source Project (AOSP) base, a current supported release, pinned to a version.
2. Device support layer: drivers and board support from the platform vendor.
3. ORBIT system layer: launcher, system UI, settings, notification design, privacy dashboard, and ORBIT AI service.
4. Apps: a small set of ORBIT apps, plus Android's standard apps and whichever store the product ships with.

### 6.2 Google services and compatibility
- A phone sold as Android with Google apps needs a Google licence (the Google Mobile Services agreement) and certification that the device passes Google's compatibility test suite.
- An open Android build without Google services avoids the licence but removes the Play Store and most third-party app compatibility. That is a major product decision (OPEN).
- VERIFY: the current licence terms, certification steps, and any fees with Google before committing to a launch plan.

### 6.3 Updates and security
- Android security updates come from the base release. Support length is a commercial commitment and is not set.
- The ORBIT layer needs its own update and rollback process.

### 6.4 What the website simulation is
- The ORBIT LIVE and ORBIT OS pages are browser-based simulations. They are not Android, do not run on a phone, and must be labelled that way.

## 7. Regulatory and compliance checklist (preliminary, to verify)
This list is a planning checklist, not legal advice. A compliance consultant must confirm each item for each target market.
- Radio equipment: FCC (US), ISED (Canada), CE RED (EU), and other national approvals.
- Electrical safety: IEC 62368-1 or the applicable national standard.
- Battery: UN 38.3 transport testing, EU Battery Regulation requirements, cell certifications.
- Charging: EU common charger rules (USB-C for phones sold in the EU).
- Environmental: RoHS, REACH, and end-of-life (WEEE in the EU).
- Ingress protection: IEC 60529 testing if an IP rating is claimed.
- Privacy and data: GDPR and similar laws for any cloud features, AI services, and accounts.
- Trademark: a full clearance search for ORBIT in each market before public launch.

## 8. Risk register
| # | Risk | Impact | How to investigate | Phase |
|---|---|---|---|---|
| R1 | Processor platform not available to a small brand | Blocks the whole programme | Contact platform vendors and ODMs for supply terms | 2 |
| R2 | Battery cell too thick for 5000 mAh at 8.6 mm | Redesign of body | Cell supplier datasheets, mock-up stack-ups | 2 and 3 |
| R3 | Thermal limits with a thin body | Throttling, poor reviews | Thermal simulation, then prototype tests | 4 |
| R4 | Antenna performance with metal frame and bump | Weak signal | RF simulation, anechoic chamber test | 4 |
| R5 | Camera module supply and quality | Poor camera results, delays | Module vendor samples and test charts | 2 and 4 |
| R6 | Android and GMS licence and certification | Launch delay or fees | Legal and licensing review | 1 and 2 |
| R7 | Security updates and support cost | Long-term cost and trust | Support policy modelling | 1 |
| R8 | Regulatory approvals per market | Cannot sell in a market | Compliance consultant review | 2 and 7 |
| R9 | Manufacturing cost above target | Price uncompetitive | Quotes from ODM and suppliers | 2 |
| R10 | Trademark conflict with ORBIT | Rebrand or legal action | Clearance search | 1 |
| R11 | Under-display fingerprint with the chosen display | Poor unlock reliability | Sensor vendor test on the panel | 2 and 4 |
| R12 | Wireless coil and battery placement conflict | Lower charging efficiency | CAD layout review | 3 |

## 9. Project structure

## 10. Phased plan

### Phase 1: definition (this document)
- Objectives: confirm direction, list open decisions, set targets.
- Expertise: product manager, industrial designer, electronics engineer.
- Deliverables: this document, the design spec, the product data file.
- Acceptance: every decision is marked CONFIRMED, TARGET, or OPEN. No figure is shown as achieved.
- Outstanding: items in section 2.

### Phase 2: component research and platform selection
- Objectives: choose the processor platform, display, camera module, battery cell, and wireless and fingerprint parts.
- Expertise: hardware engineers, sourcing lead, procurement contact at ODM.
- Deliverables: a component shortlist with datasheets, supply terms, and a second-source note for each part.
- Dependencies: processor choice first, then everything that depends on it.
- Acceptance: each TARGET value has a datasheet reference or is changed to OPEN.

### Phase 3: industrial design freeze
- Objectives: draw the body, camera module, port, keys, antenna segments, and internal layout to the real thickness.
- Expertise: industrial designer, mechanical engineer.
- Deliverables: dimensioned drawings, CAD model, updated 3D model at 8.6 mm.
- Acceptance: one dimension set used by the drawings, the 3D model, and the website.

### Phase 4: engineering samples (EVT)
- Objectives: first working hardware, including radio, camera, power, and thermal checks.
- Expertise: electronics, RF, firmware, thermal.
- Deliverables: working samples, test logs (real results only).
- Acceptance: the radio, battery, and thermal tests run and are recorded, pass or fail.

### Phase 5: design validation (DVT)
- Objectives: test the design against targets with near-production parts.
- Deliverables: validation reports covering drop, ingress, battery, and radio.
- Acceptance: each target is marked verified or dropped, with evidence.

### Phase 6: production validation (PVT)
- Objectives: run a small production build through the supplier's line.
- Deliverables: production process records, yield data.

### Phase 7: certification and regulatory approval
- Objectives: obtain the approvals for each target market.
- Deliverables: certificates and declarations. Nothing is claimed as certified until the certificate exists.

### Phase 8: manufacturing ramp and launch
- Objectives: volume production, logistics, support, and launch.
- Deliverables: supplier agreements, support process, published support policy.
- Only after Phase 7 can the website say the product is certified or available.

## 11. Immediate next steps
1. Decide the open items in section 2, especially the processor route and Google services.
2. Ask two or three platform vendors or ODMs for supply terms for a small brand.
3. Start a trademark clearance search for ORBIT.
4. Update the 3D model thickness to 8.6 mm.
5. Keep the website labels as proposed or not decided until Phase 2 is complete.
