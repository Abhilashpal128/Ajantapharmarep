export interface StoryStep {
  label: string;
}

export interface TelemetryRow {
  timeOrCode: string;
  title: string;
  detail: string;
  status: string;
  tone: 'success' | 'info' | 'warning';
}

export interface WorldCallout {
  id: string;
  anchorKey: string;
  badgeCode?: string;
  title: string;
  subtitle: string;
  offsetY?: number;
}

export interface PhoneAlert {
  appName: string;
  title: string;
  body: string;
  primaryAction: string;
  secondaryAction: string;
  confirmedLabel: string;
}

export interface PhoneFeedItem {
  title: string;
  meta: string;
  badge: string;
  badgeTone: 'green' | 'blue' | 'amber';
}

export interface ShowcaseChapter {
  id: string;
  shortLabel: string;
  iconName:
    | 'flask'
    | 'atom'
    | 'pill'
    | 'eye'
    | 'shield'
    | 'heart'
    | 'globe'
    | 'sparkles';
  stageTag: string;
  headline: string;
  description: string;
  durationMs: number;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  steps: StoryStep[];
  telemetryTitle: string;
  telemetrySubtitle: string;
  telemetryBadge: string;
  telemetryRows: TelemetryRow[];
  callouts: WorldCallout[];
  phoneAlert: PhoneAlert;
  phoneFeed: PhoneFeedItem[];
  phoneFooterTitle: string;
  phoneFooterCta: string;
}

export const SHOWCASE_CHAPTERS: ShowcaseChapter[] = [
  {
    id: 'rd-discovery',
    shortLabel: 'R&D Centre',
    iconName: 'flask',
    stageTag: 'Stage 01 • Mumbai R&D Centre',
    headline: '850+ scientists engineer a targeted molecule.',
    description:
      'Inside the 100,000 sq. ft. Ajanta Research Centre, teams formulate complex, patient-friendly dosage forms.',
    durationMs: 8500,
    cameraPos: [-11.5, 9.2, 13.5],
    lookAt: [-7.5, 1.8, -4.5],
    steps: [
      { label: 'Target molecule enters synthesis at Ajanta Research Centre.' },
      { label: 'Analytical chemists validate dissolution and stability curves.' },
      { label: 'Bio-equivalence profile passes pilot-scale validation.' },
      { label: 'Dossier queued for multi-market regulatory filing.' },
    ],
    telemetryTitle: 'R&D Lab • Formulation log',
    telemetrySubtitle: 'Mumbai Centre',
    telemetryBadge: 'HPLC Analytics',
    telemetryRows: [
      {
        timeOrCode: 'RD-402',
        title: 'Met XL Extended',
        detail: 'Cardio • Matrix',
        status: 'Validated',
        tone: 'success',
      },
      {
        timeOrCode: 'OPH-19',
        title: 'Sterile Drop Soln',
        detail: 'pH 7.1 • Clear',
        status: 'In Assay',
        tone: 'info',
      },
      {
        timeOrCode: 'DERM-8',
        title: 'Topical Emulgel',
        detail: '100k sq.ft Lab',
        status: 'Queued',
        tone: 'warning',
      },
    ],
    callouts: [
      {
        id: 'rd-1',
        anchorKey: 'rdHelix',
        badgeCode: 'R&D',
        title: '850+ Scientists • 100,000 sq.ft',
        subtitle: 'Novel & complex dosage synthesis',
      },
      {
        id: 'rd-2',
        anchorKey: 'rdLab',
        title: 'HPLC & Bio-Equivalence Active',
        subtitle: 'First-to-market formulation design',
      },
    ],
    phoneAlert: {
      appName: 'Ajanta R&D',
      title: 'Pilot Batch Dossier Ready',
      body: 'Cardiology XR-402 stability passed 99.4% assay spec at Mumbai R&D.',
      primaryAction: 'Approve Tech Transfer',
      secondaryAction: 'Hold',
      confirmedLabel: 'Transferred to Plant',
    },
    phoneFeed: [
      {
        title: 'API Purity Assay',
        meta: '99.8% chromatographic match',
        badge: 'Passed',
        badgeTone: 'green',
      },
      {
        title: 'Dissolution Profile',
        meta: '24-hour extended release curve',
        badge: 'Optimal',
        badgeTone: 'blue',
      },
      {
        title: 'ANDA Filing Pack',
        meta: 'US & Emerging Markets dossier',
        badge: 'Review',
        badgeTone: 'amber',
      },
    ],
    phoneFooterTitle: 'Ajanta Research Centre',
    phoneFooterCta: 'Inspect 850+ Scientist Pipeline',
  },
  {
    id: 'api-synthesis',
    shortLabel: 'API Plant',
    iconName: 'atom',
    stageTag: 'Stage 02 • Waluj API Synthesis',
    headline: 'Captive APIs ensure end-to-end purity.',
    description:
      'Dedicated Active Pharmaceutical Ingredient synthesis at Waluj secures quality from molecule to medicine.',
    durationMs: 8500,
    cameraPos: [3.2, 8.8, 12.8],
    lookAt: [-1.5, 2.0, -5.5],
    steps: [
      { label: 'Raw intermediates feed into stainless-steel glass-lined reactors.' },
      { label: 'Closed-loop temperature and pressure telemetry lock crystal form.' },
      { label: 'Multi-stage solvent recovery reduces environmental footprint.' },
      { label: 'Pure captive API transfers to finished formulation plants.' },
    ],
    telemetryTitle: 'Waluj API • Reactor log',
    telemetrySubtitle: 'Captive Unit',
    telemetryBadge: 'SCADA Telemetry',
    telemetryRows: [
      {
        timeOrCode: 'RX-01',
        title: 'Cardio API Batch',
        detail: '72.4°C • 1.2 bar',
        status: '99.9% Pure',
        tone: 'success',
      },
      {
        timeOrCode: 'RX-02',
        title: 'Ophthalmic Active',
        detail: 'Nitrogen Blanket',
        status: 'Synthesizing',
        tone: 'info',
      },
      {
        timeOrCode: 'SR-04',
        title: 'Solvent Recovery',
        detail: 'Closed Loop',
        status: '94% Yield',
        tone: 'success',
      },
    ],
    callouts: [
      {
        id: 'api-1',
        anchorKey: 'apiReactor',
        badgeCode: 'API',
        title: 'Waluj Captive API Facility',
        subtitle: '99.9% purity • Closed-loop synthesis',
      },
      {
        id: 'api-2',
        anchorKey: 'apiPipes',
        title: 'Automated Reagent Transfer',
        subtitle: 'Zero-contamination manifold',
      },
    ],
    phoneAlert: {
      appName: 'Waluj SCADA',
      title: 'Crystallization Complete',
      body: 'Reactor RX-01 completed polymorphism check. Ready for micronization.',
      primaryAction: 'Release API Lot',
      secondaryAction: 'Re-Sample',
      confirmedLabel: 'Lot Released to Line',
    },
    phoneFeed: [
      {
        title: 'Particle Size D90',
        meta: '12.4 µm laser diffraction',
        badge: 'In Spec',
        badgeTone: 'green',
      },
      {
        title: 'Residual Solvents',
        meta: 'Below ICH Q3C thresholds',
        badge: 'Verified',
        badgeTone: 'green',
      },
      {
        title: 'Captive Dispatch',
        meta: 'Paithan & Dahej allocation',
        badge: 'Scheduled',
        badgeTone: 'blue',
      },
    ],
    phoneFooterTitle: 'Backward Integration',
    phoneFooterCta: '1 Dedicated Captive API Plant',
  },
  {
    id: 'formulation-line',
    shortLabel: 'Formulation',
    iconName: 'pill',
    stageTag: 'Stage 03 • Automated Formulation',
    headline: 'Precision compression at scale.',
    description:
      'High-speed rotary presses and robotic pick-and-place lines transform APIs into tablets, capsules, and suspensions.',
    durationMs: 8500,
    cameraPos: [9.8, 7.6, 11.2],
    lookAt: [5.5, 1.5, -2.5],
    steps: [
      { label: 'Granules flow into high-speed bilayer tablet compression.' },
      { label: 'Robotic arm transfers blister trays along cleanroom conveyor.' },
      { label: 'Film coating applies uniform moisture-barrier protection.' },
      { label: 'Inline weight-check rejects any sub-micron variance.' },
    ],
    telemetryTitle: 'Formulation • Line 04',
    telemetrySubtitle: 'High-Speed Bay',
    telemetryBadge: 'MES Automation',
    telemetryRows: [
      {
        timeOrCode: 'TAB-92',
        title: 'Met XL 50mg',
        detail: '240,000 tabs/hr',
        status: 'Running',
        tone: 'success',
      },
      {
        timeOrCode: 'CAP-14',
        title: 'Two-Tone Capsule',
        detail: '±0.4% weight',
        status: 'Coating',
        tone: 'info',
      },
      {
        timeOrCode: 'SUS-07',
        title: 'Oral Suspension',
        detail: 'Viscosity OK',
        status: 'Filling',
        tone: 'info',
      },
    ],
    callouts: [
      {
        id: 'form-1',
        anchorKey: 'conveyorRobot',
        badgeCode: 'MES',
        title: 'Robotic Blister Handling',
        subtitle: 'Zero-touch automated line',
      },
      {
        id: 'form-2',
        anchorKey: 'tabletStream',
        title: '6 Formulation Facilities',
        subtitle: 'Tablets, capsules, liquids & jellies',
      },
    ],
    phoneAlert: {
      appName: 'Ajanta MES',
      title: 'Batch #AJ-8841 Running',
      body: 'Line 04 producing Extended-Release tablets at 99.97% yield.',
      primaryAction: 'Acknowledge Run',
      secondaryAction: 'Inspect Sensor',
      confirmedLabel: 'Run Monitored Live',
    },
    phoneFeed: [
      {
        title: 'Compression Force',
        meta: '18.2 kN uniform across dies',
        badge: 'Nominal',
        badgeTone: 'green',
      },
      {
        title: 'Cleanroom Class',
        meta: 'ISO-8 positive pressure differential',
        badge: 'Locked',
        badgeTone: 'blue',
      },
      {
        title: 'Blister Serialization',
        meta: '2D GS1 track-and-trace active',
        badge: 'Active',
        badgeTone: 'green',
      },
    ],
    phoneFooterTitle: '6 Formulation Plants',
    phoneFooterCta: 'View Dosage Capabilities',
  },
  {
    id: 'sterile-ophthalmic',
    shortLabel: 'Sterile Ops',
    iconName: 'eye',
    stageTag: 'Stage 04 • Guwahati Sterile Suite',
    headline: 'Aseptic eye-care built under laminar air.',
    description:
      'Specialized ophthalmic suites produce sterile eye drops, ointments, and topical therapies with zero human touch.',
    durationMs: 8500,
    cameraPos: [12.5, 7.8, 3.8],
    lookAt: [7.2, 1.5, 3.8],
    steps: [
      { label: 'Blow-fill-seal sterile vials enter ISO-5 laminar airflow hood.' },
      { label: 'UV sterilization sweep validates container surface sterility.' },
      { label: 'Micro-dosing nozzles fill preservative-safe ophthalmic drops.' },
      { label: 'Optical vision cameras verify cap torque and meniscus.' },
    ],
    telemetryTitle: 'Guwahati • Sterile suite',
    telemetrySubtitle: 'Ophthalmic Wing',
    telemetryBadge: 'ISO-5 Aseptic',
    telemetryRows: [
      {
        timeOrCode: 'UV-01',
        title: 'Sterile Eye Drop',
        detail: '0.22 µm Filtered',
        status: 'Sterile',
        tone: 'success',
      },
      {
        timeOrCode: 'LAM-05',
        title: 'Laminar Airflow',
        detail: '0.45 m/s steady',
        status: 'ISO-5 OK',
        tone: 'success',
      },
      {
        timeOrCode: 'VIS-09',
        title: 'Optical Inspection',
        detail: '100% camera check',
        status: 'Scanning',
        tone: 'info',
      },
    ],
    callouts: [
      {
        id: 'sterile-1',
        anchorKey: 'sterileDome',
        badgeCode: 'ISO-5',
        title: 'Aseptic Ophthalmic Line',
        subtitle: 'UV-swept sterile filling carousel',
      },
      {
        id: 'sterile-2',
        anchorKey: 'eyeDropTray',
        title: 'Ophthalmology Leadership',
        subtitle: 'Sterile drops, gels & ointments',
      },
    ],
    phoneAlert: {
      appName: 'Aseptic Guard',
      title: 'Media Fill Validation Passed',
      body: 'Guwahati Ophthalmic Suite cleared 0 particulate counts across 12h shift.',
      primaryAction: 'Sign Sterility Log',
      secondaryAction: 'Audit Air',
      confirmedLabel: 'Sterility Signed',
    },
    phoneFeed: [
      {
        title: 'Particulate Count',
        meta: '0 particles ≥ 5.0 µm detected',
        badge: 'Clear',
        badgeTone: 'green',
      },
      {
        title: 'Dropper Nozzle Seal',
        meta: 'Tamper-evident torque verified',
        badge: 'Passed',
        badgeTone: 'green',
      },
      {
        title: 'Topical Ointment Bay',
        meta: 'Guwahati multi-dosage wing',
        badge: 'Running',
        badgeTone: 'blue',
      },
    ],
    phoneFooterTitle: 'Specialty Ophthalmology',
    phoneFooterCta: 'Explore Eye-Care Portfolio',
  },
  {
    id: 'quality-fda',
    shortLabel: 'US FDA QC',
    iconName: 'shield',
    stageTag: 'Stage 05 • Dahej & Paithan QA',
    headline: 'Every batch clears stringent global standards.',
    description:
      'US FDA and WHO-approved facilities at Dahej and Paithan run automated laser inspection and electronic batch release.',
    durationMs: 8500,
    cameraPos: [3.2, 8.2, 13.5],
    lookAt: [0.0, 1.4, 4.5],
    steps: [
      { label: 'Finished cartons enter the automated laser QA inspection bay.' },
      { label: '21 CFR Part 11 electronic records audit every critical parameter.' },
      { label: 'Quality Director signs off US FDA & WHO-GMP compliance release.' },
      { label: 'Security bay doors lift for cold-chain dispatch.' },
    ],
    telemetryTitle: 'Paithan & Dahej • QA Gate',
    telemetrySubtitle: 'US FDA / WHO',
    telemetryBadge: 'Batch Release',
    telemetryRows: [
      {
        timeOrCode: 'FDA-77',
        title: 'US Generics Lot',
        detail: 'Dahej Plant',
        status: 'Approved',
        tone: 'success',
      },
      {
        timeOrCode: 'WHO-31',
        title: 'Antimalarial Pack',
        detail: 'Paithan Plant',
        status: 'Released',
        tone: 'success',
      },
      {
        timeOrCode: 'QA-21',
        title: '21 CFR Part 11',
        detail: 'Audit Trail',
        status: 'Locked',
        tone: 'info',
      },
    ],
    callouts: [
      {
        id: 'qc-1',
        anchorKey: 'qcGantry',
        badgeCode: 'FDA',
        title: 'US FDA & WHO-GMP Approved',
        subtitle: 'Paithan & Dahej flagship plants',
      },
      {
        id: 'qc-2',
        anchorKey: 'qcGate',
        title: 'Electronic Batch Clearance',
        subtitle: '100% serialized audit trail',
      },
    ],
    phoneAlert: {
      appName: 'Ajanta QA',
      title: 'Batch Release Requested',
      body: 'Lot #DHJ-2026-91 passed 42 analytical tests. Approve for export?',
      primaryAction: 'Approve Release',
      secondaryAction: 'Hold Lot',
      confirmedLabel: 'Cleared for Dispatch',
    },
    phoneFeed: [
      {
        title: 'Dahej Facility',
        meta: 'US FDA & WHO inspected',
        badge: 'Compliant',
        badgeTone: 'green',
      },
      {
        title: 'Paithan Facility',
        meta: 'Tablets, capsules & oral suspensions',
        badge: 'Compliant',
        badgeTone: 'green',
      },
      {
        title: 'eBMR Sign-Off',
        meta: 'Zero deviations logged',
        badge: 'Verified',
        badgeTone: 'blue',
      },
    ],
    phoneFooterTitle: '1,400+ Global Registrations',
    phoneFooterCta: 'View Quality Standards',
  },
  {
    id: 'specialty-therapies',
    shortLabel: 'Therapies',
    iconName: 'heart',
    stageTag: 'Stage 06 • Therapeutic Leadership',
    headline: 'Differentiated medicines across key specialties.',
    description:
      'Focused leadership in Cardiology, Ophthalmology, Dermatology, Pain Management, and WHO-prequalified treatments.',
    durationMs: 8500,
    cameraPos: [-11.5, 8.0, 12.2],
    lookAt: [-6.8, 1.8, 4.2],
    steps: [
      { label: 'Cardiology leads with Met XL and first-to-market chronic care.' },
      { label: 'Ophthalmology delivers sterile drops and vision therapies.' },
      { label: 'Dermatology & Pain Management expand patient compliance.' },
      { label: 'Nephrology, Gynaecology & Antimalarials broaden global care.' },
    ],
    telemetryTitle: 'Portfolio • Core specialties',
    telemetrySubtitle: 'India & EM',
    telemetryBadge: 'Therapy Mix',
    telemetryRows: [
      {
        timeOrCode: 'CARD',
        title: 'Cardiology',
        detail: 'Met XL • Chronic',
        status: 'Flagship',
        tone: 'success',
      },
      {
        timeOrCode: 'OPHT',
        title: 'Ophthalmology',
        detail: 'Sterile Drops',
        status: 'Leader',
        tone: 'info',
      },
      {
        timeOrCode: 'DERM',
        title: 'Derma & Pain',
        detail: 'Topicals & Oral',
        status: 'High Growth',
        tone: 'success',
      },
    ],
    callouts: [
      {
        id: 'ther-1',
        anchorKey: 'heartPillar',
        badgeCode: 'RX',
        title: 'Cardiology & Met XL',
        subtitle: 'Chronic care market leadership',
      },
      {
        id: 'ther-2',
        anchorKey: 'eyePillar',
        title: 'Ophthalmology • Derma • Pain',
        subtitle: 'First-to-market specialty molecules',
      },
    ],
    phoneAlert: {
      appName: 'Therapy Index',
      title: 'Specialty Portfolio Spotlight',
      body: '65%+ India branded business focused on chronic & specialty care.',
      primaryAction: 'Explore Molecules',
      secondaryAction: 'Compare',
      confirmedLabel: 'Portfolio Highlighted',
    },
    phoneFeed: [
      {
        title: 'Cardiology & Diabetes',
        meta: 'Extended-release compliance focus',
        badge: 'Core #1',
        badgeTone: 'green',
      },
      {
        title: 'Ophthalmology & Derma',
        meta: 'High-barrier topical & sterile formulations',
        badge: 'Core #2',
        badgeTone: 'blue',
      },
      {
        title: 'Anti-Malarials (EM)',
        meta: 'WHO-prequalified global supply',
        badge: 'Impact',
        badgeTone: 'green',
      },
    ],
    phoneFooterTitle: 'Specialty First Strategy',
    phoneFooterCta: 'Browse Therapeutic Areas',
  },
  {
    id: 'global-supply',
    shortLabel: 'Global Supply',
    iconName: 'globe',
    stageTag: 'Stage 07 • 34+ Countries Network',
    headline: 'Cold-chain precision from India to the world.',
    description:
      'Branded generics across Asia & Africa paired with select US generics reach clinicians across 34+ countries.',
    durationMs: 8500,
    cameraPos: [6.5, 10.5, 16.5],
    lookAt: [1.2, 2.2, 7.2],
    steps: [
      { label: 'Temperature-monitored transport departs campus dispatch gate.' },
      { label: 'Air-cargo hub routes US generics to Ajanta Pharma USA Inc.' },
      { label: 'Branded generics reach Africa, SE Asia, Central Asia & Middle East.' },
      { label: 'Real-time IoT loggers confirm 15–25°C integrity on arrival.' },
    ],
    telemetryTitle: 'Logistics • Global dispatch',
    telemetrySubtitle: '34+ Countries',
    telemetryBadge: 'Cold Chain',
    telemetryRows: [
      {
        timeOrCode: 'USA',
        title: 'Ajanta USA Inc.',
        detail: 'Select Generics',
        status: 'En Route',
        tone: 'info',
      },
      {
        timeOrCode: 'AFR',
        title: 'Africa & EM',
        detail: 'Branded + Institutional',
        status: 'Delivered',
        tone: 'success',
      },
      {
        timeOrCode: 'ASIA',
        title: 'SE & Central Asia',
        detail: '19.4°C Controlled',
        status: 'On Time',
        tone: 'success',
      },
    ],
    callouts: [
      {
        id: 'glob-1',
        anchorKey: 'cargoTruck',
        badgeCode: 'LOG',
        title: 'Temp-Controlled Dispatch',
        subtitle: '15–25°C IoT validated transit',
      },
      {
        id: 'glob-2',
        anchorKey: 'globeHub',
        title: '34+ Countries Served',
        subtitle: 'India • USA • Africa • Asia • Middle East',
      },
    ],
    phoneAlert: {
      appName: 'Global Track',
      title: 'Flight AJ-340 Airborne',
      body: 'Export consignment cleared Mumbai customs bound for US & East Africa.',
      primaryAction: 'Track Shipment',
      secondaryAction: 'Docs',
      confirmedLabel: 'Live Telemetry Pinned',
    },
    phoneFeed: [
      {
        title: 'India Branded Generics',
        meta: 'Pan-India specialty field force',
        badge: 'Active',
        badgeTone: 'green',
      },
      {
        title: 'Emerging Markets',
        meta: '30+ nationalities driving growth',
        badge: 'Expanding',
        badgeTone: 'blue',
      },
      {
        title: 'United States',
        meta: 'Niche ANDA generics portfolio',
        badge: 'US FDA',
        badgeTone: 'green',
      },
    ],
    phoneFooterTitle: '₹5,400+ Cr Annual Revenue',
    phoneFooterCta: 'Explore Global Footprint',
  },
  {
    id: 'patient-impact',
    shortLabel: 'Impact',
    iconName: 'sparkles',
    stageTag: 'Stage 08 • Since 1973',
    headline: 'Not just medicines — a means to improve lives.',
    description:
      '13,000+ dedicated people across 30+ nationalities united by Empathy, Innovation, and Technology.',
    durationMs: 9000,
    cameraPos: [0.0, 16.5, 22.0],
    lookAt: [0.0, 1.2, 0.5],
    steps: [
      { label: '7 Indian manufacturing plants operate in synchronized precision.' },
      { label: '850+ scientists continuously advance patient-centric formulations.' },
      { label: '13,000+ team members serve healthcare partners in 34+ countries.' },
      { label: 'Over ₹5,400 Cr revenue reinvested into enduring healthcare value.' },
    ],
    telemetryTitle: 'Ajanta Pharma • Overview',
    telemetrySubtitle: 'Est. 1973',
    telemetryBadge: 'Global Impact',
    telemetryRows: [
      {
        timeOrCode: '1973',
        title: 'Mumbai HQ',
        detail: '50+ Years Heritage',
        status: 'Growing',
        tone: 'success',
      },
      {
        timeOrCode: '13K+',
        title: 'Global Workforce',
        detail: '30+ Nationalities',
        status: 'United',
        tone: 'info',
      },
      {
        timeOrCode: '7+1',
        title: 'Plants & R&D',
        detail: '6 Form + 1 API + R&D',
        status: 'Active',
        tone: 'success',
      },
    ],
    callouts: [
      {
        id: 'imp-1',
        anchorKey: 'rdHelix',
        title: 'Mumbai R&D Centre',
        subtitle: '850+ Scientists',
      },
      {
        id: 'imp-2',
        anchorKey: 'qcGantry',
        title: '7 Manufacturing Plants',
        subtitle: 'US FDA & WHO-GMP',
      },
      {
        id: 'imp-3',
        anchorKey: 'globeHub',
        title: '34+ Countries • 13,000+ People',
        subtitle: 'Empathy • Innovation • Technology',
      },
    ],
    phoneAlert: {
      appName: 'Ajanta Impact',
      title: 'Serving Global Healthcare',
      body: 'Every tablet, drop, and molecule built to improve patient lives.',
      primaryAction: 'Replay 3D Story',
      secondaryAction: 'Plants',
      confirmedLabel: 'Replaying Showcase',
    },
    phoneFeed: [
      {
        title: 'Revenue Milestone',
        meta: '₹5,400+ Cr • ₹1,000+ Cr Net Profit',
        badge: 'FY26',
        badgeTone: 'green',
      },
      {
        title: 'Product Registrations',
        meta: '1,400+ global registrations active',
        badge: 'Global',
        badgeTone: 'blue',
      },
      {
        title: 'Core Purpose',
        meta: 'Empathy, Innovation & Technology',
        badge: 'Since 1973',
        badgeTone: 'green',
      },
    ],
    phoneFooterTitle: 'Ajanta Pharma Limited',
    phoneFooterCta: 'Explore Full Company Profile',
  },
];

export interface PlantInfo {
  name: string;
  location: string;
  type: 'Finished Formulations' | 'API Manufacturing' | 'R&D Centre';
  approvals: string[];
  dosageForms: string;
  highlight: string;
}

export const AJANTA_FACILITIES: PlantInfo[] = [
  {
    name: 'Ajanta Research Centre',
    location: 'Mumbai, Maharashtra',
    type: 'R&D Centre',
    approvals: ['100,000 sq. ft.', '850+ Scientists'],
    dosageForms: 'Complex Generics, XR Tablets, Sterile Drops, Inhalers, API Lab',
    highlight: 'Flagship innovation hub driving first-to-market differentiated products.',
  },
  {
    name: 'Dahej Formulation Plant',
    location: 'Dahej, Gujarat',
    type: 'Finished Formulations',
    approvals: ['US FDA', 'WHO-GMP'],
    dosageForms: 'Tablets, Capsules, Oral Suspensions',
    highlight: 'High-capacity export plant serving US and global regulated markets.',
  },
  {
    name: 'Paithan Formulation Plant',
    location: 'Paithan (Aurangabad), Maharashtra',
    type: 'Finished Formulations',
    approvals: ['US FDA', 'WHO-GMP'],
    dosageForms: 'Tablets, Capsules, Oral Suspensions',
    highlight: 'Flagship regulated facility with automated QA and packaging suites.',
  },
  {
    name: 'Guwahati Plant',
    location: 'Guwahati, Assam',
    type: 'Finished Formulations',
    approvals: ['WHO-GMP', 'ISO-5 Sterile'],
    dosageForms: 'Tablets, Capsules, Ointments, Jellies, Sterile Eye Drops',
    highlight: 'Multi-dosage facility housing sterile ophthalmic & topical production.',
  },
  {
    name: 'Pithampur Plant',
    location: 'Pithampur, Madhya Pradesh',
    type: 'Finished Formulations',
    approvals: ['WHO-GMP'],
    dosageForms: 'Tablets, Capsules, Oral Liquids',
    highlight: 'Scalable oral solid and liquid dosage manufacturing hub.',
  },
  {
    name: 'Chitegaon Plant',
    location: 'Chitegaon (Aurangabad), Maharashtra',
    type: 'Finished Formulations',
    approvals: ['cGMP'],
    dosageForms: 'Tablets, Capsules, Oral Suspensions, Jellies',
    highlight: 'Specialized patient-friendly jelly & oral formulation production.',
  },
  {
    name: 'Chikalthana Plant',
    location: 'Chikalthana (Aurangabad), Maharashtra',
    type: 'Finished Formulations',
    approvals: ['cGMP'],
    dosageForms: 'Oral Liquids & Capsules',
    highlight: 'Dedicated liquid and capsule unit serving domestic and emerging markets.',
  },
  {
    name: 'Waluj API Facility',
    location: 'Waluj (Aurangabad), Maharashtra',
    type: 'API Manufacturing',
    approvals: ['Captive API', 'ICH Q7'],
    dosageForms: 'Active Pharmaceutical Ingredients (APIs)',
    highlight: 'Backward-integrated API synthesis ensuring supply chain resilience.',
  },
];

export const THERAPEUTIC_AREAS = [
  {
    name: 'Cardiology',
    flagship: 'Met XL & Chronic Care',
    market: 'India & Global',
    description:
      'Leading cardiovascular therapies featuring extended-release technology designed for once-daily patient adherence.',
    color: '#ef4444',
  },
  {
    name: 'Ophthalmology',
    flagship: 'Sterile Eye Drops & Gels',
    market: 'India Specialty Leader',
    description:
      'Preservative-conscious sterile eye drops, suspensions, and ophthalmic ointments manufactured in ISO-5 suites.',
    color: '#0ea5e9',
  },
  {
    name: 'Dermatology',
    flagship: 'Creams, Lotions & Emulgels',
    market: 'India & Emerging Markets',
    description:
      'High-absorption topical formulations tailored for dermatological comfort and clinical efficacy.',
    color: '#8b5cf6',
  },
  {
    name: 'Pain Management',
    flagship: 'Targeted Analgesics',
    market: 'India & Asia',
    description:
      'Fast-acting and sustained-release formulations addressing acute and chronic musculoskeletal pain.',
    color: '#f59e0b',
  },
  {
    name: 'Anti-Malarials & EM',
    flagship: 'WHO-Prequalified Generics',
    market: 'Africa & Institutional',
    description:
      'Life-saving antimalarial, antibiotic, and respiratory formulations trusted across emerging markets.',
    color: '#10b981',
  },
  {
    name: 'Nephrology & Gynaecology',
    flagship: 'Expanding Specialty Care',
    market: 'India Growth Pillars',
    description:
      'Emerging therapeutic segments extending Ajanta’s differentiated specialty model into high-need clinical areas.',
    color: '#1446a0',
  },
];

export const KEY_METRICS = [
  { value: '1973', label: 'Founded in Mumbai', sub: '50+ years of pharmaceutical trust' },
  { value: '34+', label: 'Countries Served', sub: 'India, USA, Africa, Asia & Middle East' },
  { value: '7', label: 'Manufacturing Plants', sub: '6 Formulations + 1 Captive API' },
  { value: '850+', label: 'R&D Scientists', sub: '100,000 sq. ft. Mumbai Research Centre' },
  { value: '13,000+', label: 'Global Employees', sub: 'Representing 30+ nationalities' },
  { value: '1,400+', label: 'Product Registrations', sub: 'Backed by US FDA & WHO approvals' },
];
