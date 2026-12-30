import type { DevlogEntry, PlatformOption } from '../utils/siteLogic';

export const PLACEHOLDER_TAG = 'placeholder — authentic capture to come';
export const CONCEPT_LABEL = 'concept placeholder — not gameplay';
export const AUTHENTIC_MAP_LABEL = 'authentic capture';
export const AUTHENTIC_LEEDS_LABEL = 'authentic capture — Leeds';

export const ASSETS = {
  logoLockup: '/assets/aistudio/graft-logo-lockup-2048x1024_b4c14c21.png',
  icon: '/assets/aistudio/graft-icon-512_564c8e99.png',
  mapScreenshot: '/assets/aistudio/Screenshot_2026-12-29_at_23.54.52_6864ded4.PNG',
  leedsCapture1: '/assets/aistudio/image-2ef4fa40_2ef4fa40.png',
  leedsCapture2: '/assets/aistudio/image-24b8e9fe_24b8e9fe.png',
  leedsCapture3: '/assets/aistudio/image-6a004dc9_6a004dc9.png',
} as const;

export const CONCEPT_IMAGES = {
  bingleyCanalDusk: {
    src: '/src/assets/images/bingley_canal_dusk_1798593590315.jpg',
    label: CONCEPT_LABEL,
    subject: 'Bingley canal dusk mood reference',
    alt: 'Concept placeholder — not gameplay: moody Bingley canal towpath at dusk with damp gritstone walls and amber streetlamp reflections.',
  },
  fiveRiseLocks: {
    src: '/src/assets/images/five_rise_locks_1798593591460.jpg',
    label: CONCEPT_LABEL,
    subject: 'Five Rise locks mood reference',
    alt: 'Concept placeholder — not gameplay: stepped Yorkshire stone canal locks at overcast twilight with subtle amber lanterns.',
  },
  leedsKirkgate: {
    src: '/src/assets/images/leeds_kirkgate_1798593591798.jpg',
    label: CONCEPT_LABEL,
    subject: 'Leeds Kirkgate mood reference',
    alt: 'Concept placeholder — not gameplay: Victorian sandstone and ironwork market arches in rainy dusk amber light.',
  },
  briExterior: {
    src: '/src/assets/images/bri_exterior_1798593593920.jpg',
    label: CONCEPT_LABEL,
    subject: 'BRI exterior mood reference',
    alt: 'Concept placeholder — not gameplay: historic northern English brick and sandstone hospital exterior at dusk in light rain.',
  },
  pubInterior: {
    src: '/src/assets/images/pub_interior_1798593592907.jpg',
    label: CONCEPT_LABEL,
    subject: 'Pub interior mood reference',
    alt: 'Concept placeholder — not gameplay: quiet traditional Yorkshire corner pub interior with timber bar and amber lighting.',
  },
  characterSilhouettes: {
    src: '/src/assets/images/character_silhouettes_1798593593200.jpg',
    label: CONCEPT_LABEL,
    subject: 'Character silhouettes mood reference',
    alt: 'Concept placeholder — not gameplay: backlit anonymous silhouettes standing in a damp Yorkshire gritstone alley under amber light.',
  },
} as const;

export const OFFICIAL_LINKS = {
  discord: 'https://discord.com/channels/1587105846230524136/1587105847316709389',
  youtubeDevlog: 'https://www.youtube.com/@PlayGraft',
  itch: 'https://playgraft.itch.io/graft-west-yorkshire',
} as const;

export const BRAND_INFO = {
  title: 'GRAFT: West Yorkshire',
  studio: 'infin8',
  handle: 'PlayGraft',
  email: 'playgraft@proton.me',
  auditionDeadline: '5 Jan 2027',
  auditionTerms: 'Unpaid · Credit + showreel · Nobody cast',
  protagonist: 'Danny Marsh, 27',
} as const;

export const NAV_LINKS = [
  { label: 'World', href: '#world' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Systems', href: '#systems' },
  { label: 'Casting', href: '#casting' },
  { label: 'Press Kit', href: '#press' },
] as const;

export const MAP_STATS = [
  {
    id: 'shops',
    value: '644',
    label: 'Shops',
    source: 'from the map',
  },
  {
    id: 'motor-trade',
    value: '268',
    label: 'Motor trade',
    source: 'from the map',
  },
  {
    id: 'travel',
    value: '41',
    label: 'Travel',
    source: 'from the map',
  },
] as const;

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
  note?: string;
}

export const SOCIAL_LINKS: ReadonlyArray<SocialLinkItem> = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@PlayGraft',
    href: 'https://youtube.com/@PlayGraft',
    external: true,
  },
  {
    id: 'x',
    label: 'X',
    handle: '@PlayGraft',
    href: 'https://x.com/PlayGraft',
    external: true,
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    handle: 'playgraft.bsky.social',
    href: 'https://playgraft.bsky.social',
    external: true,
  },
  {
    id: 'reddit',
    label: 'Reddit',
    handle: 'u/playgraft',
    href: 'https://reddit.com/user/playgraft',
    external: true,
  },
  {
    id: 'twitch',
    label: 'Twitch',
    handle: 'playgraft',
    href: 'https://twitch.tv/playgraft',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'PlayGraft',
    href: 'https://facebook.com/PlayGraft',
    external: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@playgraft',
    href: 'https://tiktok.com/@playgraft',
    external: true,
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'Community server',
    href: OFFICIAL_LINKS.discord,
    external: true,
  },
  {
    id: 'itch',
    label: 'itch.io',
    handle: 'graft-west-yorkshire',
    href: OFFICIAL_LINKS.itch,
    external: true,
    note: 'draft / coming soon',
  },
  {
    id: 'contact',
    label: 'Email',
    handle: 'playgraft@proton.me',
    href: 'mailto:playgraft@proton.me',
    external: false,
  },
];

export interface AuthenticCapture {
  id: string;
  title: string;
  badgeLabel: string;
  description: string;
  imageSrc: string;
  alt: string;
  isMap?: boolean;
}

export const AUTHENTIC_CAPTURES: ReadonlyArray<AuthenticCapture> = [
  {
    id: 'map-west-yorkshire',
    title: 'Map — West Yorkshire',
    badgeLabel: AUTHENTIC_MAP_LABEL,
    description:
      'In-game road and waypoint map across Bradford, Leeds, and Halifax showing a 4.9-mile active route and map key (644 shops, 268 motor trade, 41 travel).',
    imageSrc: ASSETS.mapScreenshot,
    alt: 'Authentic capture — Map — West Yorkshire from GRAFT: West Yorkshire showing roads across Bradford, Leeds, and Halifax, a 4.9 mile route waypoint, and map key listing 644 shops, 268 motor trade, and 41 travel locations.',
    isMap: true,
  },
  {
    id: 'leeds-centre-1',
    title: 'Leeds centre',
    badgeLabel: AUTHENTIC_LEEDS_LABEL,
    description:
      'Elevated work-in-progress street and rooftop view across Leeds centre blocks beside church stonework.',
    imageSrc: ASSETS.leedsCapture1,
    alt: 'Authentic capture — Leeds centre in GRAFT: West Yorkshire showing elevated brick terraces, flat roofs, and a sandstone church tower.',
  },
  {
    id: 'leeds-centre-2',
    title: 'Leeds centre',
    badgeLabel: AUTHENTIC_LEEDS_LABEL,
    description:
      'Work-in-progress view framing the Leeds centre clock spire between modern office facades and stone rooftops.',
    imageSrc: ASSETS.leedsCapture2,
    alt: 'Authentic capture — Leeds centre in GRAFT: West Yorkshire showing a gothic clock tower spire surrounded by streets and office blocks.',
  },
  {
    id: 'leeds-centre-3',
    title: 'Leeds centre',
    badgeLabel: AUTHENTIC_LEEDS_LABEL,
    description:
      'Work-in-progress pedestrian corridor and city block layout looking down Leeds centre towards residential towers.',
    imageSrc: ASSETS.leedsCapture3,
    alt: 'Authentic capture — Leeds centre in GRAFT: West Yorkshire showing a wide paved street corridor, brick low-rise buildings, and high-rise background blocks.',
  },
];

// Kept for backward compatibility with existing tests/imports
export const GALLERY_ITEMS = AUTHENTIC_CAPTURES;

export interface TimelineMilestone {
  id: string;
  window: string;
  title: string;
  status: string;
  detail: string;
}

export const TIMELINE_MILESTONES: ReadonlyArray<TimelineMilestone> = [
  {
    id: 'tl-map',
    window: 'Current prototype',
    title: 'West Yorkshire road map & core districts mapped',
    status: 'Captured',
    detail:
      'Authentic in-game map screenshot shows 644 shops, 268 motor trade sites, and 41 travel points across the Bradford, Leeds, and West Yorkshire road network.',
  },
  {
    id: 'tl-casting',
    window: 'By 5 Jan 2027',
    title: 'Voice casting closes for Tariq, Old Friend, Lee and Paul',
    status: 'Open · Nobody cast',
    detail:
      'Unpaid roles offering credit and showreel material. Submissions close 5 Jan 2027 via playgraft@proton.me.',
  },
  {
    id: 'tl-radio',
    window: 'Ongoing',
    title: 'Local radio submissions review',
    status: 'Open (non-exclusive)',
    detail:
      'Existing tracks only from independent and West Yorkshire artists, with credit and link included in GRAFT: West Yorkshire.',
  },
  {
    id: 'tl-beta',
    window: 'Date unannounced',
    title: 'Planned closed beta testing',
    status: 'Planned',
    detail:
      'Targeting PC, Steam Deck, and Linux. Signup form on this page is a mock prototype only and sends nothing.',
  },
  {
    id: 'tl-steam',
    window: 'TBD',
    title: 'Steam page & pricing announcement',
    status: 'Not yet live',
    detail:
      'Steam page is not yet live and price remains unannounced. itch.io listing is currently a draft / coming soon.',
  },
];

export interface WorldLocation {
  id: 'bingley' | 'saltaire' | 'bradford' | 'leeds';
  name: string;
  postcode: string;
  districtType: string;
  atmosphere: string;
  roleInStory: string;
  coordinates: string;
  placeholderLabel: string;
}

export const WORLD_LOCATIONS: ReadonlyArray<WorldLocation> = [
  {
    id: 'bingley',
    name: 'Bingley',
    postcode: 'BD16',
    districtType: 'Canal town & stone terraces',
    atmosphere:
      'Rain on gritstone flags, Five Rise locks idling at dusk, narrow side streets where everyone recognises a car.',
    roleInStory:
      'Danny’s starting foothold. Familiar faces, small-time debts, and the first favours that refuse to stay small.',
    coordinates: '53.8484° N, 1.8381° W',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'saltaire',
    name: 'Saltaire',
    postcode: 'BD18',
    districtType: 'Model village & mill quarter',
    atmosphere:
      'Uniform Victorian stonework, tall mill chimneys above the Aire, quiet alleys cut between terraced rows.',
    roleInStory:
      'Neutral ground for daytime meetings. Appearances matter here — witnessed heat carries faster across neat streets.',
    coordinates: '53.8378° N, 1.7905° W',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'bradford',
    name: 'Bradford',
    postcode: 'BD1',
    districtType: 'City centre & back-street trade',
    atmosphere:
      'Sandstone civic facades, multi-storey shadows, late-night takeaways lit in sodium amber under passing drizzle.',
    roleInStory:
      'Where favours scale into real obligations. Connections overlap, and keeping two stories straight gets harder.',
    coordinates: '53.7938° N, 1.7564° W',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'leeds',
    name: 'Leeds',
    postcode: 'LS1',
    districtType: 'Commercial core & rail hub',
    atmosphere:
      'Headingley terraces giving way to glass office towers, ring-road flyovers, and anonymous station concourses.',
    roleInStory:
      'Higher stakes and cleaner money — or a quicker way out if you can afford the cut someone expects on the way through.',
    coordinates: '53.7997° N, 1.5492° W',
    placeholderLabel: PLACEHOLDER_TAG,
  },
];

export type SystemId = 'choices' | 'heat' | 'radio' | 'homes';

export interface GameSystem {
  id: SystemId;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  details: string;
  placeholderLabel: string;
}

export const GAME_SYSTEMS: ReadonlyArray<GameSystem> = [
  {
    id: 'choices',
    index: '01',
    title: 'Choices & Consequences',
    shortLabel: 'Choices',
    summary: 'Debt and favours tracked across people who remember who stood up and who folded.',
    details:
      'Every errand in GRAFT: West Yorkshire leaves a practical mark. Skipping a promise to clear rent might keep the lights on tonight, only to close a door in Bradford a week later. Conversations stay grounded — tone, timing, and who vouched for you shift what stays open.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'heat',
    index: '02',
    title: 'Witnessed Heat',
    shortLabel: 'Witnessed Heat',
    summary: 'Attention only builds when someone actually sees you — or connects the story afterwards.',
    details:
      'No omniscient meter magically spiking in an empty alleyway. Sightlines, passers-by, local gossip, and CCTV corridors decide whether an incident stays quiet or sticks to Danny’s name across the Aire Valley.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'radio',
    index: '03',
    title: 'In-Game Radio',
    shortLabel: 'Radio',
    summary: 'Local stations built around existing West Yorkshire and independent tracks.',
    details:
      'Driving between Bingley, Saltaire, Bradford and Leeds runs alongside real, existing recordings cleared on a non-exclusive basis — with artist credit and links featured directly in GRAFT: West Yorkshire.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'homes',
    index: '04',
    title: 'HOMES Property App',
    shortLabel: 'HOMES App',
    summary: 'An in-world listings app for tracking deposits, rent deadlines, and rooms to let.',
    details:
      'Money is never just a floating score. Check mock bedsits, shared houses, and quiet flats across West Yorkshire, weigh commute distance against rent pressure, and keep ahead of the landlord when work dries up.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
];

export const MOCK_RADIO_STATIONS = [
  {
    id: 'station-aire',
    dial: '94.2 FM',
    name: 'Aire Valley Drift (Mock)',
    mood: 'Late-night guitar, spoken interlude, rain-soaked indie',
    trackPlaceholder: 'Placeholder local track slot — authentic capture to come',
  },
  {
    id: 'station-bd',
    dial: '101.8 FM',
    name: 'BD Nightshift (Mock)',
    mood: 'Grime, bassline, West Yorkshire MC sets',
    trackPlaceholder: 'Placeholder local track slot — authentic capture to come',
  },
  {
    id: 'station-ls',
    dial: '106.5 FM',
    name: 'Ring Road FM (Mock)',
    mood: 'Post-punk, electronic, commuter talkback',
    trackPlaceholder: 'Placeholder local track slot — authentic capture to come',
  },
] as const;

export const MOCK_HOMES_LISTINGS = [
  {
    id: 'home-bingley',
    address: 'Back Terrace Bedsit, Bingley (Mock)',
    rent: '£540 / mo',
    deposit: '£600',
    status: 'Available — mock listing',
    note: 'Close to the canal path. Thin walls, street parking fills early.',
  },
  {
    id: 'home-saltaire',
    address: 'Mill Annex Room, Saltaire (Mock)',
    rent: '£625 / mo',
    deposit: '£700',
    status: 'Enquiries open — mock listing',
    note: 'Quiet neighbours and clean light. Rent reminder hits sharp on the 1st.',
  },
  {
    id: 'home-bradford',
    address: 'Above-Shop Flat, Bradford (Mock)',
    rent: '£490 / mo',
    deposit: '£490',
    status: 'Low heat risk — mock listing',
    note: 'Cheaper headroom near the centre, noisy shutter at 6 AM.',
  },
] as const;

export interface CharacterProfile {
  id: string;
  name: string;
  ageOrTag: string;
  role: string;
  location: string;
  description: string;
  castingRef?: string;
  placeholderLabel: string;
}

export const CHARACTERS: ReadonlyArray<CharacterProfile> = [
  {
    id: 'danny',
    name: 'Danny Marsh',
    ageOrTag: '27 · Protagonist',
    role: 'Player character',
    location: 'Bingley / Aire Valley',
    description:
      'Trying to settle a stack of bad decisions without burning every decent relationship left. Practical under pressure, occasionally stubborn, stuck weighing loyalty against survival.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'tariq',
    name: 'Tariq',
    ageOrTag: 'Supporting · Uncast',
    role: 'Connected fixer & pragmatist',
    location: 'Bradford / Leeds',
    description:
      'Measures people by whether they turn up when they say they will. Rarely raises his voice; remembers a missed call longer than an argument.',
    castingRef: 'tariq',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'old-friend',
    name: 'Old Friend',
    ageOrTag: 'Supporting · Uncast',
    role: 'Shared history from earlier days',
    location: 'Bingley / Saltaire',
    description:
      'Knows who Danny was before the debt caught up. Offers honest shelter and blunt advice, though patience has its own expiry date.',
    castingRef: 'old-friend',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'lee',
    name: 'Lee',
    ageOrTag: 'Supporting · Uncast',
    role: 'Street-level contact',
    location: 'Bingley / Bradford',
    description:
      'Talks faster than he thinks through consequences. Handy for getting a lead on short notice, risky to leave holding the bag.',
    castingRef: 'lee',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'paul',
    name: 'Paul',
    ageOrTag: 'Supporting · Uncast',
    role: 'Local creditor / pressure point',
    location: 'Saltaire / Leeds',
    description:
      'Treats favours like an invoice with quiet interest. Courteous in daylight, unmoved by excuses once the week turns over.',
    castingRef: 'paul',
    placeholderLabel: PLACEHOLDER_TAG,
  },
];

export interface CastingRole {
  id: 'tariq' | 'old-friend' | 'lee' | 'paul';
  name: string;
  status: string;
  accentNote: string;
  register: string;
  brief: string;
  sampleLine: string;
  placeholderLabel: string;
}

export const CASTING_ROLES: ReadonlyArray<CastingRole> = [
  {
    id: 'tariq',
    name: 'Tariq',
    status: 'Nobody cast',
    accentNote: 'West Yorkshire preferred (natural delivery over caricature)',
    register: 'Measured, warm, dry under pressure',
    brief:
      'Calm presence who prefers short answers over threats. Looking for grounded realism rather than theatrical villainy.',
    sampleLine:
      '“I’m not asking for a speech, Danny. Just tell me straight if the keys are coming back tonight.” (Placeholder audition line)',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'old-friend',
    name: 'Old Friend',
    status: 'Nobody cast',
    accentNote: 'Northern / West Yorkshire natural accent',
    register: 'Tired warmth, understated humour, blunt honesty',
    brief:
      'Someone who knew Danny before things slid. Needs to carry shared history in quiet pauses without melodrama.',
    sampleLine:
      '“Kettle’s on. Leave your coat by the door and tell me what you’ve actually got yourself into this time.” (Placeholder audition line)',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'lee',
    name: 'Lee',
    status: 'Nobody cast',
    accentNote: 'West Yorkshire / Bradford-Leeds corridor',
    register: 'Quick-paced, restless, defensive when cornered',
    brief:
      'Means well half the time and improvises the other half. Needs natural conversational rhythm and believable nerves.',
    sampleLine:
      '“Look, it wasn’t supposed to go sideways, alright? Two minutes in, two minutes out — somebody must’ve clocked the van.” (Placeholder audition line)',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'paul',
    name: 'Paul',
    status: 'Nobody cast',
    accentNote: 'West Yorkshire or Northern English',
    register: 'Even, unhurried, quietly firm',
    brief:
      'Speaks like an ordinary businessman who simply expects to be paid. Restraint matters more than volume.',
    sampleLine:
      '“I’ve been patient since November. Don’t make me turn a straightforward favour into a headache for both of us.” (Placeholder audition line)',
    placeholderLabel: PLACEHOLDER_TAG,
  },
];

export const DEVLOG_ENTRIES: ReadonlyArray<DevlogEntry> = [
  {
    id: 'dl-01',
    date: 'Mock date · Dec 2026',
    category: 'World',
    title: 'Blocking out the Bingley to Saltaire canal walk',
    summary: 'Placeholder note covering sightlines, wet stone reflections, and lock spacing.',
    body: 'Mock devlog entry for layout reference only. Real captures, lighting passes, and development notes for GRAFT: West Yorkshire will replace this copy once authentic builds are ready to share.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'dl-02',
    date: 'Mock date · Nov 2026',
    category: 'Systems',
    title: 'Tuning witnessed heat around shopfronts and alleys',
    summary: 'Placeholder note on how line-of-sight prevents unfair heat spikes.',
    body: 'Mock devlog entry demonstrating how system updates display in this prototype. Authentic testing metrics and design breakdowns are pending capture.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'dl-03',
    date: 'Mock date · Oct 2026',
    category: 'Audio',
    title: 'Opening non-exclusive submissions for local radio tracks',
    summary: 'Placeholder note outlining existing-track rules and credits placement.',
    body: 'Artists retain ownership and submit existing tracks only on a non-exclusive basis, with full credit and a link included in GRAFT: West Yorkshire. This entry itself is placeholder mock data.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
  {
    id: 'dl-04',
    date: 'Mock date · Sep 2026',
    category: 'Casting',
    title: 'Drafting audition briefs for Tariq, Old Friend, Lee and Paul',
    summary: 'Placeholder note confirming unpaid credit + showreel terms and 5 Jan 2027 deadline.',
    body: 'Nobody is cast yet. Auditions close 5 Jan 2027 for unpaid roles offering credit and showreel material. Replace this mock text with the final casting post when ready.',
    placeholderLabel: PLACEHOLDER_TAG,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    id: 'platforms',
    question: 'Which platforms are planned for GRAFT: West Yorkshire?',
    answer:
      'PC, Steam Deck, and Linux are planned. Final system requirements and verification details will be shared once authentic builds are ready for wider testing.',
  },
  {
    id: 'steam',
    question: 'Is the Steam page live yet?',
    answer:
      'No — the Steam page for GRAFT: West Yorkshire is not yet live. This page is an internal design reference and mock prototype only.',
  },
  {
    id: 'price',
    question: 'How much will GRAFT: West Yorkshire cost?',
    answer: 'Price is currently unannounced.',
  },
  {
    id: 'casting',
    question: 'Are the voice acting roles paid, and has anyone been cast?',
    answer:
      'Auditions close 5 Jan 2027. The listed roles (Tariq, Old Friend, Lee, and Paul) are unpaid and offer credit plus showreel material. Nobody has been cast yet.',
  },
  {
    id: 'radio',
    question: 'What kind of music is eligible for the in-game radio?',
    answer:
      'Existing tracks only (no bespoke commissions). Rights are non-exclusive, and featured artists receive credit and a link in the GRAFT: West Yorkshire credits.',
  },
  {
    id: 'mock',
    question: 'Is this signup form connected to a live database?',
    answer:
      'No. This prototype is a design reference/mock only. Submitting the beta form shows a confirmation reading "mock form, nothing sent" and no data leaves your browser.',
  },
];

export const PRESS_FACTSHEET = [
  { label: 'Title', value: 'GRAFT: West Yorkshire' },
  { label: 'Developer / Label', value: 'infin8' },
  { label: 'Handle', value: 'PlayGraft' },
  { label: 'Genre', value: 'Narrative RPG' },
  { label: 'Setting', value: 'Bingley, Saltaire, Bradford & Leeds' },
  { label: 'Protagonist', value: 'Danny Marsh, 27' },
  { label: 'Platforms', value: 'PC, Steam Deck, Linux (planned)' },
  { label: 'Steam Page', value: 'Not yet live' },
  { label: 'Price', value: 'Unannounced' },
  { label: 'Auditions Close', value: '5 Jan 2027 (unpaid, credit + showreel, nobody cast)' },
  { label: 'Contact', value: 'playgraft@proton.me' },
] as const;

export const PLATFORM_OPTIONS: ReadonlyArray<PlatformOption> = [
  'PC (Windows)',
  'Steam Deck',
  'Linux',
];
