export const DEMO_DISCLAIMER =
  'Sample Demonstration Data (Fictional): All animal profiles, care logs, veterinary notes, staff contacts, and recovery metrics shown in preview mode are fictional examples for system demonstration only. They do not represent real veterinary records, legal permissions, or actual recovery outcomes.';

export const INITIAL_WOLF_PROFILE = {
  id: 'primary_wolf_01',
  wolfName: 'Aravalli (Sample Record)',
  species: 'Indian Grey Wolf (Canis lupus pallipes)',
  age: 'Approx. 3.5 Years (Fictional Demo)',
  rescueDate: '2026-08-14',
  rescueBackground:
    '[Fictional Sample Data] Rescued during an authorized wildlife intervention from an unsafe, illegal private confinement setup lacking adequate space, ventilation, and species-appropriate nutrition. Placed under licensed sanctuary supervision for trauma decompression and physical rehabilitation.',
  currentHealthStatus:
    'Stabilized — recovering body condition and normal gait; minimal-stress protected-contact observation active (Sample Status).',
  recoveryProgress: 68,
  profileImage: '/images/hero-wolf.jpg',
  milestones: [
    { label: 'Intake Quarantine & Stabilization', completed: true },
    { label: 'Parasite Clearance & Dental Assessment', completed: true },
    { label: 'Decompression & Protected-Contact Trust', completed: true },
    { label: 'Naturalistic Habitat Transition', completed: false },
    { label: 'Long-Term Sanctuary Welfare Plan', completed: false },
  ],
};

export const INITIAL_DAILY_CARE_LOGS = [
  {
    id: 'log_01',
    date: '2026-12-15',
    feedingRecords:
      '[Fictional Sample] 07:00 AM veterinary-formulated carcass/lean meat ration (1.8 kg) with prescribed calcium-mineral balance; evening bone-in forage ration consumed.',
    waterMonitoring:
      'Fresh filtered water refreshed at 07:00 AM and 04:00 PM; normal hydration observed via remote camera.',
    activityObservations:
      'Voluntary perimeter patrol at dawn (45 mins), dug shallow resting hollow near shaded boulder.',
    behaviourObservations:
      'Calm posture, ears relaxed, retreated comfortably into den during routine perimeter fence inspection.',
    caretakerNotes:
      'Zero signs of stereotypic pacing; protected-contact distance respected at all times.',
  },
  {
    id: 'log_02',
    date: '2026-12-14',
    feedingRecords:
      '[Fictional Sample] 07:00 AM prescribed poultry & organ meat blend (1.6 kg) hidden along moss-log scent trail.',
    waterMonitoring: 'Both stone basin and indoor stainless reservoir clean and replenished.',
    activityObservations:
      'Investigated pine-bark scent enrichment for 30 minutes; rested in shaded thicket midday.',
    behaviourObservations:
      'Alert but non-defensive when monitoring camera panned silently; healthy appetite.',
    caretakerNotes:
      'Fecal score normal (3/5); no abnormal vocalization or distress indicators.',
  },
  {
    id: 'log_03',
    date: '2026-12-12',
    feedingRecords:
      '[Fictional Sample] Scheduled veterinary fasting/light bone-chew day per carnivore nutritional cycle.',
    waterMonitoring: 'Increased water intake post afternoon exploration; basins sanitized.',
    activityObservations:
      'Extended voluntary dusk exploration across hillside brush zone.',
    behaviourObservations:
      'Gradual reduction in startle response to distant ambient forest sounds.',
    caretakerNotes:
      'Reviewed remotely with behavior specialist; maintain low-noise buffer.',
  },
];

export const INITIAL_MEDICAL_RECORDS = [
  {
    id: 'med_01',
    examDate: '2026-12-02',
    healthObservations:
      '[Fictional Sample] Remote visual & protected-contact weight check (~24.2 kg). Coat density improving; mild healed paw pad abrasion now fully resolved.',
    treatmentRecords:
      'Completed topical antiseptic care during intake phase; no active systemic medication required.',
    vaccinationRecords:
      'Core wildlife-approved rabies & canine distemper prophylaxis administered per wildlife vet protocol (Sample Entry).',
    medicationPrescribed:
      'Monthly broad-spectrum endoparasite & ectoparasite preventive (veterinary dosage only).',
    nextAppointment: '2027-01-05',
  },
  {
    id: 'med_02',
    examDate: '2026-10-18',
    healthObservations:
      '[Fictional Sample] Comprehensive sedated baseline exam: dental tartar mild on upper premolars, blood panel within normal wild canid reference range.',
    treatmentRecords:
      'Ultrasonic dental scaling of minor calculus; nutritional supplementation initiated for coat and bone recovery.',
    vaccinationRecords: 'Primary wildlife vaccination series booster logged.',
    medicationPrescribed:
      'Omega-3 & trace mineral veterinary supplement mixed into morning ration for 60 days.',
    nextAppointment: '2026-12-02',
  },
];

export const INITIAL_ENRICHMENT_RECORDS = [
  {
    id: 'enr_01',
    activityName: 'Herb & Natural Prey Scent Trail',
    activityDate: '2026-12-15',
    activityDescription:
      '[Fictional Sample] Placed dried rosemary, wild grass bundles, and approved meat-broth scent drops along fallen logs prior to morning release.',
    responseObservations:
      'Followed scent trail methodically for 35 minutes; sniffed and rolled near shaded log without agitation.',
  },
  {
    id: 'enr_02',
    activityName: 'Sand & Loam Digging Mound',
    activityDate: '2026-12-13',
    activityDescription:
      '[Fictional Sample] Loosened natural soil mound in western paddock with buried marrow bone fragment.',
    responseObservations:
      'Excavated item voluntarily within 15 minutes; utilized natural digging instinct safely.',
  },
  {
    id: 'enr_03',
    activityName: 'Log Pile Puzzle Feeder',
    activityDate: '2026-12-10',
    activityDescription:
      '[Fictional Sample] Tucked portioned meat strips beneath stacked untreated hardwood logs.',
    responseObservations:
      'Problem-solved access calmly without frustration; rested afterward in dry den.',
  },
];

export const INITIAL_STAFF_MEMBERS = [
  {
    id: 'staff_01',
    staffName: 'Dr. Kavya Ramanathan (Sample)',
    role: 'Lead Wildlife Veterinarian',
    contactDetails: '+91-44-0000-0101 (Sample)',
    authorizationStatus: 'Authorized',
  },
  {
    id: 'staff_02',
    staffName: 'Arjun Subramanian (Sample)',
    role: 'Animal Behavior Specialist',
    contactDetails: '+91-44-0000-0102 (Sample)',
    authorizationStatus: 'Authorized',
  },
  {
    id: 'staff_03',
    staffName: 'Meera Krishnan (Sample)',
    role: 'Senior Wildlife Caretaker',
    contactDetails: '+91-44-0000-0103 (Sample)',
    authorizationStatus: 'Authorized',
  },
  {
    id: 'staff_04',
    staffName: 'Senthil Kumar (Sample)',
    role: 'Containment & Facility Engineer',
    contactDetails: '+91-44-0000-0104 (Sample)',
    authorizationStatus: 'Authorized',
  },
];

export const INITIAL_VISITOR_RECORDS = [
  {
    id: 'vis_01',
    visitorName: 'Dr. R. Natarajan — Forest Dept Inspection Team (Sample)',
    visitDate: '2026-12-11',
    visitorCount: 3,
    safetyAcknowledgement: true,
  },
  {
    id: 'vis_02',
    visitorName: 'Wildlife Conservation Research Observer (Sample)',
    visitDate: '2026-12-06',
    visitorCount: 2,
    safetyAcknowledgement: true,
  },
];

export const INITIAL_GALLERY_IMAGES = [
  {
    id: 'gal_01',
    title: 'Dawn Forest Sanctuary Habitat',
    category: 'Natural Habitat',
    caption:
      'Misty native vegetation and quiet woodland terrain designed for decompression and natural foraging behavior.',
    imageUrl: '/images/hero-wolf.jpg',
  },
  {
    id: 'gal_02',
    title: 'Perimeter & Hillside Containment',
    category: 'Secure Enclosure',
    caption:
      'Professionally engineered hillside containment blending dark-coated wildlife mesh with dense trees and stone den shelters.',
    imageUrl: '/images/enclosure-habitat.jpg',
  },
  {
    id: 'gal_03',
    title: 'Quiet Indoor Recovery Den',
    category: 'Indoor Shelter',
    caption:
      'Low-noise, ventilated timber recovery alcove with natural straw bedding and zero domestic pet fixtures.',
    imageUrl: '/images/indoor-den.jpg',
  },
  {
    id: 'gal_04',
    title: 'Scent Trail & Water Enrichment',
    category: 'Enrichment',
    caption:
      'Natural moss-covered logs, fresh stone water basin, and calm woodland exploration zones.',
    imageUrl: '/images/wolf-enrichment.jpg',
  },
];

export const ENCLOSURE_FEATURES = [
  {
    id: 'perimeter',
    title: 'Strong Perimeter Fencing',
    badge: 'Primary Barrier',
    summary:
      'High-tensile, heavy-gauge welded mesh (minimum 2.4–3.0 m height) topped with an inward-angled 45° anti-climb overhang.',
    details:
      'Unlike domestic dog kennels, wolves possess exceptional vertical leaping and problem-solving strength. Fencing is tensioned on galvanized steel posts anchored in concrete footings to withstand impact and weather.',
  },
  {
    id: 'double-gate',
    title: 'Double-Gate Entry System',
    badge: 'Airlock Sally-Port',
    summary:
      'Interlocked two-door airlock vestibule ensuring no single gate ever opens directly between the enclosure and the outside perimeter.',
    details:
      'Caretakers enter the outer gate, latch and verify security, before unlocking the inner gate—eliminating accidental slip-out escapes during feeding or maintenance.',
  },
  {
    id: 'escape-resistant',
    title: 'Escape-Resistant Dig Apron',
    badge: 'Sub-Grade Security',
    summary:
      'Continuous buried galvanized wire apron extending 1.2 m underground and 1.2 m inward along the fence base.',
    details:
      'Wolves are determined diggers. Sub-grade concrete curbs combined with buried mesh prevent tunneling beneath fence lines while preserving natural soil inside the core habitat.',
  },
  {
    id: 'staff-access',
    title: 'Separate Staff Access Area',
    badge: 'Service Isolation',
    summary:
      'Dedicated perimeter service corridor, diet preparation room, and lockable shift-gate chute isolated from public pathways.',
    details:
      'Allows staff to deliver food, clean water basins, or operate shift doors remotely without entering the wolf’s immediate personal space.',
  },
  {
    id: 'night-shelter',
    title: 'Secure Night Shelter',
    badge: 'Climate-Buffered Den',
    summary:
      'Reinforced, insulated timber-and-stone den structure offering draft-free security during severe storms or veterinary isolation.',
    details:
      'Positioned away from perimeter noise so the wolf can retreat completely out of sight whenever desired.',
  },
  {
    id: 'observation',
    title: 'Protected Observation Areas',
    badge: 'Non-Intrusive Sightlines',
    summary:
      'Screened vegetative buffers and distant elevated viewing hides positioned well beyond the wolf’s flight-distance threshold.',
    details:
      'Strict visual barriers prevent staring, crowding, or fence-line stress caused by approaching visitors.',
  },
  {
    id: 'cameras',
    title: 'Remote Camera Monitoring',
    badge: '24/7 Low-Light Telemetry',
    summary:
      'Solar-backed infrared CCTV cameras covering dens, water basins, and fence gates for silent welfare auditing.',
    details:
      'Enables veterinarians and behaviorists to monitor gait, appetite, water intake, and nocturnal rest without disturbing the animal with frequent human presence.',
  },
];

export const DAILY_ROUTINE_SCHEDULE = [
  {
    time: '06:00 AM',
    title: 'Quiet Observation & Welfare Check',
    phase: 'Dawn Monitoring',
    lead: 'Wildlife Caretaker (Remote CCTV)',
    description:
      'Silent visual scan via remote cameras to check overnight rest, posture, mobility, and enclosure integrity before any human approaches the outer buffer.',
  },
  {
    time: '07:00 AM',
    title: 'Fresh Water & Scheduled Feeding',
    phase: 'Nutrition & Hydration',
    lead: 'Wildlife Caretaker',
    description:
      'Water basins scrubbed and refilled via service hatch; veterinary-prescribed morning ration placed using protected-contact shift gates.',
  },
  {
    time: '08:00 AM',
    title: 'Voluntary Exploration & Enrichment',
    phase: 'Natural Behavior',
    lead: 'Animal Behavior Specialist',
    description:
      'Access opened to main naturalistic habitat with pre-placed scent trails or hidden foraging items. The wolf chooses freely when and where to explore.',
  },
  {
    time: '10:00 AM',
    title: 'Rest & Privacy Period',
    phase: 'Stress Reduction',
    lead: 'Facility Silent Zone',
    description:
      'All non-essential maintenance pauses; wolf retreats into shaded brush or indoor den for uninterrupted mid-morning sleep.',
  },
  {
    time: '12:00 PM',
    title: 'Health Observation',
    phase: 'Veterinary Check',
    lead: 'Wildlife Veterinarian',
    description:
      'Non-invasive visual assessment of respiration, hydration, coat condition, fecal output, and any targeted medical follow-ups.',
  },
  {
    time: '02:00 PM',
    title: 'Scent-Based Enrichment',
    phase: 'Sensory Engagement',
    lead: 'Behavior Specialist / Caretaker',
    description:
      'Introduction of safe botanical scents, logs, or natural substrates during brief habitat rotation to stimulate natural olfactory curiosity.',
  },
  {
    time: '04:00 PM',
    title: 'Voluntary Outdoor Activity',
    phase: 'Crepuscular Movement',
    lead: 'Remote Observation',
    description:
      'Peak late-afternoon cooling window allowing natural patrolling, digging, and terrain surveying at the wolf’s own pace.',
  },
  {
    time: '06:00 PM',
    title: 'Evening Feeding as Prescribed',
    phase: 'Scheduled Ration',
    lead: 'Wildlife Caretaker',
    description:
      'Evening dietary portion or veterinary-approved enrichment bone delivered via double-gated chute, followed by waste removal from locked shift zone.',
  },
  {
    time: '08:00 PM',
    title: 'Quiet Environment & Night Monitoring',
    phase: 'Nocturnal Security',
    lead: 'Night Shift / Infrared CCTV',
    description:
      'Perimeter floodlights remain off to preserve natural circadian rhythm; infrared camera telemetry monitors den comfort and fence security overnight.',
  },
];

export const ENRICHMENT_ACTIVITIES = [
  {
    title: 'Scent Trails',
    detail:
      'Dragging approved herbal, soil, or mild meat-broth scents across rocks and logs to engage natural tracking instincts.',
  },
  {
    title: 'Natural Exploration',
    detail:
      'Varied micro-habitats including tall native grass, boulders, and fallen timber encouraging unhurried territorial surveying.',
  },
  {
    title: 'Safe Digging Opportunities',
    detail:
      'Designated deep loam and sand mounds away from perimeter aprons so the wolf can dig cooling hollows safely.',
  },
  {
    title: 'Food-Search Activities',
    detail:
      'Scatter-feeding prescribed rations within leaf litter and crevices to replicate natural foraging effort.',
  },
  {
    title: 'Puzzle Feeding',
    detail:
      'Heavy-duty natural log cavities and approved wildlife feeding devices requiring gentle problem-solving.',
  },
  {
    title: 'Natural Objects for Investigation',
    detail:
      'Periodic rotation of untreated branches, leaf piles, antlers, and mossy stones for novel tactile and olfactory input.',
  },
  {
    title: 'Voluntary Movement & Exercise',
    detail:
      'Gentle terrain elevation changes and long unobstructed sightlines that invite self-paced trotting and patrolling.',
  },
  {
    title: 'Quiet Resting Periods',
    detail:
      'Dedicated low-stimulus quiet hours guaranteeing predictable solitude, essential for trauma recovery.',
  },
];

export const SAFETY_PROTOCOLS = [
  {
    title: 'No Direct Interaction Without Authorization',
    detail:
      'Zero staff or interns may enter an occupied wolf habitat or initiate contact without explicit written clearance from the Lead Wildlife Veterinarian and Director.',
  },
  {
    title: 'No Unnecessary Touching',
    detail:
      'Wild wolves are not companion animals; physical handling is restricted strictly to essential veterinary procedures under professional sedation or restraint protocols.',
  },
  {
    title: 'No Punishment or Intimidation',
    detail:
      'Aversive tools, shouting, dominance techniques, or physical intimidation are strictly prohibited as inhumane and dangerous.',
  },
  {
    title: 'Protected-Contact Management',
    detail:
      'All daily feeding, cleaning, and shifting occur through locked steel shift gates and physical barriers separating humans and the animal.',
  },
  {
    title: 'Emergency Isolation Procedures',
    detail:
      'Interconnected quarantine/treatment chute allows rapid, low-stress isolation for urgent veterinary triage or severe weather.',
  },
  {
    title: 'Staff-Only Restricted Areas',
    detail:
      'Keycard/padlocked containment perimeters, diet kitchens, and medication rooms are strictly closed to visitors and unauthorized personnel.',
  },
  {
    title: 'Secure Double-Door Entry',
    detail:
      'Mandatory two-person verification protocol at all sally-port containment airlocks before inner gate release.',
  },
  {
    title: 'Emergency Veterinary Contact',
    detail:
      'On-call wildlife veterinarian, tranquilizer dart equipment (licensed use only), and referral hospital coordinates posted at every gate.',
  },
  {
    title: 'Escape & Incident Response Plan',
    detail:
      'Written containment drill schedule, immediate Forest Department notification chain, perimeter lockdown protocol, and non-lethal recovery gear.',
  },
];

export const REGULATORY_LINKS = [
  {
    label: 'Wildlife (Protection) Act, 1972 (India Code)',
    url: 'https://www.indiacode.nic.in/handle/123456789/1726',
    description:
      'Verify statutory schedules, rescue/rehabilitation provisions, and amendments governing protected wild species in India.',
  },
  {
    label: 'Tamil Nadu Forest Department',
    url: 'https://www.forests.tn.gov.in/',
    description:
      'Consult the Chief Wildlife Warden & Tamil Nadu Forest Department for rescue, custody, transport, and facility authorization.',
  },
  {
    label: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
    url: 'https://moef.gov.in/',
    description:
      'National wildlife conservation policies, statutory notifications, and wildlife clearance frameworks.',
  },
  {
    label: 'Central Zoo Authority (CZA)',
    url: 'https://cza.nic.in/',
    description:
      'Standards for captive wildlife housing, veterinary infrastructure, enclosure dimensions, and rescue center recognition.',
  },
  {
    label: 'Wildlife Institute of India (WII)',
    url: 'https://wii.gov.in/',
    description:
      'Scientific guidelines on Indian grey wolf conservation, wildlife health, and rehabilitation standards.',
  },
];
