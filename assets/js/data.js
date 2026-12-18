// Centralized structured content for ORENA SPACE SYSTEMS
// Note: Mission Control telemetry and editorial briefs use clearly marked demonstration/editorial labels.

export const COMPANY = {
  name: 'ORENA SPACE SYSTEMS',
  shortName: 'ORENA',
  tagline: 'Exploring. Connecting. Innovating.',
  email: 'contact@orenaspacesystems.com',
  pressEmail: 'media@orenaspacesystems.com',
  careersEmail: 'careers@orenaspacesystems.com',
  headquarters: 'Aerospace Innovation Corridor · Global Operations',
  social: {
    linkedin: 'https://www.linkedin.com',
    x: 'https://x.com',
    youtube: 'https://www.youtube.com',
  },
};

export const DIVISIONS = [
  {
    id: 'space-data-intelligence',
    code: 'DIVISION 01',
    title: 'Space Data & Intelligence',
    shortDesc: 'Transforming multi-sensor orbital observations into high-precision geospatial, maritime, and environmental intelligence.',
    description:
      'Our Space Data & Intelligence division fuses optical, synthetic aperture radar (SAR), and multi-spectral satellite observations with automated analytical pipelines—delivering timely, decision-ready intelligence across global land, ocean, and atmospheric domains.',
    image: 'assets/images/division-intelligence.webp',
    imageAlt: 'Orbital view of coastline and maritime corridor with subtle geospatial scan grid',
    href: 'divisions.html#space-data-intelligence',
    services: [
      {
        id: 'earth-observation',
        name: 'Earth Observation',
        icon: 'globe',
        summary: 'Persistent multi-spectral and high-revisit orbital imaging for infrastructure, agriculture, and terrestrial monitoring.',
        overview: 'Tasking and processing architectures engineered for rapid revisit windows, radiometric consistency, and wide-area continental mapping.',
        specs: ['Multi-spectral & Panchromatic Bands', 'Automated Orthorectification Pipeline', 'Cloud-Resilient Tasking Workflows'],
        image: 'assets/images/insight-eo.webp',
      },
      {
        id: 'satellite-imagery-analytics',
        name: 'Satellite Imagery Analytics',
        icon: 'scan-eye',
        summary: 'Automated change detection, feature extraction, and time-series fusion turning raw pixels into structured operational insight.',
        overview: 'Machine-assisted analytical models calibrated for sub-meter visual verification, spectral indexing, and anomaly detection at global scale.',
        specs: ['Time-Series Change Detection', 'Multi-Sensor Data Fusion', 'API-Ready Vector & GeoTIFF Outputs'],
        image: 'assets/images/division-intelligence.webp',
      },
      {
        id: 'maritime-intelligence',
        name: 'Maritime Intelligence',
        icon: 'compass',
        summary: 'Wide-area ocean domain awareness correlating optical/SAR detections with vessel routing and coastal activity.',
        overview: 'Designed to monitor open-ocean corridors, port congestion, dark-vessel anomalies, and offshore energy assets across all weather conditions.',
        specs: ['All-Weather Corridor Monitoring', 'Vessel Wake & Route Correlation', 'Offshore Infrastructure Watch'],
        image: 'assets/images/insight-data.webp',
      },
      {
        id: 'geospatial-intelligence',
        name: 'Geospatial Intelligence',
        icon: 'layers',
        summary: 'High-integrity spatial modeling combining elevation datasets, spectral layers, and temporal telemetry.',
        overview: 'Supports urban resilience, resource planning, logistics corridors, and critical infrastructure protection with traceable spatial accuracy.',
        specs: ['Digital Elevation Modeling', 'Corridor & Terrain Mapping', 'Enterprise GIS Integration'],
        image: 'assets/images/division-intelligence.webp',
      },
      {
        id: 'environmental-monitoring',
        name: 'Environmental Monitoring',
        icon: 'leaf',
        summary: 'Longitudinal climate, forestry, watershed, and coastal change tracking from low Earth orbit.',
        overview: 'Provides scientific, civic, and conservation teams with verified spectral baselines to track environmental shifts and coastal resilience.',
        specs: ['Vegetation & Carbon Indices', 'Coastal Erosion & Ice Tracking', 'Atmospheric & Thermal Trends'],
        image: 'assets/images/earth-horizon.webp',
      },
    ],
  },
  {
    id: 'satellite-technology',
    code: 'DIVISION 02',
    title: 'Satellite Technology',
    shortDesc: 'Designing modular spacecraft architectures, precision payloads, optical links, and resilient ground segment infrastructure.',
    description:
      'Our Satellite Technology division engineers flight-ready spacecraft buses, CubeSat platforms, electro-optical payloads, RF/optical communications, and automated ground stations built for mission reliability from integration through end-of-life.',
    image: 'assets/images/division-satellite.webp',
    imageAlt: 'Modular CubeSat spacecraft mounted inside a dark aerospace cleanroom integration rig',
    href: 'divisions.html#satellite-technology',
    services: [
      {
        id: 'satellite-engineering',
        name: 'Satellite Engineering',
        icon: 'cpu',
        summary: 'End-to-end spacecraft bus architecture, thermal/structural design, ADCS pointing, and flight software integration.',
        overview: 'Built around modular avionics, redundant power distribution, and fault-tolerant flight software verified for demanding LEO and MEO environments.',
        specs: ['High-Agility ADCS Architecture', 'Radiation-Tolerant Avionics Bus', 'Thermal & Structural Qualification'],
        image: 'assets/images/division-satellite.webp',
      },
      {
        id: 'cubesat-development',
        name: 'CubeSat Development',
        icon: 'box',
        summary: 'Rapid-cadence 3U, 6U, and 12U nanosatellite platforms tailored for technology demonstration and constellation scaling.',
        overview: 'Streamlined AIT (Assembly, Integration & Testing) workflows compress mission timelines while maintaining rigorous orbital reliability.',
        specs: ['3U / 6U / 12U Modular Frames', 'Deployable High-Efficiency Solar Arrays', 'Turnkey Launch Integration Support'],
        image: 'assets/images/division-satellite.webp',
      },
      {
        id: 'payload-systems',
        name: 'Payload Systems',
        icon: 'aperture',
        summary: 'Custom electro-optical telescopes, hyperspectral imagers, and hosted-payload interfaces engineered for mass efficiency.',
        overview: 'Precision optical baffles, stabilized focal planes, and onboard edge-processing modules that pre-filter data prior to downlink.',
        specs: ['Stabilized Optical Assemblies', 'Onboard Edge Pre-Processing', 'Standardized Payload Interfaces'],
        image: 'assets/images/insight-eo.webp',
      },
      {
        id: 'ground-station-systems',
        name: 'Ground Station Systems',
        icon: 'radar',
        summary: 'Automated S/X/Ka-band tracking antennas, mission scheduling software, and distributed ground network orchestration.',
        overview: 'High-availability dish arrays and cloud-connected baseband modems providing low-latency telemetry, tracking, and command (TT&C).',
        specs: ['Multi-Band S / X / Ka Tracking', 'Automated Pass Scheduling', 'Redundant TT&C & Payload Downlink'],
        image: 'assets/images/ground-station.webp',
      },
      {
        id: 'satellite-communication-technology',
        name: 'Satellite Communication Technology',
        icon: 'radio',
        summary: 'High-throughput RF transceivers and inter-satellite optical laser links enabling resilient orbital mesh connectivity.',
        overview: 'Designed to reduce downlink bottlenecks and bridge remote terrestrial regions with deterministic space-to-ground and cross-link throughput.',
        specs: ['Optical Inter-Satellite Link Concepts', 'Software-Defined RF Transceivers', 'Encrypted Telemetry & Command Links'],
        image: 'assets/images/insight-comms.webp',
      },
    ],
  },
];

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Earth Observation & Analytics',
    icon: 'globe',
    description: 'High-frequency orbital imaging paired with automated spectral and change-detection pipelines for global visibility.',
    href: 'solutions.html#earth-observation',
  },
  {
    number: '02',
    title: 'Satellite Systems & Payloads',
    icon: 'satellite',
    description: 'Modular spacecraft buses, CubeSat platforms, and precision optical payloads engineered for demanding orbital missions.',
    href: 'solutions.html#satellite-systems',
  },
  {
    number: '03',
    title: 'Ground Station Systems',
    icon: 'radar',
    description: 'Automated multi-band tracking stations and mission scheduling architecture connecting orbit to enterprise networks.',
    href: 'solutions.html#ground-station',
  },
  {
    number: '04',
    title: 'Space Communication Technology',
    icon: 'radio',
    description: 'Software-defined RF transceivers and optical cross-link architectures engineered for resilient orbital connectivity.',
    href: 'solutions.html#satellite-communication',
  },
  {
    number: '05',
    title: 'Geospatial Intelligence',
    icon: 'layers',
    description: 'Multi-source spatial fusion delivering maritime awareness, infrastructure monitoring, and environmental insight.',
    href: 'solutions.html#geospatial-intelligence',
  },
];

export const IMPACT_PILLARS = [
  {
    tag: 'PLANETARY STEWARDSHIP',
    title: 'Continuous Environmental Visibility',
    icon: 'leaf',
    description: 'Supporting climate researchers, coastal planners, and conservation bodies with persistent multi-spectral insight across vulnerable ecosystems.',
  },
  {
    tag: 'GLOBAL CONNECTIVITY',
    title: 'Resilient Space-to-Ground Links',
    icon: 'wifi',
    description: 'Advancing high-throughput RF and optical communication architectures that extend dependable connectivity beyond terrestrial infrastructure limits.',
  },
  {
    tag: 'MARITIME & LOGISTICS',
    title: 'Transparent Ocean Corridors',
    icon: 'anchor',
    description: 'Improving maritime safety, route awareness, and offshore asset oversight through wide-area orbital observation and sensor correlation.',
  },
  {
    tag: 'PRECISION ENGINEERING',
    title: 'Accessible Modular Spacecraft',
    icon: 'cpu',
    description: 'Lowering barriers to orbital research and dedicated missions through standardized CubeSat buses and streamlined integration workflows.',
  },
];

export const INSIGHTS = [
  {
    slug: 'future-of-earth-observation',
    title: 'The Future of Earth Observation',
    category: 'SPACE DATA & INTELLIGENCE',
    seriesLabel: 'Editorial Brief · 01',
    readTime: '5 min read',
    image: 'assets/images/insight-eo.webp',
    imageAlt: 'High-altitude orbital view of coastline and ocean currents',
    excerpt: 'How higher revisit cadences, multi-sensor fusion, and onboard edge processing are shifting Earth observation from archival imagery to continuous planetary awareness.',
    lead: 'Modern Earth observation is undergoing a structural transition: value no longer resides in capturing isolated frames, but in orchestrating persistent, calibrated multi-sensor streams.',
    sections: [
      {
        heading: 'From Periodic Captures to Persistent Context',
        body: 'Traditional imaging constellations prioritized single-pass spatial resolution over temporal frequency. Today, infrastructure operators, agricultural planners, and environmental agencies require consistent revisit intervals capable of capturing dynamic phenomena—from coastal sediment shifts to supply-chain bottlenecks—within narrow decision windows.',
      },
      {
        heading: 'Onboard Processing & Bandwidth Efficiency',
        body: 'Downlink capacity remains a defining constraint in low Earth orbit. By introducing radiation-tolerant compute modules directly alongside optical and spectral payloads, spacecraft can perform cloud masking, radiometric screening, and anomaly flagging before a single byte reaches a ground antenna.',
      },
      {
        heading: 'Multi-Modal Sensor Fusion',
        body: 'Combining optical bands with synthetic aperture radar (SAR) and thermal infrared layers removes single-sensor blind spots. At ORENA Space Systems, analytical workflows are structured to align disparate geometries into unified, analysis-ready coordinate grids.',
      },
    ],
  },
  {
    slug: 'advancing-satellite-communication',
    title: 'Advancing Satellite Communication',
    category: 'SATELLITE TECHNOLOGY',
    seriesLabel: 'Engineering Note · 02',
    readTime: '6 min read',
    image: 'assets/images/insight-comms.webp',
    imageAlt: 'Two satellites in low Earth orbit linked by an electric-blue optical laser beam',
    excerpt: 'Exploring software-defined RF payloads, multi-band ground networks, and optical inter-satellite links built for low-latency orbital connectivity.',
    lead: 'As orbital constellations grow denser and payload sensors generate orders of magnitude more raw telemetry, communication architecture has become the backbone of mission utility.',
    sections: [
      {
        heading: 'The Shift Toward Software-Defined Payloads',
        body: 'Fixed-frequency hardware limits a spacecraft to the spectrum assumptions made years before launch. Software-defined transceivers allow mission teams to reconfigure modulation schemes, bandwidth allocation, and encryption profiles dynamically in orbit.',
      },
      {
        heading: 'Optical Inter-Satellite Links',
        body: 'Free-space optical links offer narrow beam divergence, high data rates, and freedom from congested RF spectrum allocations. Pointing, acquisition, and tracking (PAT) subsystems enable satellites to relay telemetry across orbital planes until reaching an optimal ground station pass.',
      },
      {
        heading: 'Automated Ground Segment Orchestration',
        body: 'High-throughput spacecraft depend on equally responsive ground infrastructure. Automated antenna scheduling across geographically distributed S-, X-, and Ka-band stations maximizes pass contact time while maintaining strict link margins.',
      },
    ],
  },
  {
    slug: 'space-data-for-smarter-decisions',
    title: 'Space Data for Smarter Decisions',
    category: 'GEOSPATIAL ANALYTICS',
    seriesLabel: 'Systems Perspective · 03',
    readTime: '4 min read',
    image: 'assets/images/insight-data.webp',
    imageAlt: 'Night orbital view of coastlines and maritime corridors glowing beneath an electric-blue atmosphere',
    excerpt: 'Bridging orbital sensing and operational intelligence so maritime, environmental, and infrastructure teams can act with clarity.',
    lead: 'Raw satellite imagery rarely solves an operational problem on its own. Decision-makers need verified alerts, clean spatial boundaries, and confidence metrics delivered directly into existing workflows.',
    sections: [
      {
        heading: 'Closing the Last Mile Between Orbit and Operations',
        body: 'Historically, extracting insights from orbital data demanded specialized remote-sensing teams and days of manual preprocessing. Modern intelligence pipelines automate calibration, co-registration, and feature classification so domain experts can focus on action.',
      },
      {
        heading: 'Maritime & Critical Corridor Awareness',
        body: 'Across vast ocean basins and coastal chokepoints, combining wide-swath orbital passes with vessel movement context reveals patterns invisible from shore-based radar alone—supporting safer navigation, port logistics, and offshore protection.',
      },
      {
        heading: 'Traceable, Transparent Analytical Outputs',
        body: 'High-stakes operational decisions require auditability. Every analytical layer produced within ORENA workflows preserves sensor provenance, acquisition geometry, and uncertainty bounds alongside the final insight.',
      },
    ],
  },
  {
    slug: 'modular-ground-segment-orchestration',
    title: 'Modular Ground Segment Orchestration',
    category: 'GROUND SYSTEMS',
    seriesLabel: 'Architecture Brief · 04',
    readTime: '5 min read',
    image: 'assets/images/ground-station.webp',
    imageAlt: 'Modern satellite ground station parabolic antenna dishes under a starlit night sky',
    excerpt: 'Designing automated S-, X-, and Ka-band ground networks that maximize pass contact windows across multi-orbit constellations.',
    lead: 'Orbital capability only translates into mission value when ground antennas, baseband modems, and scheduling software operate as a cohesive, automated network.',
    sections: [
      {
        heading: 'Eliminating Scheduling Bottlenecks',
        body: 'As small-satellite missions proliferate across sun-synchronous and inclined orbits, manual pass allocation quickly degrades utilization. Automated conflict-resolution schedulers dynamically pair spacecraft priority windows with optimal ground node geometry.',
      },
      {
        heading: 'Multi-Band RF & Virtualized Baseband',
        body: 'Pairing agile S/X/Ka-band tracking pedestals with software-defined baseband modems allows a single ground station architecture to support diverse spacecraft payloads—reducing hardware duplication and accelerating commissioning.',
      },
      {
        heading: 'Resilient Telemetry & Command Paths',
        body: 'Redundant fiber backhaul, encrypted telecommand authentication, and deterministic pass verification ensure mission operators maintain continuous visibility across distributed global nodes.',
      },
    ],
  },
];

export const SOLUTIONS_CATALOGUE = [
  {
    id: 'earth-observation',
    category: 'Space Data & Intelligence',
    title: 'Earth Observation Solutions',
    icon: 'globe',
    image: 'assets/images/insight-eo.webp',
    tagline: 'Consistent multi-spectral orbital monitoring engineered for wide-area terrestrial visibility.',
    overview:
      'Designed for national mapping agencies, infrastructure planners, and resource managers requiring dependable revisit cadence and radiometrically calibrated imagery products.',
    capabilities: [
      'Scheduled multi-spectral and panchromatic collection planning',
      'Automated orthorectification and atmospheric correction',
      'Temporal baseline comparison for infrastructure and land-use change',
    ],
    deliverables: ['Analysis-Ready GeoTIFF Stacks', 'Change Vector Alerts', 'API Tasking & Delivery'],
  },
  {
    id: 'satellite-communication',
    category: 'Satellite Technology',
    title: 'Satellite Communication',
    icon: 'radio',
    image: 'assets/images/insight-comms.webp',
    tagline: 'High-throughput RF and optical link architectures connecting orbital assets and remote regions.',
    overview:
      'Resilient space-to-ground and inter-satellite communication subsystems built around software-defined radios, adaptive coding, and precision optical terminal concepts.',
    capabilities: [
      'S-, X-, and Ka-band software-defined transceiver integration',
      'Optical cross-link terminal architecture and link-budget engineering',
      'End-to-end encrypted TT&C command and payload telemetry paths',
    ],
    deliverables: ['Link Budget Architecture', 'SDR Payload Integration', 'Ground Modem Compatibility'],
  },
  {
    id: 'geospatial-intelligence',
    category: 'Space Data & Intelligence',
    title: 'Geospatial Intelligence',
    icon: 'layers',
    image: 'assets/images/division-intelligence.webp',
    tagline: 'Multi-layer spatial fusion transforming orbital observations into structured terrain and asset intelligence.',
    overview:
      'Integrates multi-sensor satellite feeds, elevation models, and spatial analytics to support critical infrastructure oversight, urban planning, and logistics resilience.',
    capabilities: [
      'Multi-source optical and radar co-registration pipelines',
      'Automated feature extraction for linear corridors and facilities',
      'Standards-compliant OGC and enterprise GIS integration',
    ],
    deliverables: ['Vector Feature Catalogues', 'Elevation & Terrain Layers', 'Continuous Corridor Monitoring'],
  },
  {
    id: 'maritime-intelligence',
    category: 'Space Data & Intelligence',
    title: 'Maritime Intelligence',
    icon: 'compass',
    image: 'assets/images/insight-data.webp',
    tagline: 'Wide-area ocean domain awareness across open seas, coastal straits, and offshore corridors.',
    overview:
      'Combines orbital surveillance passes with vessel routing analytics to surface dark-vessel activity, port throughput dynamics, and offshore environmental hazards.',
    capabilities: [
      'Wide-swath maritime target detection and wake analysis',
      'Corridor congestion and anchorage dwell analytics',
      'Offshore energy and subsea cable corridor monitoring',
    ],
    deliverables: ['Vessel Anomaly Feeds', 'Port Activity Summaries', 'Coastal Risk Briefings'],
  },
  {
    id: 'satellite-systems',
    category: 'Satellite Technology',
    title: 'Satellite Systems',
    icon: 'cpu',
    image: 'assets/images/division-satellite.webp',
    tagline: 'Modular spacecraft buses and CubeSat platforms tailored for precision orbital missions.',
    overview:
      'Full lifecycle spacecraft engineering covering mission concept, bus sizing, avionics integration, ADCS calibration, thermal analysis, and launch readiness.',
    capabilities: [
      '3U–12U CubeSat and micro-satellite bus engineering',
      'High-stability 3-axis attitude determination and control',
      'Environmental vibration, thermal-vacuum, and HIL verification',
    ],
    deliverables: ['Flight-Ready Spacecraft Bus', 'ICD & Verification Dossier', 'Launch Integration Support'],
  },
  {
    id: 'ground-station',
    category: 'Satellite Technology',
    title: 'Ground Station Infrastructure',
    icon: 'radar',
    image: 'assets/images/ground-station.webp',
    tagline: 'Automated multi-band antenna arrays and mission control links built for reliable pass capture.',
    overview:
      'Turnkey ground segment deployment and virtualized station networking enabling deterministic satellite contact scheduling, telemetry ingest, and command execution.',
    capabilities: [
      'Automated S/X/Ka-band tracking pedestal integration',
      'Cloud-native baseband processing and pass orchestration',
      'Redundant telemetry archiving and mission control interfaces',
    ],
    deliverables: ['Antenna Site Architecture', 'Automated Pass Scheduler', 'TT&C Network Integration'],
  },
  {
    id: 'environmental-monitoring',
    category: 'Space Data & Intelligence',
    title: 'Environmental Monitoring',
    icon: 'leaf',
    image: 'assets/images/earth-horizon.webp',
    tagline: 'Longitudinal Earth system sensing for climate resilience, forestry, and watershed protection.',
    overview:
      'Delivers calibrated spectral indices and temporal environmental baselines to help public institutions and sustainability teams monitor ecosystems at planetary scale.',
    capabilities: [
      'Forest canopy, biomass, and land-cover change tracking',
      'Coastal erosion, glacier, and inland water quality indicators',
      'Thermal anomaly and wildfire risk baseline mapping',
    ],
    deliverables: ['Spectral Time-Series Indices', 'Ecosystem Change Reports', 'Open Standards Data Exports'],
  },
];

// Real CelesTrak GP API catalog (https://celestrak.org/NORAD/elements/gp.php)
// Live GP OMM elements are fetched directly from CelesTrak in the browser and cached;
// this snapshot provides an offline fallback if CelesTrak is unreachable.
export const CELESTRAK_GP_ENDPOINT = 'https://celestrak.org/NORAD/elements/gp.php';

export const TRACKED_SPACECRAFT_META = [
  {
    noradId: 25544,
    role: 'Crewed Orbital Research Station',
    band: 'S / Ku-Band',
    swathRadiusKm: 2200,
  },
  {
    noradId: 40697,
    role: 'Copernicus Multi-Spectral Earth Observation',
    band: 'X-Band EO Downlink',
    swathRadiusKm: 1850,
  },
  {
    noradId: 39084,
    role: 'Operational Land & Coastal Imaging',
    band: 'X / S-Band',
    swathRadiusKm: 1900,
  },
  {
    noradId: 48274,
    role: 'Modular Low-Earth Orbital Station',
    band: 'S / Ka-Band',
    swathRadiusKm: 2050,
  },
  {
    noradId: 43013,
    role: 'Polar-Orbiting Environmental & Weather Sensing',
    band: 'X / Ka-Band',
    swathRadiusKm: 2400,
  },
];

export const CELESTRAK_FALLBACK_OMM = [
  {
    OBJECT_NAME: 'ISS (ZARYA)',
    OBJECT_ID: '1998-067A',
    EPOCH: '2026-12-17T12:20:24.534240',
    MEAN_MOTION: 15.49907948,
    ECCENTRICITY: 0.0006962,
    INCLINATION: 51.6314,
    RA_OF_ASC_NODE: 112.751,
    ARG_OF_PERICENTER: 138.7436,
    MEAN_ANOMALY: 221.408,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: 'U',
    NORAD_CAT_ID: 25544,
    ELEMENT_SET_NO: 999,
    REV_AT_EPOCH: 60017,
    BSTAR: 0.00008459,
    MEAN_MOTION_DOT: 0.0000436,
    MEAN_MOTION_DDOT: 0,
  },
  {
    OBJECT_NAME: 'SENTINEL-2A',
    OBJECT_ID: '2015-028A',
    EPOCH: '2026-12-17T20:25:14.306592',
    MEAN_MOTION: 14.3081794,
    ECCENTRICITY: 0.0001203,
    INCLINATION: 98.5631,
    RA_OF_ASC_NODE: 64.0032,
    ARG_OF_PERICENTER: 88.7424,
    MEAN_ANOMALY: 271.3897,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: 'U',
    NORAD_CAT_ID: 40697,
    ELEMENT_SET_NO: 999,
    REV_AT_EPOCH: 59999,
    BSTAR: -0.000058319,
    MEAN_MOTION_DOT: -0.00000196,
    MEAN_MOTION_DDOT: 0,
  },
  {
    OBJECT_NAME: 'LANDSAT 8',
    OBJECT_ID: '2013-008A',
    EPOCH: '2026-12-17T18:50:28.942080',
    MEAN_MOTION: 14.57110962,
    ECCENTRICITY: 0.0001189,
    INCLINATION: 98.2111,
    RA_OF_ASC_NODE: 59.5325,
    ARG_OF_PERICENTER: 94.0548,
    MEAN_ANOMALY: 266.0786,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: 'U',
    NORAD_CAT_ID: 39084,
    ELEMENT_SET_NO: 999,
    REV_AT_EPOCH: 72463,
    BSTAR: 0.00003973,
    MEAN_MOTION_DOT: 0.00000134,
    MEAN_MOTION_DDOT: 0,
  },
  {
    OBJECT_NAME: 'CSS (TIANHE)',
    OBJECT_ID: '2021-035A',
    EPOCH: '2026-12-17T20:27:58.236768',
    MEAN_MOTION: 15.59302049,
    ECCENTRICITY: 0.0005503,
    INCLINATION: 41.4698,
    RA_OF_ASC_NODE: 285.7911,
    ARG_OF_PERICENTER: 60.8952,
    MEAN_ANOMALY: 299.2436,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: 'U',
    NORAD_CAT_ID: 48274,
    ELEMENT_SET_NO: 999,
    REV_AT_EPOCH: 32185,
    BSTAR: 0.00013843,
    MEAN_MOTION_DOT: 0.00010897,
    MEAN_MOTION_DDOT: 0,
  },
  {
    OBJECT_NAME: 'NOAA 20 (JPSS-1)',
    OBJECT_ID: '2017-073A',
    EPOCH: '2026-12-17T19:51:45.840960',
    MEAN_MOTION: 14.1955532,
    ECCENTRICITY: 0.0001899,
    INCLINATION: 98.7393,
    RA_OF_ASC_NODE: 289.6407,
    ARG_OF_PERICENTER: 91.189,
    MEAN_ANOMALY: 268.9504,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: 'U',
    NORAD_CAT_ID: 43013,
    ELEMENT_SET_NO: 999,
    REV_AT_EPOCH: 47052,
    BSTAR: 0.000036322,
    MEAN_MOTION_DOT: 0.00000033,
    MEAN_MOTION_DDOT: 0,
  },
];

export const GROUND_STATIONS = [
  { name: 'Svalbard Station', band: 'S / X / Ka', lat: 78.2298, lon: 15.4078 },
  { name: 'Singapore Station', band: 'S / X-Band', lat: 1.3521, lon: 103.8198 },
  { name: 'Madrid DSN Complex', band: 'X / Ka-Band', lat: 40.4314, lon: -4.2481 },
  { name: 'Fairbanks Station', band: 'S / X-Band', lat: 64.8593, lon: -147.8492 },
  { name: 'Santiago Station', band: 'S / X-Band', lat: -33.1511, lon: -70.6669 },
];

export const CAREERS_ROLES = [
  {
    id: 'flight-software-eng',
    title: 'Senior Flight Software Engineer',
    division: 'Satellite Technology',
    location: 'Hybrid / Global Engineering Hub',
    type: 'Full-Time',
    summary: 'Architect deterministic C/C++ and RTOS flight software for spacecraft avionics, fault management, and autonomous onboard tasking.',
    requirements: [
      'Experience with embedded real-time operating systems (FreeRTOS, RTEMS, or VxWorks)',
      'Familiarity with CCSDS telemetry/telecommand protocols and space-grade bus interfaces',
      'Strong hardware-in-the-loop verification and fault-injection testing discipline',
    ],
  },
  {
    id: 'geospatial-ml-scientist',
    title: 'Geospatial & Remote Sensing Scientist',
    division: 'Space Data & Intelligence',
    location: 'Hybrid / Remote Eligible',
    type: 'Full-Time',
    summary: 'Develop multi-spectral and SAR fusion pipelines for automated maritime tracking, environmental indexing, and infrastructure change detection.',
    requirements: [
      'Background in Earth observation imagery calibration, orthorectification, or SAR processing',
      'Proficiency with Python geospatial ecosystems (GDAL, Rasterio, Xarray) and scalable inference',
      'Track record turning experimental models into reliable production analytical services',
    ],
  },
  {
    id: 'rf-optical-comms-eng',
    title: 'RF & Optical Communications Engineer',
    division: 'Satellite Technology',
    location: 'On-Site / Engineering Lab',
    type: 'Full-Time',
    summary: 'Design high-throughput S/X/Ka-band transceivers and precision optical inter-satellite terminal links across space and ground segments.',
    requirements: [
      'Hands-on RF link-budget modeling, SDR waveform prototyping, and antenna subsystem integration',
      'Experience with link margin verification, modulation optimization, or free-space optics',
      'Collaborative systems engineering mindset across mechanical, thermal, and avionics teams',
    ],
  },
  {
    id: 'mission-ops-architect',
    title: 'Mission Control Systems Architect',
    division: 'Mission Operations',
    location: 'Hybrid / Operations Center',
    type: 'Full-Time',
    summary: 'Build intuitive operator interfaces, automated pass schedulers, and telemetry visualization tools for multi-satellite constellations.',
    requirements: [
      'Experience designing real-time telemetry ingestion, alerting, and command-verification workflows',
      'Proficiency in modern web architectures, WebSockets/streaming telemetry, and resilient backend APIs',
      'Passion for human-centered aerospace interfaces with strict safety and verification standards',
    ],
  },
];

// SpaceX-style Overview Carousels for Rockets, Satellites, and Engines
export const ROCKETS_SLIDES = [
  {
    id: 'starship',
    title: 'ORENA STARSHIP OVERVIEW',
    description:
      'ORENA Starship spacecraft and Heavy Booster — collectively referred to as ORENA Starship — represent a fully reusable orbital transportation system engineered to carry satellites, cargo, and scientific payloads to Earth orbit and deep-space trajectories.',
    image: 'assets/images/rocket-02.webp',
    imageAlt: 'ORENA Starship full-stack metallic launch vehicle',
    portrait: true,
    specs: [
      { label: 'HEIGHT', value: '124 m / 407 ft' },
      { label: 'DIAMETER', value: '9 m / 29.5 ft' },
      { label: 'PAYLOAD CAPACITY', value: '100+ t (Reusable)' },
    ],
  },
  {
    id: 'orion-heavy',
    title: 'ORENA-1 LAUNCHER OVERVIEW',
    description:
      'A streamlined two-stage reusable orbital launch vehicle optimized for rapid constellation deployment, dedicated Earth observation missions, and autonomous booster recovery on orbital landing pads.',
    image: 'assets/images/rocket-01.webp',
    imageAlt: 'ORENA-1 stainless reusable orbital rocket on pad',
    portrait: true,
    specs: [
      { label: 'HEIGHT', value: '70 m / 229.6 ft' },
      { label: 'DIAMETER', value: '3.7 m / 12 ft' },
      { label: 'PAYLOAD TO LEO', value: '22,800 kg / 50,265 lb' },
    ],
  },
  {
    id: 'heavy-booster',
    title: 'HEAVY BOOSTER STAGE',
    description:
      'The first-stage stainless-steel booster houses sub-cooled liquid methane and liquid oxygen tanks, hypersonic grid fins, and a clustered methalox engine skirt designed for rapid pad return and reuse.',
    image: 'assets/images/rocket-02.webp',
    imageAlt: 'ORENA Heavy Booster lower stage',
    portrait: true,
    specs: [
      { label: 'BOOSTER HEIGHT', value: '72 m / 236 ft' },
      { label: 'PROPELLANT', value: 'Sub-Cooled CH4 / LOX' },
      { label: 'RECOVERY ARCHITECTURE', value: 'Autonomous Tower Catch' },
    ],
  },
  {
    id: 'payload-fairing',
    title: 'UPPER STAGE & PAYLOAD BAY',
    description:
      'Featuring one of the largest usable payload volumes in the aerospace sector, enabling multi-manifest satellite dispensers, large-aperture optical observatories, and orbital transfer hardware.',
    image: 'assets/images/rocket-01.webp',
    imageAlt: 'ORENA upper stage and payload fairing',
    portrait: true,
    specs: [
      { label: 'PAYLOAD VOLUME', value: '1,000+ m³' },
      { label: 'FAIRING DIAMETER', value: '8.0 m Usable Envelope' },
      { label: 'ORBITAL RESTARTS', value: 'Multi-Burn Precision Injection' },
    ],
  },
];

export const SATELLITES_SLIDES = [
  {
    id: 'comms-01',
    title: 'ORENA COMMS-01 OVERVIEW',
    description:
      'High-capacity communications spacecraft engineered with dual deployable parabolic mesh reflectors, high-efficiency photovoltaic wings, and optical cross-link terminals for resilient global broadband and telemetry relay.',
    image: 'assets/images/satelit-03.webp',
    imageAlt: 'ORENA COMMS-01 dual-dish communications satellite',
    portrait: false,
    specs: [
      { label: 'SPACECRAFT MASS', value: '1,450 kg / 3,196 lb' },
      { label: 'SOLAR ARRAY OUTPUT', value: '18.5 kW BOL' },
      { label: 'PAYLOAD LINKS', value: 'Ka-Band + Optical ISL' },
    ],
  },
  {
    id: 'nav-08',
    title: 'ORENA NAV-08 OVERVIEW',
    description:
      'Precision positioning, navigation, and timing (PNT) spacecraft featuring multi-element helical antenna arrays, autonomous star-tracker attitude control, and radiation-hardened avionics for MEO and LEO constellations.',
    image: 'assets/images/satelit-01.webp',
    imageAlt: 'ORENA NAV-08 navigation satellite with helical antenna array',
    portrait: false,
    specs: [
      { label: 'ARRAY SPAN', value: '14.2 m / 46.6 ft' },
      { label: 'NAVIGATION BANDS', value: 'L1 / L2 / L5 Multi-Freq' },
      { label: 'TARGET REGIME', value: 'MEO / LEO Precision PNT' },
    ],
  },
  {
    id: 'observer-02',
    title: 'ORENA OBSERVER-EO OVERVIEW',
    description:
      'Orbital Earth observation platform integrating an electro-optical telescope assembly, high-gain X-band downlink dish, and onboard edge compute for continuous coastal, maritime, and environmental monitoring.',
    image: 'assets/images/satelit-02.webp',
    imageAlt: 'ORENA orbital observatory satellite flying above Earth',
    portrait: false,
    specs: [
      { label: 'OPTICAL APERTURE', value: '1.1 m Multispectral' },
      { label: 'ORBITAL ALTITUDE', value: '540 km Sun-Synchronous' },
      { label: 'DOWNLINK RATE', value: 'Up to 1.6 Gbps X/Ka' },
    ],
  },
  {
    id: 'cubesat-bus',
    title: 'MODULAR CUBESAT PLATFORM',
    description:
      'Standardized 3U, 6U, and 12U small-satellite bus built for rapid mission integration, agile 3-axis pointing, and rideshare compatibility across ORENA launch manifests.',
    image: 'assets/images/division-satellite.webp',
    imageAlt: 'ORENA modular CubeSat platform in cleanroom rig',
    portrait: false,
    specs: [
      { label: 'FORM FACTORS', value: '3U / 6U / 12U Modular' },
      { label: 'POINTING STABILITY', value: '< 0.01° 3-Axis ADCS' },
      { label: 'DESIGN LIFETIME', value: '5+ Years LEO Operational' },
    ],
  },
];

export const ENGINES_SLIDES = [
  {
    id: 'orena-e1',
    title: 'ORENA E-1 ENGINE OVERVIEW',
    description:
      'ORENA E-1 is a reusable, full-flow staged-combustion liquid rocket engine powered by sub-cooled liquid methane and liquid oxygen—engineered for high chamber pressure, deep throttling, and multi-flight reliability.',
    image: 'assets/images/engine-01.webp',
    imageAlt: 'ORENA E-1 stainless steel staged-combustion rocket engine',
    portrait: true,
    specs: [
      { label: 'PROPELLANT', value: 'Sub-Cooled CH4 / LOX' },
      { label: 'CYCLE ARCHITECTURE', value: 'Full-Flow Staged Combustion' },
      { label: 'SEA LEVEL THRUST', value: '2,260 kN / 508,000 lbf' },
    ],
  },
  {
    id: 'turbopump',
    title: 'DUAL-PREBURNER TURBOMACHINERY',
    description:
      'Dual fuel-rich and oxidizer-rich preburners drive independent turbopumps, ensuring every drop of propellant passes through the main combustion chamber for peak specific impulse and thermal longevity.',
    image: 'assets/images/engine-01.webp',
    imageAlt: 'ORENA E-1 turbomachinery and manifold assembly',
    portrait: true,
    specs: [
      { label: 'CHAMBER PRESSURE', value: '300+ bar' },
      { label: 'THROTTLE RANGE', value: '20% – 100% Continuous' },
      { label: 'IGNITION SYSTEM', value: 'Torch-Spark Multi-Restart' },
    ],
  },
  {
    id: 'vacuum-variant',
    title: 'VACUUM NOZZLE CONFIGURATION',
    description:
      'Engineered with a regeneratively cooled high-expansion bell nozzle tailored for upper-stage orbital insertion burns, lunar transfer maneuvers, and deep-space propulsion.',
    image: 'assets/images/engine-01.webp',
    imageAlt: 'ORENA E-1 regeneratively cooled engine bell',
    portrait: true,
    specs: [
      { label: 'VACUUM ISP', value: '380 s' },
      { label: 'GIMBAL AUTHORITY', value: '±15° Electromechanical' },
      { label: 'REUSABILITY TARGET', value: 'Rapid Flight Turnaround' },
    ],
  },
  {
    id: 'thruster-rcs',
    title: 'ORBITAL RCS & LANDING CONTROL',
    description:
      'Precision attitude thrusters and propellant-coupled maneuvering assemblies provide crisp roll, pitch, and yaw authority from upper-stage deployment through vertical booster landing.',
    image: 'assets/images/rocket-01.webp',
    imageAlt: 'ORENA launch vehicle thrust cluster',
    portrait: true,
    specs: [
      { label: 'VALVE RESPONSE', value: '< 15 ms Actuation' },
      { label: 'CONTROL AXES', value: '3-Axis Full Authority' },
      { label: 'INTEGRATION', value: 'Common Vehicle Bus' },
    ],
  },
];
