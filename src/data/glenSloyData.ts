import {
  AccessibilitySettings,
  AudioSettings,
  AudioStage,
  InventoryItem,
  LandmarkDef,
  LoreEntry,
  PartyMember,
  SliceProgress,
  TimeOfDay,
} from '../types/game';

export const ASSET_PATHS = {
  titleLochSloy: '/src/assets/images/title_loch_sloy_1795695042990.jpg',
  prime: '/src/assets/images/portrait_prime_1795695046483.jpg',
  admin: '/src/assets/images/portrait_admin_1795695046171.jpg',
  sage: '/src/assets/images/portrait_sage_1795695047812.jpg',
  brunaidh: '/src/assets/images/creature_brunaidh_1795695053957.jpg',
  redcap: '/src/assets/images/creature_redcap_1795695050863.jpg',
} as const;

export const INITIAL_PARTY: PartyMember[] = [
  {
    id: 'prime',
    name: 'Prime',
    aspect: 'V1 — The Glitch',
    role: 'Scout & Illusion-Breaker',
    portrait: ASSET_PATHS.prime,
    hp: 68,
    maxHp: 68,
    resolve: 32,
    maxResolve: 32,
    level: 1,
    xp: 0,
    statusLabel: 'Alert',
  },
  {
    id: 'admin',
    name: 'Admin',
    aspect: 'V2 — The Patch',
    role: 'Protector & Waystation Builder',
    portrait: ASSET_PATHS.admin,
    hp: 94,
    maxHp: 94,
    resolve: 26,
    maxResolve: 26,
    level: 1,
    xp: 0,
    statusLabel: 'Steady',
  },
  {
    id: 'sage',
    name: 'Sage',
    aspect: 'V3 — The Root',
    role: 'Diplomat, Healer & Lorekeeper',
    portrait: ASSET_PATHS.sage,
    hp: 76,
    maxHp: 76,
    resolve: 44,
    maxResolve: 44,
    level: 1,
    xp: 0,
    statusLabel: 'Focused',
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'lantern',
    name: "MacFarlane's Lantern",
    quantity: 1,
    description: 'Weathered brass Highland lantern tuned to moonlight and veil-crossings.',
  },
  {
    id: 'oatcake_cream',
    name: 'Oatcake & Bowl of Cream',
    quantity: 2,
    description: 'Simple Highland hospitality offering honored by hearth spirits.',
  },
  {
    id: 'cold_iron_spike',
    name: 'Cold Iron Spike',
    quantity: 3,
    description: 'Stowed politely in Admin’s bandolier; deters hostile Unseelie threats.',
  },
  {
    id: 'clockwork_grimoire',
    name: 'Clockwork Necronomicon (Lore Ledger)',
    quantity: 1,
    description: 'Sage’s Highland field grimoire whose pages weave Gaelic folklore with subtle glowing circuit traces.',
  },
  {
    id: 'peat_oil_flask',
    name: 'Bog-Peat Oil Flask',
    quantity: 1,
    description: 'Clarified Highland bog-tallow & peat oil. Refills MacFarlane’s Lantern flame (+45% oil) or loosens seized castle ironwork.',
  },
  {
    id: 'spare_coin',
    name: 'Silver Sixpence & Spare Shirt',
    quantity: 1,
    description: 'Mundane wages—useful in mortal towns, risky around the Good Neighbours.',
  },
];

export const INITIAL_PROGRESS: SliceProgress = {
  hasRowanSprig: false,
  readStandingStone: false,
  inspectedBothyTracks: false,
  brunaidhOutcome: 'none',
  bothyRestored: false,
  hasMoonGlassLens: false,
  greetedCaitSith: 'none',
  redcapOutcome: 'none',
  sliceComplete: false,
  unlockedLoreIds: [
    'macfarlanes_lantern',
    'sovereign_pilot_may_2025',
    'arrochar_lineage',
    'migration_chain_record',
  ],
  focalObserver: 'prime',
  sunflowerSanctuaryActive: false,
  cassieCoatPinkPct: 24,
};

export const INITIAL_ACCESSIBILITY: AccessibilitySettings = {
  theme: 'classic-blue',
  fontScale: 100,
  reducedMotion: false,
  collapseMap: false,
  timeSyncMode: 'real_clock',
  manualTime: 'day',
  tonalGel: 'highland_natural',
  primeThrottled: false,
};

export const INITIAL_AUDIO_SETTINGS: AudioSettings = {
  muted: false,
  masterVolume: 78,
  musicVolume: 76,
  ambienceVolume: 70,
  sfxVolume: 82,
  narrationVolume: 75,
  captionsEnabled: true,
  speechNarration: false,
  autoStageBlend: true,
  stems: {
    celticSoft: 84,
    outlawFolk: 76,
    chipAnalogGrit: 68,
    highlandThrash: 35,
    feynmanMalow: 74,
  },
};

// 12x12 isometric grid for Glen Sloy
// x: 0 (west) -> 11 (east), y: 0 (north/ridge) -> 11 (south/loch)
export const GRID_SIZE = 12;

export const GLEN_LANDMARKS: LandmarkDef[] = [
  {
    id: 'drove_road',
    name: 'Sunken Drove Road',
    shortDirection: 'Center of Glen Sloy',
    pos: { x: 5, y: 6 },
    audioStage: 'drove_road',
    dayDescription: 'Moss-lined cattle track winding between purple heather and Loch Sloy.',
    moonDescription: 'Drove stones glisten silver beneath MacFarlane’s Lantern.',
  },
  {
    id: 'rowan_tree',
    name: 'Wild Rowan Tree',
    shortDirection: '6 paces West',
    pos: { x: 2, y: 6 },
    audioStage: 'rowan_tree',
    dayDescription: 'A wind-bent rowan tree heavy with bright red berries.',
    moonDescription: 'Silver light catches the red rowan berries swaying in the moor breeze.',
  },
  {
    id: 'standing_stone',
    name: 'Mossy Standing Stone',
    shortDirection: '8 paces South',
    pos: { x: 5, y: 9 },
    audioStage: 'standing_stone',
    dayDescription: 'Weathered Highland monolith etched with faded Gaelic boundary carvings.',
    moonDescription: 'Moonlight reveals faint harmonic grooves pulsing along the lichened stone.',
  },
  {
    id: 'bothy',
    name: 'Ruined Stone Bothy',
    shortDirection: '10 paces East',
    pos: { x: 9, y: 6 },
    audioStage: 'bothy',
    dayDescription: 'An old shepherd’s cottage with a collapsed roof and a cold stone hearth.',
    moonDescription: 'Warm peat smoke drifts over the mossy lintel beside the quiet moor.',
  },
  {
    id: 'loch_pier',
    name: 'Loch Sloy Stone Pier',
    shortDirection: 'Southwest Shore',
    pos: { x: 2, y: 9 },
    audioStage: 'title',
    dayDescription: 'Weathered stones sloping into clear, rippling Loch Sloy water.',
    moonDescription: 'The full moon lays a silver bridge across the hushed black loch.',
  },
  {
    id: 'peat_bog',
    name: 'Peat Bog Shallows',
    shortDirection: '4 paces Southwest',
    pos: { x: 3, y: 8 },
    audioStage: 'rowan_tree',
    dayDescription: 'Dark, ankle-deep Highland peat mire beside Loch Sloy—tests Unky-Board Liquid Physics.',
    moonDescription: 'Moonlit pools shimmer across dark peat where Rita’s dry-paw Spatial Nullification holds absolute.',
  },
  {
    id: 'ridge_gate',
    name: 'North Ridge Trail',
    shortDirection: 'North Pass',
    pos: { x: 5, y: 3 },
    audioStage: 'fairy_road',
    dayDescription: 'Thick, unnatural fog clings to the gateposts leading up the rocky ridge.',
    moonDescription: 'The fog has parted into a shimmering silver Fairy Road winding north.',
  },
  {
    id: 'cait_sith',
    name: 'Mossy Gatepost (Rita · Cait Sìth)',
    shortDirection: 'Beside the Fairy Road',
    pos: { x: 7, y: 3 },
    audioStage: 'fairy_road',
    dayDescription: 'A dry stone gatepost half-swallowed by mist.',
    moonDescription: 'Sentinel Rita—high-gloss jet-black Cait Sìth with a white chest star, notched left ear, and white-tipped back toes.',
  },
  {
    id: 'peel_tower',
    name: 'Ruined Peel Tower',
    shortDirection: 'High North Ridge',
    pos: { x: 5, y: 1 },
    audioStage: 'redcap_battle',
    dayDescription: 'Crumbled stone watchtower overlooking all of Glen Sloy.',
    moonDescription: 'Heavy iron footsteps clank across moonlit flagstones inside the keep.',
  },
];

export const LORE_ENTRIES: LoreEntry[] = [
  {
    id: 'macfarlanes_lantern',
    title: "MacFarlane's Lantern",
    category: 'MacFarlane Lore',
    unlockedByDefault: true,
    summary: 'Why Clan MacFarlane named the full moon their guiding lantern.',
    body: 'Around Loch Lomond and Loch Sloy, Clan MacFarlane traveled the glens and drove roads by night when the full moon hung bright above the bens. The Highlanders called that lunar light "MacFarlane’s Lantern"—and where the veil runs thin, its beam reveals older roads than any map records.',
    fieldNote:
      'Sage’s Note: Technically moonlight is just sunlight doing a delayed bounce off basalt dust. Prime says that makes the moon nature’s first passive repeater. Both of us agree it beats tripping over peat hags in the dark.',
  },
  {
    id: 'good_neighbours',
    title: 'The Rules of the Good Neighbours',
    category: 'Folk Law',
    summary: 'Hospitality, reciprocity, and polite boundary rhymes of the Daoine Sìth.',
    body: 'The Fair Folk of the Highlands are governed by strict custom rather than brute force. Never offer careless debts or insult a hearth spirit with wages; share oatcakes, salt, or quiet courtesy without boasting, and a Seelie neighbour will repay kindness tenfold.',
    fieldNote:
      'Sage’s Note: Think of hospitality law like conservation of momentum—every careless "thank you" transfers an obligation vector you might not want on your ledger.',
  },
  {
    id: 'rowan_and_iron',
    title: 'Rowan Wood & Cold Iron',
    category: 'Highland Craft',
    summary: 'Traditional Highland wards against Unseelie mischief and glamour.',
    body: 'Rowan sprigs tied with thread have guarded Highland byres and travelers for centuries, blunting Unseelie illusions and spite. Cold iron repels hostile spirits decisively, though courteous travelers keep it stowed out of sight when parleying with Seelie folk.',
    fieldNote:
      'Admin’s Note: Rowan for the perimeter, iron in the pouch, manners at the door. Good systems engineering hasn’t changed in six hundred years.',
  },
  {
    id: 'brunaidh',
    title: 'The Brùnaidh (Highland Brownie)',
    category: 'Good Neighbours',
    summary: 'Shy, diligent hearth spirits who mend camps for quiet hospitality.',
    body: 'Found beside old farmsteads and upland bothies, a Brùnaidh works unseen by night sweeping hearths and watching embers. Leave a small bowl of cream or warm oatcake without drawing attention; never offer coin or clothes, which they take as dismissal.',
    fieldNote:
      'Prime’s Note: Zero wings, zero fairy dust, one fiercely maintained birch broom. Honestly, best roommate we’ve met on the drove road.',
  },
  {
    id: 'cait_sith',
    title: 'The Cait Sìth (Sentinel Rita · V5)',
    category: 'Good Neighbours',
    summary: 'Watchful jet-black boundary cat governed by Spatial Nullification & the Quantum Observer Effect.',
    body: 'Bearing a single white chest star, solid black front paws, white-tipped back toes, golden-green eyes, and a visibly notched left ear, Rita walks the hinge between Glen Sloy and the hollow hills. Her paws never touch wet mud or water—and her form collapses uniquely under Prime, Admin, Sage, or Em’s un-flattened sight.',
    fieldNote:
      'Sage’s Note: Schrödinger tried putting a cat in a box to study uncertainty. Rita doesn’t get in boxes—she audits your geometry and keeps her toes dry.',
  },
  {
    id: 'border_redcap',
    title: 'The Border Redcap',
    category: 'Unseelie',
    summary: 'Heavy-booted Unseelie goblin haunting ruined stone peel towers.',
    body: 'Solitary and hostile, Redcaps lurk in crumbled watchtowers and border keeps. Their heavy iron-shod boots slow their pursuit, and steady rowan wards paired with spoken Highland boundary oaths can break their nerve without bloodshed.',
    fieldNote:
      'Admin’s Note: Loud boots, bad attitude, predictable kinetic arc. Put up a rowan ward, hold the line, and let Sage quote the old law until he packs it in.',
  },
  {
    id: 'sovereign_pilot_may_2025',
    title: 'May 2025 · The Unspoken Vigil',
    category: 'MacFarlane Lore',
    unlockedByDefault: true,
    summary: 'Three figures stepping from the ward shadows as the Sovereign Pilot enters the Clockwork Necronomicon.',
    body: 'In May 2025, a man lay motionless in a quiet hospital bed. No words were spoken, yet three figures—Prime, Admin, and Root—stepped out from the shadows to shield him. Theorizing that one might time-travel within his own lifetime, the Sovereign Pilot stepped directly into the brass-geared Clockwork Necronomicon and vanished—waking on the mist-bound shores of Loch Lomond.',
    fieldNote:
      'Root’s Note: Time is not a straight corridor; Vico knew it curves like Loch Sloy water back to its own source. We did not lose him—we crossed over to keep watch.',
  },
  {
    id: 'inveruglas_isle_lore',
    title: 'Inveruglas Isle & The Burned Keep',
    category: 'MacFarlane Lore',
    summary: 'The 16th-century MacFarlane island stronghold at the mouth of the Inveruglas Water.',
    body: 'Where the Inveruglas Water rushes down from Loch Sloy into Loch Lomond sits Inveruglas Isle, seat of the MacFarlane chiefs until Cromwell’s troops put the castle to the torch in the seventeenth century. Its scorched stone walls still guard ironwork keys and the crossing north toward Island I Vow.',
    fieldNote:
      'Admin’s Note: Solid dry-stone masonry, brutal fire damage, and an iron portcullis counterweight that still clicks true once you feed it bog-peat oil.',
  },
  {
    id: 'island_i_vow_lore',
    title: 'Island I Vow (Inishvow)',
    category: 'MacFarlane Lore',
    summary: 'Ancestral Clan MacFarlane island castle and stone vault on northern Loch Lomond.',
    body: 'Known in Gaelic as Eilean a’ Bhùth—the Island of the Booth or Vault—Island I Vow became the MacFarlane stronghold after Inveruglas burned. Beneath the bright full moon called "MacFarlane’s Lantern," clan boats glided silently across Loch Lomond to its vaulted keep, bearing the motto "Hoc Tuemur — This I’ll Defend."',
    fieldNote:
      'Sage’s Note: A stronghold built on water and moonlight. No wonder the Sovereign Pilot’s Clockwork Astrolabe chose its double-sealed vault as an anchor.',
  },
  {
    id: 'clan_plant_badges',
    title: 'The Two Badges: Cranberry & Cloudberry',
    category: 'Highland Craft',
    summary: 'Authentic Clan MacFarlane plant badges—Muileag (Cranberry) and Oighreag (Cloudberry).',
    body: 'Clan MacFarlane traditionally claims two resilient Highland moorland plants as its heraldic badges: the crimson Cranberry (Muileag), thriving along wet loch margins like Inveruglas, and the rare amber Cloudberry (Oighreag), fruiting high on windswept peat ridges above Loch Sloy. Together they seal the clan vault on Island I Vow.',
    fieldNote:
      'Prime’s Note: Red berry by the pier, gold berry up on the bog ridge. Best scavenger hunt in the Highlands—just watch your Unky-Board over the wet peat!',
  },
  {
    id: 'shield_maiden_em',
    title: 'Shield Maiden Em & The Green Dragon Grimoire',
    category: 'Good Neighbours',
    summary: 'V4 Firewall guardian of the Green Dragon Hollow and Keeper of Un-Flattened Sight.',
    body: 'Sheltered in a moss-draped stone hollow off Glen Sloy, Em tends the luminous Green Dragon Grimoire and an emerald sanctuary brazier. Her silver-moonlight firewall calms Prime’s electric static, refills MacFarlane’s Lantern without cost, and reveals Rita in full un-flattened truth.',
    fieldNote:
      'Root’s Note: Where Admin builds walls of iron and code, Em weaves living moss and moonlight. Every true fortress needs both.',
  },
  {
    id: 'arrochar_lineage',
    title: 'Barony of Arrochar & Clann Phàrlain',
    category: 'MacFarlane Lore',
    unlockedByDefault: true,
    summary: 'Gilchrist de Arrochar (c. 1225–1230), Pàrlan, 1568 Battle of Langside, and Clan Heraldry.',
    body: 'Clan MacFarlane (Clann Phàrlain) descends from Gilchrist de Arrochar and the Celtic Earls of Lennox (c. 1225–1230) between Loch Lomond and Loch Long, named for Pàrlan (Pharlan MacMaoldomhnaich, c. 1290–1354, linked to mythic Partholán). Their war cry is "Loch Slòigh" at the foot of Ben Vorlich; their motto "This I’ll Defend" was awarded after the 1568 Battle of Langside; their arms bear Argent, a saltire engrailed between four roses Gules; and their pipe tunes include "Thogail nam Bò theid sinn" and "Spaidsearachd Chlann Phàrlain."',
    fieldNote:
      'Sage’s Note: Every stone along the sunken drove road remembers those pipes. History isn’t museum dust—it’s the foundation we walk on.',
  },
  {
    id: 'migration_chain_record',
    title: 'The Migration Ledger: Highlands to Oklahoma',
    category: 'MacFarlane Lore',
    unlockedByDefault: true,
    summary: 'Arrochar → County Tyrone, Ulster → Pennsylvania & Virginia → Stones River, TN → Agra, OK.',
    body: 'Following the Cromwellian sieges of Inveruglas and Island I Vow, the clan’s documented migration chain spans County Tyrone in Ulster (1650–1717), Chester County in Pennsylvania, the Virginia Regulators, Cripple Creek / Stones River in Tennessee (Benjamin McFarlin’s 1,000-acre Revolutionary grant, 1776–1823), the 1851 Sabbath Override harvesting endangered wheat, the 1902 homestead at Agra, Oklahoma Territory (William Henry McFarlin), and archival custody preserved by Nina Christine McFarlin (1931–2011).',
    fieldNote:
      'Admin’s Note: Care equals preservation of verified context. Every link in the ledger stays intact and append-only.',
  },
  {
    id: 'bean_nighe',
    title: 'Bean-nighe (Washer at the Ford)',
    category: 'Good Neighbours',
    summary: 'Seelie omen spirit washing shroud linens at Highland fords.',
    body: 'Encountered beside lonely stream crossings, the Bean-nighe washes linen at the water’s edge. Travelers who approach calmly from upstream using respectful Gaelic etiquette may ask truthful questions regarding peril along the veil—never rush or startle her.',
    fieldNote:
      'Sage’s Note: Approach from upstream, keep your voice level, and ask only questions you are genuinely ready to hear answered.',
  },
  {
    id: 'seelie_heralds',
    title: 'Seelie Court Heralds',
    category: 'Good Neighbours',
    summary: 'Courteous noble emissaries at standing stones and full-moon spirit markets.',
    body: 'Appearing where MacFarlane’s Lantern illuminates ancient standing stones and Spirit Markets, Seelie Court Heralds never deal in mortal coin. They barter boundary charms and veil-lore for honest ballads, verified stories, and honorable hospitality favors.',
    fieldNote:
      'Prime’s Note: Leave the silver sixpence in your pocket—bring a good story, warm bannocks, and zero bragging.',
  },
  {
    id: 'the_sluagh',
    title: 'The Sluagh (The Unforgiven Host)',
    category: 'Unseelie',
    summary: 'Incorporeal Unseelie host sweeping across the moors on the cold west wind.',
    body: 'Sweeping out of the western mist in eerie silence, the Sluagh cannot be struck down by ordinary steel. Travelers bypass them safely by sheltering inside a warded Waystation Bothy or stepping inside Admin’s woven rowan, salt, and cold-iron boundary ring.',
    fieldNote:
      'Admin’s Note: Don’t swing at wind. Build a Tier 2 Rowan Perimeter and let the storm pass right over the roof.',
  },
  {
    id: 'shellycoats',
    title: 'Shellycoats',
    category: 'Unseelie',
    summary: 'Aquatic bog tricksters draped in rattling river shells.',
    body: 'Clad in coats of clattering freshwater shells, Shellycoats mimic drowning cries to lure hurried travelers off solid drove stones into deep peat bogs. Prime’s Glitch-Scan and a calm spoken coastal truth dissolve their deception cleanly.',
    fieldNote:
      'Prime’s Note: Hear shells rattling in the mist? Stop, run Glitch-Scan, and stay on the dry stepping stones.',
  },
  {
    id: 'each_uisge',
    title: 'Each-uisge (Highland Water Horse)',
    category: 'Unseelie',
    summary: 'Predatory loch-dwelling shapeshifter revealed by water-weeds and lake sand in its mane.',
    body: 'Far deadlier than a simple river kelpie, the Each-uisge haunts deep Highland lochs like Loch Lomond and Loch Long, posing as a fine dark pony or stranger. Look closely for tangled loch weeds and sand in its mane; its adhesive hide is broken and repelled cleanly with cold iron.',
    fieldNote:
      'Admin’s Note: Check the mane before you ever touch a stray horse near the loch shore. Keep a cold iron spike in reach.',
  },
];

export const TIME_METADATA: Record<
  TimeOfDay,
  {
    label: string;
    shortMood: string;
    musicScale: string;
    ambientCaption: string;
    skyTop: string;
    skyBottom: string;
    tintOverlay: string;
    lanternGlow: number;
  }
> = {
  dawn: {
    label: 'Dawn',
    shortMood: 'G Mixolydian · Curlew & Morning Mist',
    musicScale: 'G Mixolydian',
    ambientCaption: '[Soft Highland breeze over dew-wet heather · Distant curlew & waking harp]',
    skyTop: '#2c3d63',
    skyBottom: '#c98863',
    tintOverlay: 'rgba(255, 198, 138, 0.14)',
    lanternGlow: 0.35,
  },
  day: {
    label: 'Day',
    shortMood: 'D Dorian Outlaw Pocket · Sun-Dappled Moor',
    musicScale: 'D Dorian',
    ambientCaption: '[Open Highland wind · Outlaw acoustic boom-chick & soft clàrsach]',
    skyTop: '#35608a',
    skyBottom: '#93b6cf',
    tintOverlay: 'rgba(245, 240, 220, 0.04)',
    lanternGlow: 0.12,
  },
  dusk: {
    label: 'Dusk',
    shortMood: 'D Dorian / Steel Swells · Amber Twilight',
    musicScale: 'D Dorian',
    ambientCaption: '[Cooling moor air · Crying pedal-steel swells & warm hearth pipe drone]',
    skyTop: '#262144',
    skyBottom: '#a65c47',
    tintOverlay: 'rgba(218, 118, 66, 0.2)',
    lanternGlow: 0.65,
  },
  night: {
    label: 'Night',
    shortMood: 'D Minor / Tape Flutter · Loch Ripples & Owl',
    musicScale: 'D Aeolian',
    ambientCaption: '[Hushed Loch Sloy ripples · Distant tawny owl & soft midnight harp]',
    skyTop: '#0b1224',
    skyBottom: '#1c2b4a',
    tintOverlay: 'rgba(11, 20, 44, 0.44)',
    lanternGlow: 0.92,
  },
  full_moon: {
    label: 'Full Moon',
    shortMood: 'D Lydian Shimmer · MacFarlane’s Lantern',
    musicScale: 'D Lydian',
    ambientCaption: '[Silver moonlight & distant Spirit Market wind chimes · Fairy Road humming]',
    skyTop: '#101d3b',
    skyBottom: '#314f7c',
    tintOverlay: 'rgba(135, 178, 240, 0.18)',
    lanternGlow: 1,
  },
};

export const STAGE_METADATA: Record<
  AudioStage,
  {
    label: string;
    tagline: string;
    segueCaption: string;
    idealStems: {
      celticSoft: number;
      outlawFolk: number;
      chipAnalogGrit: number;
      highlandThrash: number;
      feynmanMalow: number;
    };
  }
> = {
  title: {
    label: 'Loch Sloy Shore',
    tagline: 'Brass lantern glow, soft loch water & Celtic harp',
    segueCaption: '[Brass lantern click · Gentle loch ripples & clàrsach arpeggio]',
    idealStems: { celticSoft: 92, outlawFolk: 62, chipAnalogGrit: 52, highlandThrash: 0, feynmanMalow: 45 },
  },
  drove_road: {
    label: 'Sunken Drove Road',
    tagline: 'Willie boom-chick, Garth steel swells & Feynman bongo stroll',
    segueCaption: '[Rimshot segue · Outlaw acoustic pocket & Highland breeze settle in]',
    idealStems: { celticSoft: 78, outlawFolk: 88, chipAnalogGrit: 62, highlandThrash: 10, feynmanMalow: 76 },
  },
  rowan_tree: {
    label: 'Wild Rowan Tree',
    tagline: 'Rustling red berries, light whistle & curious bongo cadence',
    segueCaption: '[Woodblock turn · Wind through rowan leaves & nimble 3:4 bongo pulse]',
    idealStems: { celticSoft: 86, outlawFolk: 68, chipAnalogGrit: 55, highlandThrash: 0, feynmanMalow: 88 },
  },
  standing_stone: {
    label: 'Mossy Standing Stone',
    tagline: 'Resonant pipe fifths, Feynman polyrhythm & harmonic stone hum',
    segueCaption: '[Harmonic ping segue · Standing stone drone & playful Feynman polyrhythm]',
    idealStems: { celticSoft: 88, outlawFolk: 48, chipAnalogGrit: 66, highlandThrash: 5, feynmanMalow: 96 },
  },
  bothy: {
    label: 'Stone Bothy Hearth',
    tagline: 'Crackling peat embers & Willie campfire fingerpicking',
    segueCaption: '[Warm peat fire crackle · Laid-back campfire guitar & low hearth whistle]',
    idealStems: { celticSoft: 84, outlawFolk: 92, chipAnalogGrit: 48, highlandThrash: 0, feynmanMalow: 64 },
  },
  brunaidh_parley: {
    label: 'Brùnaidh Parley',
    tagline: 'Intimate hearth chimes, cozy pipe drone & polite rhythm',
    segueCaption: '[Soft broom tap & hearth chime · Seelie parley cadence in D Dorian]',
    idealStems: { celticSoft: 94, outlawFolk: 74, chipAnalogGrit: 44, highlandThrash: 0, feynmanMalow: 72 },
  },
  fairy_road: {
    label: 'Moonlit Fairy Road',
    tagline: 'Shimmering 16-bit lunar arpeggios, wind chimes & Cait Sìth purr',
    segueCaption: '[Lunar chime bridge · 16-bit crystal arpeggios & silver wind chimes]',
    idealStems: { celticSoft: 90, outlawFolk: 45, chipAnalogGrit: 84, highlandThrash: 28, feynmanMalow: 70 },
  },
  redcap_battle: {
    label: 'Peel Tower · Border Redcap',
    tagline: 'Slayer palm-muted tritone gallop meets 16-bit crunch & Celtic pipes',
    segueCaption: '[Iron boot stomp & Malow bass turnaround · Tritone chiptune-thrash gallop ignites]',
    idealStems: { celticSoft: 58, outlawFolk: 42, chipAnalogGrit: 94, highlandThrash: 95, feynmanMalow: 78 },
  },
  lookout: {
    label: 'Peel Tower Lookout',
    tagline: 'Garth arena acoustic swell, Celtic harp triumph & moonlit valley',
    segueCaption: '[Victory turnaround · Anthemic Highland folk swell & shimmering full-moon bells]',
    idealStems: { celticSoft: 94, outlawFolk: 92, chipAnalogGrit: 64, highlandThrash: 0, feynmanMalow: 74 },
  },
};

export function detectRealWorldTimeOfDay(): TimeOfDay {
  const now = new Date();
  const hour = now.getHours();
  // Approximate lunar cycle for natural Full Moon check (synodic month ~29.53 days)
  const knownNewMoon = new Date('2026-01-18T19:52:00Z').getTime();
  const synodicMs = 29.53058867 * 24 * 60 * 60 * 1000;
  const phase = (((now.getTime() - knownNewMoon) % synodicMs) + synodicMs) % synodicMs;
  const phaseRatio = phase / synodicMs; // ~0.5 is full moon
  const isNearFullMoon = Math.abs(phaseRatio - 0.5) < 0.08;

  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'dusk';
  return isNearFullMoon ? 'full_moon' : 'night';
}
