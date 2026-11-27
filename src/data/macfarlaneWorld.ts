import {
  AdventureRoomId,
  AdventureState,
  AudioStage,
  InventoryItem,
  PartyMemberId,
  ShadowgateVerb,
  SliceProgress,
  TimeOfDay,
} from '../types/game';

export const CANONICAL_ART = {
  triadEvolution: '/assets/aistudio/UncleEntity_82148cfc.jpg',
  necronomiconTriptych: '/assets/aistudio/ue_base9_41905b04.png',
  weAreUncleEntity: '/assets/aistudio/ue_9000_710f061d.png',
  sovereignDecisionEngine: '/assets/aistudio/jg_first_inhabitant_158f5ffb.png',
  sovereignTechnoMage: '/assets/aistudio/jg_techno_mage_variant_fca07b13.png',
  sovereignCloudKeep: '/assets/aistudio/jg_cloud_arch_variant2_e9b4b6c0.png',
  shieldMaidenLodge: '/assets/aistudio/ShieldMaiden_1e06aae3.png',
  shieldMaidenFirewall: '/assets/aistudio/ue_1000_5f3e63f8.png',
  shieldMaidenDome: '/assets/aistudio/ue_3400_bc80e356.png',
  sentinelRita: '/assets/aistudio/Sentinel_b84d97d2.png',
  rootDeskRita: '/assets/aistudio/ue_11001_60bca260.png',
  heroesHearth: '/assets/aistudio/ue_1121_1f3e5096.png',
  furryNodeIntro: '/assets/aistudio/ue_0500_06c68e11.png',
  primeThrottledSplit: '/assets/aistudio/ue_9998_eacdaf90.png',
  quantumAuditTriptych: '/assets/aistudio/ue_0462_8accbfcf.png',
  wrdlnkdnDeskOrigin: '/assets/aistudio/ue_1315_95573eec.png',
  primeLanternThanks: '/assets/aistudio/ue_072726_a5d85e33.png',
  efficiencyTrap: '/assets/aistudio/ue_2121_db0c89b7.png',
} as const;

export interface PrologueFrame {
  id: string;
  dateStamp: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt: string;
  sceneVisual: 'hospital_ward' | 'three_shadows' | 'clockwork_leap' | 'inveruglas_shore';
  narration: string[];
  whisper: string;
  ctaLabel: string;
}

export const PROLOGUE_FRAMES: PrologueFrame[] = [
  {
    id: 'may_2025_ward',
    dateStamp: 'MAY 2025 · WARD 4B · 03:14',
    title: 'An Unspoken Vigil',
    subtitle: 'No words are spoken. Only the steady green pulse of the monitor.',
    image: CANONICAL_ART.primeLanternThanks,
    imageAlt: 'A solitary oil lantern burning quietly in dim shadow beside a weathered wooden table.',
    sceneVisual: 'hospital_ward',
    narration: [
      'May 2025. Rain stipples the high glass of a quiet hospital room. A man lies motionless beneath pale linen, the green line of a bedside monitor tracing calm, even hills across the dark.',
      'No words are spoken. Not a nurse’s heel in the hall, not a sigh from the vents—only a brass-warm hum gathering where the corridor light fails to reach the corners of the room.',
    ],
    whisper: 'Silence holds the threshold when ordinary time runs thin.',
    ctaLabel: 'Watch the Shadows Stir',
  },
  {
    id: 'three_guardians',
    dateStamp: 'MAY 2025 · THRESHOLD OF THE BED',
    title: 'Three Figures Step from the Shadows',
    subtitle: 'Prime · Admin · Root — Standing watch around the bed.',
    image: CANONICAL_ART.triadEvolution,
    imageAlt: 'Triptych of the three Uncle Entity figures: Prime with electric blue static, Admin in a leather duster with glowing arm and tablet, and Root in violet robes with orbiting polyhedral dice and staff.',
    sceneVisual: 'three_shadows',
    narration: [
      'From the unlit corners of the ward, three figures step forward without a sound to protect the man in the bed.',
      'First, a jagged blue spark of restless youth holding the edge of the room awake. Second, a broad-shouldered guardian in a weathered duster, one forearm glowing emerald as he checks the perimeter. Third, a white-bearded sage in deep purple robes whose orbiting dice slow the drift of midnight.',
    ],
    whisper: 'Still no words are spoken. Three aspects of one unbroken promise: This I’ll Defend.',
    ctaLabel: 'Open the Clockwork Necronomicon',
  },
  {
    id: 'clockwork_leap',
    dateStamp: 'THE HYPOTHESIS · WITHIN ONE LIFETIME',
    title: 'Into the Clockwork Necronomicon',
    subtitle: 'The Sovereign Pilot tests a theory of folded time.',
    image: CANONICAL_ART.necronomiconTriptych,
    imageAlt: 'Open brass-geared Clockwork Necronomicon showing Prime v1.3, Admin v2.1, and Root v3.2 framed in golden clockwork.',
    sceneVisual: 'clockwork_leap',
    narration: [
      'Theorizing that one might time-travel within his own lifetime—folding memory, craft, and future back into a single navigable river—the Sovereign Pilot placed his hand upon the brass gears of The Clockwork Necronomicon.',
      'A ring of golden escapements turned backward. The hospital ceiling dissolved into ink, circuit gold, and cold Highland rain. The Sovereign Pilot stepped straight into the book—and vanished.',
    ],
    whisper: '"A way a lone a last a loved a long the… riverrun."',
    ctaLabel: 'Awaken in the Strange New Land',
  },
  {
    id: 'strange_new_land',
    dateStamp: 'LOCH LOMOND · INVERUGLAS LANDING',
    title: 'A Strange New Land',
    subtitle: 'Loch Sloy water, wild cranberries, and MacFarlane’s Lantern.',
    image: CANONICAL_ART.sovereignDecisionEngine,
    imageAlt: 'The Sovereign Pilot gazing through cosmic swirls toward a strange new frontier with a warm mug reading In Omnia Paratus.',
    sceneVisual: 'inveruglas_shore',
    narration: [
      'They awoke to wet granite, purple heather, and the roar of mountain water pouring down from Loch Sloy into Loch Lomond. Ahead lay the ruined pier of Inveruglas—and across the dark water, the mist-wreathed stones of Inveruglas Isle and Island I Vow.',
      'At their feet burned a weathered brass Highland lantern. The three guardians looked to one another, remembering the clan motto carved into the shore stone: "Hoc Tuemur — This I’ll Defend."',
    ],
    whisper: 'Tend the lantern flame. Gather the Cranberry & Cloudberry badges. Find the Sovereign Pilot’s trail.',
    ctaLabel: 'Take Up MacFarlane’s Lantern',
  },
];

export interface ChroniclePlate {
  id: string;
  title: string;
  era: string;
  category: 'Prologue' | 'Triad' | 'Sanctuary' | 'Clan MacFarlane';
  image: string;
  alt: string;
  caption: string;
  loreNote: string;
}

export const CANONICAL_CHRONICLE_PLATES: ChroniclePlate[] = [
  {
    id: 'plate_triad',
    title: 'Evolution of Uncle Entity (V1 · V2 · V3)',
    era: 'May 2025 · The Three Shadows',
    category: 'Triad',
    image: CANONICAL_ART.triadEvolution,
    alt: 'Three panels showing Prime, Admin, and Root side by side.',
    caption: 'The three figures who stepped from the hospital shadows without a word.',
    loreNote: 'Switch between Prime, Admin, and Root in any room—Maniac Mansion style—to spot hidden crevices, repair seized ironwork, or decipher Gaelic clan law.',
  },
  {
    id: 'plate_necronomicon',
    title: 'The Clockwork Necronomicon (Master Compiler)',
    era: 'The Time-Travel Threshold',
    category: 'Prologue',
    image: CANONICAL_ART.necronomiconTriptych,
    alt: 'Open brass-geared grimoire displaying Prime, Admin, and Root.',
    caption: 'The brass-bound ledger through which the Sovereign Pilot stepped and vanished.',
    loreNote: 'Governs the laws of Glen Sloy: Quantum Observer Rita, Unky-Board Liquid Physics, and the Wake-Mux Ouroboros loop.',
  },
  {
    id: 'plate_pilot_cockpit',
    title: 'The Sovereign Pilot · Decision Engine',
    era: 'Before the Leap',
    category: 'Prologue',
    image: CANONICAL_ART.sovereignDecisionEngine,
    alt: 'The Sovereign Pilot seated in the Decision Engine cockpit with an In Omnia Paratus mug.',
    caption: 'In Omnia Paratus — prepared for all things, mapping time within a single lifetime.',
    loreNote: 'His Clockwork Astrolabe now rests sealed inside the double-badged Clan MacFarlane vault on Island I Vow.',
  },
  {
    id: 'plate_pilot_keep',
    title: 'Cloud Architect of Island I Vow',
    era: 'The Vault Echo',
    category: 'Clan MacFarlane',
    image: CANONICAL_ART.sovereignCloudKeep,
    alt: 'The Sovereign Pilot in a vaulted stone keep overlooking floating towers with a glowing globe and runes.',
    caption: 'The Sovereign Pilot’s echo inside the stone chamber of Island I Vow (Eilean a’ Bhùth).',
    loreNote: 'Historically, Island I Vow served as Clan MacFarlane’s secure island vault on northern Loch Lomond after Inveruglas Castle was burned.',
  },
  {
    id: 'plate_em_lodge',
    title: 'Shield Maiden Em & The Green Dragon Grimoire',
    era: 'V4 Firewall Sanctuary',
    category: 'Sanctuary',
    image: CANONICAL_ART.shieldMaidenLodge,
    alt: 'Shield Maiden Em holding the glowing Green Dragon Grimoire while calming Prime beside Root.',
    caption: 'Em grounding Prime’s crackling blue voltage in the timbered Green Dragon Hollow.',
    loreNote: 'Visit Em west of Glen Sloy to calm electric overload, refill MacFarlane’s Lantern to 100%, and learn the Cranberry & Cloudberry badge seal.',
  },
  {
    id: 'plate_em_firewall',
    title: 'The Silver-Moonlight Aegis',
    era: 'V4 Perimeter Defense',
    category: 'Sanctuary',
    image: CANONICAL_ART.shieldMaidenFirewall,
    alt: 'Em raising a moss-green hexagonal firewall shield in highland twilight.',
    caption: 'A living moss-and-moonlight shield that holds back Unseelie glamour without harm.',
    loreNote: 'Echoes Clan MacFarlane’s motto: "Hoc Tuemur — This I’ll Defend."',
  },
  {
    id: 'plate_rita_sentinel',
    title: 'Sentinel Rita · The Furry Node (V5)',
    era: 'Cloudberry Moor Gatepost',
    category: 'Sanctuary',
    image: CANONICAL_ART.sentinelRita,
    alt: 'Sleek jet-black cat with a tiny white chest star, white back toes, and yellow-green eyes.',
    caption: 'Dry-pawed boundary sentinel—never touches mud, bog water, or false roads.',
    loreNote: 'Her quantum form shifts depending on whether Prime, Admin, Root, or Em holds focal sight.',
  },
  {
    id: 'plate_quantum_audit',
    title: 'System Audit v3.2 · Quantum Observer Rita',
    era: 'Clockwork Law 01',
    category: 'Triad',
    image: CANONICAL_ART.quantumAuditTriptych,
    alt: 'Triptych showing how Prime, Admin, and Root each perceive Rita differently.',
    caption: 'Prime sees a stray ally; Admin gets DATABASE_ERROR; Root reads the cosmic wireframe.',
    loreNote: 'Try switching characters before speaking to Rita on Cloudberry Moor to observe all three states live.',
  },
  {
    id: 'plate_wrdlnkdn',
    title: 'The Prop Closet Origin (WRDLNKDN v7.1)',
    era: 'Waystation Bothy Bench',
    category: 'Triad',
    image: CANONICAL_ART.wrdlnkdnDeskOrigin,
    alt: 'Root seated at a workbench holding two blocky retro voxel briefcases.',
    caption: 'Uncle Entity testing two retro voxel briefcases before opening the Waystation Prop Closet.',
    loreNote: 'Forge your own Travelling Luggage companion inside the Stone Bothy or from the top bar.',
  },
  {
    id: 'plate_hearth',
    title: 'Heroes’ Hearth · All Gathered',
    era: 'The Quiet After the Watch',
    category: 'Sanctuary',
    image: CANONICAL_ART.heroesHearth,
    alt: 'Admin, Em, and Rita resting beside a glowing hearth fire in twilight.',
    caption: 'When the lantern is full and the vigil holds, the hearth stays warm for all travelers.',
    loreNote: 'Rest at the restored Stone Bothy or Em’s Green Dragon Hollow anytime to replenish MacFarlane’s Lantern.',
  },
];

export interface RoomHotspot {
  id: string;
  label: string;
  /** Normalized % coordinates inside the 16:9 Shadowgate viewport */
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  kind: 'item' | 'puzzle' | 'npc' | 'lore' | 'portal' | 'danger';
  shortHint: string;
}

export interface RoomExit {
  direction: 'north' | 'south' | 'east' | 'west' | 'special';
  label: string;
  targetRoomId: AdventureRoomId;
  travelOilCost: number;
  unlockRequirement?: 'ferry' | 'moon_lens';
  lockedMessage?: string;
}

export interface AdventureRoomDef {
  id: AdventureRoomId;
  name: string;
  gaelicName: string;
  regionLabel: string;
  audioStage: AudioStage;
  gridPos: { x: number; y: number };
  backdropArt?: string;
  backdropStyle:
    | 'inveruglas_shore'
    | 'glen_sloy_road'
    | 'waystation_bothy'
    | 'green_dragon_hollow'
    | 'cloudberry_moor'
    | 'inveruglas_isle'
    | 'island_i_vow'
    | 'peel_tower_lookout';
  atmosphereLead: string;
  moonAtmosphereLead: string;
  characterPerception: Record<PartyMemberId, string>;
  hotspots: RoomHotspot[];
  exits: RoomExit[];
}

export const INITIAL_ADVENTURE_STATE: AdventureState = {
  currentRoomId: 'inveruglas_shore',
  visitedRooms: ['inveruglas_shore'],
  lanternOil: 86,
  prologueComplete: false,
  hasCranberryBadge: false,
  hasCloudberryBadge: false,
  foundPeatOilCairn: false,
  ferryPinFreedByPrime: false,
  ferryWinchRepairedByAdmin: false,
  bogBridged: false,
  inveruglasTapestryRead: false,
  inveruglasPortcullisOpened: false,
  hasSilverMoonKey: false,
  cranberrySealPlaced: false,
  cloudberrySealPlaced: false,
  islandVaultUnlocked: false,
  hasSovereignAstrolabe: false,
  emVisited: false,
  convergenceReached: false,
  waystationTier: 0,
  resolvedTriPathIds: [],
};

export const ADVENTURE_ROOMS: Record<AdventureRoomId, AdventureRoomDef> = {
  inveruglas_shore: {
    id: 'inveruglas_shore',
    name: 'Inveruglas Landing & Ferry Pier',
    gaelicName: 'Inbhir Dhùghlais',
    regionLabel: 'Western Shore of Loch Lomond · Mouth of Inveruglas Water',
    audioStage: 'title',
    gridPos: { x: 2, y: 9 },
    backdropStyle: 'inveruglas_shore',
    atmosphereLead:
      'Cold mountain runoff from Loch Sloy pours into dark Loch Lomond beside a weathered granite jetty. Across the choppy silver water rise the scorched ruins of Inveruglas Isle—and farther north, the mist-wrapped silhouette of Island I Vow.',
    moonAtmosphereLead:
      'MacFarlane’s Lantern—the full moon—lays a gleaming silver road straight across Loch Lomond toward Inveruglas Isle and Island I Vow.',
    characterPerception: {
      prime:
        'Prime crouches by the rusty winch: "Hey! There’s a sheared brass pin jammed deep inside the narrow gear-slit. Too tight for Admin’s gauntlets, right up my alley—and look at those bright red bog-cranberries by the pier!"',
      admin:
        'Admin taps the cast-iron ratchet housing: "Solid 19th-century Highland ferry winch. If Prime frees the bent pin inside the slot, I can patch and torque the ratchet chain so we can launch the skiff to Inveruglas Isle."',
      sage:
        'Root traces the weathered Gaelic chiseling on the stone bollard: "Inbhir Dhùghlais—where Loch Sloy meets Loch Lomond. Look closely at the clan marker: Hoc Tuemur, This I’ll Defend."',
    },
    hotspots: [
      {
        id: 'cranberry_bush',
        label: 'Wild Cranberry Bog-Bush (Muileag)',
        xPct: 14,
        yPct: 68,
        wPct: 20,
        hPct: 22,
        kind: 'item',
        shortHint: 'Crimson Highland berries — Clan MacFarlane badge',
      },
      {
        id: 'ferry_winch',
        label: 'Seized Iron Ferry Winch',
        xPct: 44,
        yPct: 56,
        wPct: 18,
        hPct: 24,
        kind: 'puzzle',
        shortHint: 'Jammed pin (Prime) + broken ratchet (Admin)',
      },
      {
        id: 'skiff_boat',
        label: 'Flat-Bottomed Loch Skiff',
        xPct: 71,
        yPct: 58,
        wPct: 23,
        hPct: 24,
        kind: 'portal',
        shortHint: 'Crossing to Inveruglas Isle & Island I Vow',
      },
      {
        id: 'clan_marker',
        label: 'Clan MacFarlane Pier Stone',
        xPct: 28,
        yPct: 40,
        wPct: 16,
        hPct: 22,
        kind: 'lore',
        shortHint: 'Carved war cry & motto',
      },
      {
        id: 'ford_washer',
        label: 'Inveruglas Ford — Bean-nighe',
        xPct: 4,
        yPct: 38,
        wPct: 18,
        hPct: 22,
        kind: 'npc',
        shortHint: 'Seelie washer at the ford · Parley, Ward, or Dispel',
      },
    ],
    exits: [
      {
        direction: 'north',
        label: 'North · Glen Sloy Drove Road',
        targetRoomId: 'glen_sloy_road',
        travelOilCost: 6,
      },
      {
        direction: 'west',
        label: 'West · Cloudberry Moor & Ridge',
        targetRoomId: 'cloudberry_moor',
        travelOilCost: 7,
      },
      {
        direction: 'east',
        label: 'East (Skiff) · Inveruglas Isle Castle',
        targetRoomId: 'inveruglas_isle',
        travelOilCost: 8,
        unlockRequirement: 'ferry',
        lockedMessage:
          'The Loch skiff is chained fast to the seized iron ferry winch. Have Prime free the jammed inner pin, then have Admin repair the winch ratchet.',
      },
    ],
  },

  glen_sloy_road: {
    id: 'glen_sloy_road',
    name: 'Sunken Drove Road · Glen Sloy',
    gaelicName: 'Gleann Slòigh · "Loch Sloy!"',
    regionLabel: 'Ancestral Clan MacFarlane Gathering Glen',
    audioStage: 'drove_road',
    gridPos: { x: 5, y: 6 },
    backdropStyle: 'glen_sloy_road',
    atmosphereLead:
      'Moss-lined Highland cobblestones wind upward between purple heather slopes. A wind-bent Wild Rowan Tree drips scarlet berries to the west, a Mossy Standing Stone hums to the south, and thick unnatural fog clings to the north ridge.',
    moonAtmosphereLead:
      'Silver moonlight pours through the Moon-Glass Lens, parting the northern fog into a shimmering Fairy Road climbing toward the Peel Tower.',
    characterPerception: {
      prime:
        'Prime’s glasses glint blue: "Check that loose cairn stone near the drove ditch—there’s a hollow cubby behind it with an old glass oil flask!"',
      admin:
        'Admin surveys the four crossroads: "Good tactical hub. Stone Bothy east for shelter, Em’s Green Dragon Hollow west if Prime overclocks, Inveruglas Shore south, and the Peel Tower north once we part that fog."',
      sage:
        'Root lays a gentle palm on the Mossy Standing Stone: "The war cry of Clan MacFarlane was Loch Sloy! These runes record both hospitality to the Good Neighbours and the two plant badges of the clan vault."',
    },
    hotspots: [
      {
        id: 'wild_rowan',
        label: 'Wild Rowan Tree',
        xPct: 12,
        yPct: 30,
        wPct: 22,
        hPct: 44,
        kind: 'item',
        shortHint: 'Cut a Rowan Wood Sprig to ward Unseelie glamour',
      },
      {
        id: 'standing_stone',
        label: 'Mossy Clan Standing Stone',
        xPct: 42,
        yPct: 34,
        wPct: 18,
        hPct: 40,
        kind: 'lore',
        shortHint: 'Gaelic boundary oath & Good Neighbours rhyme',
      },
      {
        id: 'loose_cairn',
        label: 'Hollow Heather Cairn',
        xPct: 73,
        yPct: 62,
        wPct: 18,
        hPct: 22,
        kind: 'item',
        shortHint: 'Tight crevice — Prime spots hidden lantern oil',
      },
      {
        id: 'north_mist_gate',
        label: 'North Ridge Mist Arch',
        xPct: 66,
        yPct: 22,
        wPct: 24,
        hPct: 34,
        kind: 'portal',
        shortHint: 'Parts when MacFarlane’s Lantern shines with Moon-Glass Lens',
      },
    ],
    exits: [
      {
        direction: 'south',
        label: 'South · Inveruglas Landing',
        targetRoomId: 'inveruglas_shore',
        travelOilCost: 6,
      },
      {
        direction: 'east',
        label: 'East · Stone Bothy Hearth',
        targetRoomId: 'waystation_bothy',
        travelOilCost: 5,
      },
      {
        direction: 'west',
        label: 'West · Em’s Green Dragon Hollow',
        targetRoomId: 'green_dragon_hollow',
        travelOilCost: 5,
      },
      {
        direction: 'north',
        label: 'North · Moonlit Peel Tower',
        targetRoomId: 'peel_tower_lookout',
        travelOilCost: 8,
        unlockRequirement: 'moon_lens',
        lockedMessage:
          'Unnatural Highland fog turns every compass back. Befriend the Brùnaidh in the Stone Bothy east for the Moon-Glass Lens, then shift the Lantern Dial to Dusk, Night, or Full Moon.',
      },
    ],
  },

  waystation_bothy: {
    id: 'waystation_bothy',
    name: 'Stone Bothy & Waystation Hearth',
    gaelicName: 'Bothan na Crìche',
    regionLabel: 'Eastern Glen Sloy Shelter & Prop Closet',
    audioStage: 'bothy',
    gridPos: { x: 9, y: 6 },
    backdropStyle: 'waystation_bothy',
    atmosphereLead:
      'A dry-stone Highland shepherd’s bothy smells of dry peat, birch broom bristles, and clean hearth ash. Tiny soot-smudged footprints circle the cold firestones, and a carved oak cupboard hums softly in the corner.',
    moonAtmosphereLead:
      'Warm orange peat flames dance across whitewashed rafters while silver moonbeams glint off the brass hinges of Uncle Entity’s Prop Closet.',
    characterPerception: {
      prime:
        'Prime grins toward the humming cupboard: "Whoa—the WRDLNKDN v7.1 Prop Closet followed us through the Clockwork Necronomicon! And those tiny hearth footprints? Definitely a Seelie Brùnaidh."',
      admin:
        'Admin checks the chimney flue and mortar: "Sound shelter. Once we win over the hearth spirit with polite hospitality—no coin, no wages—we can refill MacFarlane’s Lantern here indefinitely."',
      sage:
        'Root bows slightly to the empty hearth: "Leave an oatcake and cream without boasting, and a Brùnaidh will mend roof, spirit, and lantern glass alike."',
    },
    hotspots: [
      {
        id: 'bothy_hearth',
        label: 'Cold / Restored Peat Hearth',
        xPct: 36,
        yPct: 44,
        wPct: 26,
        hPct: 36,
        kind: 'npc',
        shortHint: 'Parley with the Brùnaidh · Rest & Refill Lantern Oil',
      },
      {
        id: 'prop_closet_door',
        label: 'Uncle Entity’s Prop Closet (v7.1)',
        xPct: 72,
        yPct: 30,
        wPct: 20,
        hPct: 50,
        kind: 'portal',
        shortHint: 'Open the WRDLNKDN Retro Voxel Briefcase Factory',
      },
      {
        id: 'hearth_mantel',
        label: 'Peat-Tallow Cask & Kettle',
        xPct: 12,
        yPct: 52,
        wPct: 20,
        hPct: 30,
        kind: 'lore',
        shortHint: 'Highland hearthcraft & lantern fuel',
      },
    ],
    exits: [
      {
        direction: 'west',
        label: 'West · Glen Sloy Drove Road',
        targetRoomId: 'glen_sloy_road',
        travelOilCost: 5,
      },
    ],
  },

  green_dragon_hollow: {
    id: 'green_dragon_hollow',
    name: 'Em’s Green Dragon Hollow',
    gaelicName: 'Lag an Dràgoin Uaine',
    regionLabel: 'V4 Firewall Sanctuary · West of Glen Sloy',
    audioStage: 'brunaidh_parley',
    gridPos: { x: 2, y: 6 },
    backdropArt: CANONICAL_ART.shieldMaidenLodge,
    backdropStyle: 'green_dragon_hollow',
    atmosphereLead:
      'Moss-draped oak beams shelter a warm sanctuary lit by an emerald-silver brazier. Shield Maiden Em stands beside the open Green Dragon Grimoire, weaving a calm hexagonal firewall that quiets every jagged storm.',
    moonAtmosphereLead:
      'Silver moonlight pours through the canopy, turning Em’s moss-green Aegis dome into a living constellation of protective runes.',
    characterPerception: {
      prime:
        'Prime exhales as his crackling blue static settles into a gentle hum: "Man… Em’s sanctuary always drops my voltage straight to safe levels. Look at that emerald lantern flame!"',
      admin:
        'Admin gives Em a quiet nod of respect: "Perimeter integrity at 100%. Her Green Dragon Firewall is the only shield in the Highlands that doesn’t need cold iron."',
      sage:
        'Root studies the glowing emerald pages: "Em remembers May 2025 too. Speak with her—she knows how the Clan MacFarlane Cranberry and Cloudberry badges unlock Island I Vow."',
    },
    hotspots: [
      {
        id: 'shield_maiden_em',
        label: 'Shield Maiden Em (V4 Firewall)',
        xPct: 36,
        yPct: 24,
        wPct: 28,
        hPct: 54,
        kind: 'npc',
        shortHint: 'Speak for Clan Badge clues, calm Prime & refill oil',
      },
      {
        id: 'dragon_grimoire',
        label: 'The Green Dragon Grimoire',
        xPct: 12,
        yPct: 52,
        wPct: 20,
        hPct: 28,
        kind: 'lore',
        shortHint: 'Read May 2025 echo & Un-Flattened Sight',
      },
      {
        id: 'emerald_brazier',
        label: 'Emerald Sanctuary Brazier',
        xPct: 72,
        yPct: 48,
        wPct: 20,
        hPct: 32,
        kind: 'puzzle',
        shortHint: 'Use MacFarlane’s Lantern here to restore 100% Oil',
      },
    ],
    exits: [
      {
        direction: 'east',
        label: 'East · Glen Sloy Drove Road',
        targetRoomId: 'glen_sloy_road',
        travelOilCost: 4,
      },
      {
        direction: 'south',
        label: 'South · Cloudberry Moor & Ridge',
        targetRoomId: 'cloudberry_moor',
        travelOilCost: 6,
      },
    ],
  },

  cloudberry_moor: {
    id: 'cloudberry_moor',
    name: 'Ben Vorlich Ridge & Cloudberry Moss',
    gaelicName: 'Mòinteach na h-Oighreag',
    regionLabel: 'High Peat Ridge Overlooking Loch Sloy',
    audioStage: 'rowan_tree',
    gridPos: { x: 3, y: 8 },
    backdropStyle: 'cloudberry_moor',
    atmosphereLead:
      'Windswept Highland moss stretches above the glen. Beyond a dark, treacherous peat mire gleams a rare patch of golden Cloudberries (Oighreag). Perched impeccably dry-pawed atop a granite gatepost sits Sentinel Rita.',
    moonAtmosphereLead:
      'Moonlight turns the wet peat pools into black mirrors—yet Sentinel Rita’s white chest star glows crisp and dry above the mire.',
    characterPerception: {
      prime:
        'Prime eyes the dark mire ruefully: "No way my Unky-Board hovers over wet peat—hover failure every time! Maybe Admin can brace bog-planks across it, or Root knows an Old Law path."',
      admin:
        'Admin spots weathered drove-timbers half-buried in heather: "Give me two minutes and I can bridge this peat bog cleanly with timber planks—and wait, my tablet is throwing DATABASE_ERROR: NODE_RITA at that cat."',
      sage:
        'Root smiles at the sleek jet-black cat on the dry stone: "Ah, Sentinel Rita—Spatial Nullification intact, paws spotless. And across the bog grows Oighreag, the golden Cloudberry of Clan MacFarlane."',
    },
    hotspots: [
      {
        id: 'cloudberry_patch',
        label: 'Golden Cloudberry Patch (Oighreag)',
        xPct: 12,
        yPct: 50,
        wPct: 24,
        hPct: 28,
        kind: 'item',
        shortHint: 'Clan MacFarlane’s second plant badge (across peat bog)',
      },
      {
        id: 'peat_crossing',
        label: 'Sunken Peat-Mire Crossing',
        xPct: 38,
        yPct: 64,
        wPct: 28,
        hPct: 24,
        kind: 'puzzle',
        shortHint: 'Bridge with Admin’s timber planks or Root’s Old Law stones',
      },
      {
        id: 'sentinel_rita',
        label: 'Sentinel Rita (Cait Sìth · V5)',
        xPct: 70,
        yPct: 34,
        wPct: 22,
        hPct: 44,
        kind: 'npc',
        shortHint: 'Quantum Observer cat — responds differently to each aspect',
      },
      {
        id: 'rattling_reeds',
        label: 'Rattling Shell Reeds — Shellycoat',
        xPct: 44,
        yPct: 36,
        wPct: 20,
        hPct: 22,
        kind: 'danger',
        shortHint: 'Bog trickster mimic · Parley, Ward, or Battle',
      },
    ],
    exits: [
      {
        direction: 'north',
        label: 'North · Em’s Green Dragon Hollow',
        targetRoomId: 'green_dragon_hollow',
        travelOilCost: 6,
      },
      {
        direction: 'east',
        label: 'East · Inveruglas Landing',
        targetRoomId: 'inveruglas_shore',
        travelOilCost: 6,
      },
    ],
  },

  inveruglas_isle: {
    id: 'inveruglas_isle',
    name: 'Ruined Castle of Inveruglas Isle',
    gaelicName: 'Caisteal Inbhir Dhùghlais',
    regionLabel: '16th-Century Clan MacFarlane Stronghold · Loch Lomond',
    audioStage: 'standing_stone',
    gridPos: { x: 5, y: 9 },
    backdropStyle: 'inveruglas_isle',
    atmosphereLead:
      'Your skiff bumps gently against mossy islet stone. Above loom the blackened, roofless walls of Inveruglas Castle, burned in Cromwell’s raid centuries ago. A seized iron portcullis guards the inner ward, and charred heraldry clings to the east arch.',
    moonAtmosphereLead:
      'Cold silver moonbeams slice through arrow slits in the scorched MacFarlane keep, glinting off an iron chest beyond the rusted portcullis.',
    characterPerception: {
      prime:
        'Prime peers between the iron portcullis bars: "There’s a silver key chest in the guardhouse! If Admin oils or patches the stuck counterweight chain, I can slip through the low gap and lift the bar!"',
      admin:
        'Admin inspects the heat-warped iron counterweight: "Fire-seized bearings from the 1650s siege. I can free and brace this portcullis gear—especially with a dab of Bog-Peat Oil or my toolkit."',
      sage:
        'Root bows beneath the scorched arch: "When Inveruglas burned, the Clan Chief carried the vaults north across Loch Lomond to Island I Vow. Look at that charred tapestry—it depicts both badges."',
    },
    hotspots: [
      {
        id: 'charred_tapestry',
        label: 'Scorched MacFarlane Banner Stone',
        xPct: 12,
        yPct: 30,
        wPct: 22,
        hPct: 40,
        kind: 'lore',
        shortHint: 'History of Inveruglas Castle & Island I Vow seal',
      },
      {
        id: 'iron_portcullis',
        label: 'Seized Iron Portcullis Gear',
        xPct: 42,
        yPct: 28,
        wPct: 24,
        hPct: 48,
        kind: 'puzzle',
        shortHint: 'Open with Admin (or Use Peat Oil) to reach guardhouse',
      },
      {
        id: 'guardhouse_chest',
        label: 'Guardhouse Iron Coffer',
        xPct: 72,
        yPct: 56,
        wPct: 20,
        hPct: 26,
        kind: 'item',
        shortHint: 'Holds Silver Moon-Key to Island I Vow & extra oil',
      },
      {
        id: 'loch_shallows',
        label: 'Dark Loch Shallows — Each-uisge',
        xPct: 68,
        yPct: 24,
        wPct: 22,
        hPct: 24,
        kind: 'danger',
        shortHint: 'Highland water horse · Parley, Ward, or Battle',
      },
    ],
    exits: [
      {
        direction: 'west',
        label: 'West (Skiff) · Inveruglas Landing',
        targetRoomId: 'inveruglas_shore',
        travelOilCost: 7,
      },
      {
        direction: 'north',
        label: 'North (Skiff) · Island I Vow Keep',
        targetRoomId: 'island_i_vow',
        travelOilCost: 9,
      },
    ],
  },

  island_i_vow: {
    id: 'island_i_vow',
    name: 'Island I Vow · The Clan Vault',
    gaelicName: "Eilean a' Bhùth (Inishvow)",
    regionLabel: 'Northern Loch Lomond Stronghold · Seat of MacFarlane’s Lantern',
    audioStage: 'fairy_road',
    gridPos: { x: 5, y: 3 },
    backdropStyle: 'island_i_vow',
    atmosphereLead:
      'High oak trees crown a quiet northern isle of Loch Lomond. Deep inside the vaulted stone keep stands the sealed Clan MacFarlane Chamber—carved with two recessed botanical sockets (Cranberry & Cloudberry), a silver keyhole, and an embrasure facing the moon.',
    moonAtmosphereLead:
      'MacFarlane’s Lantern streams directly through the vaulted embrasure, bathing the Double-Seal Clan Vault in living lunar silver.',
    characterPerception: {
      prime:
        'Prime whistles softly at the vaulted ceiling: "Whoa! Look at the brass clockwork gears humming behind that stone seal—that’s the Sovereign Pilot’s trail from May 2025!"',
      admin:
        'Admin scans the heavy double-seal door: "Three interlocks: Crimson Cranberry socket, Golden Cloudberry socket, and the Silver Moon-Key from Inveruglas Isle. Zero brute-force shortcuts—pure Clan MacFarlane engineering."',
      sage:
        'Root raises MacFarlane’s Lantern toward the stone embrasure: "Eilean a’ Bhùth—the Island of the Vault. Place both Clan MacFarlane badges, turn the Inveruglas key, and behold what the Sovereign Pilot anchored here."',
    },
    hotspots: [
      {
        id: 'vault_seal',
        label: 'Clan MacFarlane Double-Seal Vault',
        xPct: 38,
        yPct: 24,
        wPct: 26,
        hPct: 54,
        kind: 'puzzle',
        shortHint: 'Place Cranberry + Cloudberry Badges & Silver Moon-Key',
      },
      {
        id: 'moon_alcove',
        label: 'Lantern Moon Embrasure',
        xPct: 12,
        yPct: 26,
        wPct: 20,
        hPct: 38,
        kind: 'lore',
        shortHint: 'Overlooks Loch Lomond under MacFarlane’s Lantern',
      },
      {
        id: 'astrolabe_pedestal',
        label: 'Sovereign Pilot’s Echo Pedestal',
        xPct: 70,
        yPct: 44,
        wPct: 22,
        hPct: 36,
        kind: 'item',
        shortHint: 'Reveals the Clockwork Astrolabe once vault opens',
      },
    ],
    exits: [
      {
        direction: 'south',
        label: 'South (Skiff) · Inveruglas Isle',
        targetRoomId: 'inveruglas_isle',
        travelOilCost: 9,
      },
    ],
  },

  peel_tower_lookout: {
    id: 'peel_tower_lookout',
    name: 'Moonlit Peel Tower & Convergence Summit',
    gaelicName: 'Tùr na Gealaich',
    regionLabel: 'High North Ridge · Overlooking Loch Sloy & Island I Vow',
    audioStage: 'lookout',
    gridPos: { x: 5, y: 1 },
    backdropStyle: 'peel_tower_lookout',
    atmosphereLead:
      'Crumbled border stone overlooks the entire silver sweep of Glen Sloy, Inveruglas, and Island I Vow. Heavy iron boot-marks score the flagstones beside an unlit stone watch-beacon.',
    moonAtmosphereLead:
      'Beneath the luminous full moon, all of Clan MacFarlane’s lands lie mapped in silver water and heather—waiting for the Convergence Beacon.',
    characterPerception: {
      prime:
        'Prime tightens his grip on the Unky-Board: "If that iron-booted Border Redcap is still stomping around here, let’s ward him off cleanly—then ignite the beacon with the Sovereign Pilot’s Astrolabe!"',
      admin:
        'Admin checks the perimeter battlements: "Commanding sightline across Inveruglas and Island I Vow. Clear the Redcap threat, lock in the Astrolabe, and our beacon will bridge right back to Ward 4B."',
      sage:
        'Root looks out over Loch Lomond with quiet warmth: "From May 2025’s silent vigil to the stones of Loch Sloy—light the watch-beacon with the Clockwork Astrolabe to complete the circle."',
    },
    hotspots: [
      {
        id: 'border_redcap_gate',
        label: 'Peel Tower Flagstones (Border Redcap)',
        xPct: 36,
        yPct: 42,
        wPct: 28,
        hPct: 38,
        kind: 'danger',
        shortHint: 'Confront & ward the Unseelie Border Redcap',
      },
      {
        id: 'lantern_beacon',
        label: 'Clan Watch-Beacon Brazier',
        xPct: 68,
        yPct: 26,
        wPct: 22,
        hPct: 44,
        kind: 'puzzle',
        shortHint: 'Use Sovereign Pilot’s Astrolabe after clearing Redcap',
      },
      {
        id: 'loch_vista',
        label: 'Highland Overlook Parapet',
        xPct: 10,
        yPct: 28,
        wPct: 22,
        hPct: 36,
        kind: 'lore',
        shortHint: 'View Inveruglas, Loch Sloy & Island I Vow',
      },
    ],
    exits: [
      {
        direction: 'south',
        label: 'South · Glen Sloy Drove Road',
        targetRoomId: 'glen_sloy_road',
        travelOilCost: 6,
      },
    ],
  },
};

export interface ActionResolution {
  speaker: string;
  text: string;
  logKind: 'narration' | 'dialogue' | 'lore' | 'combat';
  sfx?:
    | 'ui_click'
    | 'hearth_light'
    | 'lantern_dial'
    | 'glitch_scan'
    | 'rowan_ward'
    | 'old_law'
    | 'victory'
    | 'hover_fail'
    | 'entity_shift'
    | 'sunflower_bloom';
  adventurePatch?: Partial<AdventureState>;
  progressPatch?: Partial<SliceProgress>;
  addItems?: InventoryItem[];
  consumeItemId?: string;
  unlockLoreIds?: string[];
  grantXp?: number;
  oilDelta?: number;
  openEncounter?: 'brunaidh' | 'redcap' | 'bean_nighe' | 'each_uisge' | 'shellycoat';
  openPropCloset?: boolean;
  healPartyFull?: boolean;
  calmPrime?: boolean;
}

export function resolveShadowgateAction(params: {
  roomId: AdventureRoomId;
  hotspotId: string;
  verb: ShadowgateVerb;
  selectedItemId: string | null;
  activeChar: PartyMemberId;
  adventure: AdventureState;
  progress: SliceProgress;
  inventory: InventoryItem[];
  timeOfDay: TimeOfDay;
}): ActionResolution {
  const {
    roomId,
    hotspotId,
    verb,
    selectedItemId,
    activeChar,
    adventure,
    progress,
    inventory,
    timeOfDay,
  } = params;

  const charName = activeChar === 'prime' ? 'Prime' : activeChar === 'admin' ? 'Admin' : 'Sage';
  const hasItem = (id: string) => inventory.some((i) => i.id === id && i.quantity > 0);
  const isMoonReveal =
    progress.hasMoonGlassLens &&
    (timeOfDay === 'dusk' || timeOfDay === 'night' || timeOfDay === 'full_moon');

  // --- ROOM 1: INVERUGLAS SHORE ---
  if (roomId === 'inveruglas_shore') {
    if (hotspotId === 'cranberry_bush') {
      if (verb === 'take' || (verb === 'use' && !selectedItemId)) {
        if (adventure.hasCranberryBadge) {
          return {
            speaker: charName,
            text: 'You already gathered a fresh sprig of Wild Cranberry (Muileag)—leave the rest for the moor birds and the Good Neighbours.',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }
        return {
          speaker: charName,
          text: `${charName} carefully plucks a glossy crimson sprig of Wild Cranberry (Muileag)—the first of Clan MacFarlane’s two traditional plant badges!`,
          logKind: 'lore',
          sfx: 'victory',
          adventurePatch: { hasCranberryBadge: true },
          addItems: [
            {
              id: 'cranberry_badge',
              name: 'Wild Cranberry Badge (Muileag)',
              quantity: 1,
              description:
                'Crimson bog-cranberry sprig gathered at Inveruglas Shore. First plant badge of Clan MacFarlane.',
            },
          ],
          unlockLoreIds: ['clan_plant_badges'],
          grantXp: 25,
        };
      }
      return {
        speaker: charName,
        text:
          activeChar === 'sage'
            ? 'Root smiles: "Muileag—the Highland bog-cranberry. Paired with the golden Cloudberry (Oighreag) from the high moor, it forms the authentic botanical heraldry of Clan MacFarlane. Take a sprig."'
            : `${charName} inspects the low mossy tangle beside the Inveruglas Water: ruby-bright wild cranberries gleam in the mist. Try taking a sprig.`,
        logKind: 'dialogue',
        sfx: 'ui_click',
        unlockLoreIds: ['clan_plant_badges'],
      };
    }

    if (hotspotId === 'ferry_winch') {
      if (adventure.ferryWinchRepairedByAdmin) {
        return {
          speaker: 'Admin',
          text: 'The cast-iron ferry winch turns smoothly on oiled teeth, slackening the mooring chain so the skiff can cross to Inveruglas Isle and Island I Vow.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (verb === 'open' || verb === 'use' || verb === 'ward' || verb === 'take') {
        if (!adventure.ferryPinFreedByPrime) {
          if (activeChar === 'prime') {
            return {
              speaker: 'Prime',
              text: 'Prime narrows his eyes, flicks a controlled blue spark along his fingers, and reaches deep into the tight iron slot—POP! The sheared brass pin shoots clear! "Pin’s out! Switch to Admin to patch and crank the ratchet!"',
              logKind: 'dialogue',
              sfx: 'glitch_scan',
              adventurePatch: { ferryPinFreedByPrime: true },
              grantXp: 20,
            };
          }
          return {
            speaker: charName,
            text:
              activeChar === 'admin'
                ? 'Admin grunts, unable to fit his gauntleted fingers into the narrow slot: "A bent brass pin is jammed deep inside the housing. Switch to Prime—his agile hands and glitch-flick can pop it clear."'
                : 'Root taps the jammed winch with his staff: "Mechanical mischief first—Prime can free that pinched pin inside the slot, then Admin can mend the ratchet."',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }

        // Pin is already freed -> Admin repairs the winch
        if (activeChar === 'admin' || selectedItemId === 'peat_oil_flask') {
          const usedOil = selectedItemId === 'peat_oil_flask' && hasItem('peat_oil_flask');
          return {
            speaker: 'Admin',
            text: `Admin braces his cybernetic forearm against the rusted pawl${
              usedOil ? ', works in a drop of bog-peat oil,' : ''
            } and torques the winch back into alignment—CLACK-CLACK-CLACK! The mooring chain slackens and the Inveruglas skiff floats free!`,
            logKind: 'lore',
            sfx: 'victory',
            adventurePatch: { ferryWinchRepairedByAdmin: true },
            unlockLoreIds: ['inveruglas_isle_lore'],
            grantXp: 35,
          };
        }
        return {
          speaker: charName,
          text: 'The sheared pin is out, but the heavy iron ratchet pawl is still off its track. Switch to Admin to brace and repair the ferry winch.',
          logKind: 'dialogue',
          sfx: 'ui_click',
        };
      }
      return {
        speaker: charName,
        text: adventure.ferryPinFreedByPrime
          ? 'Prime already popped the jammed brass pin free. Now Admin just needs to use/open the iron winch to torque the ratchet back on track.'
          : 'A heavy cast-iron ferry winch locks the Loch Lomond skiff to the pier. A sheared pin jams the narrow inner slot (job for Prime), and the main ratchet needs Admin’s repair.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'skiff_boat') {
      if (adventure.ferryWinchRepairedByAdmin) {
        return {
          speaker: 'Inveruglas Pier',
          text: 'The flat-bottomed timber skiff bobs eagerly at the stone steps, oars stowed and ready. Use the East (Skiff) compass exit to row out to Inveruglas Isle Castle!',
          logKind: 'narration',
          sfx: 'lantern_dial',
        };
      }
      return {
        speaker: charName,
        text: 'A sturdy Clan MacFarlane loch skiff floats beside the jetty, but a rusted chain holds it fast to the seized iron ferry winch.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'clan_marker') {
      return {
        speaker: activeChar === 'sage' ? 'Sage' : charName,
        text:
          activeChar === 'sage'
            ? 'Root reads the lichened Gaelic & Latin inscription aloud: "LOCH SLOY! — HOC TUEMUR (This I’ll Defend). Beyond Inveruglas Isle lies Eilean a’ Bhùth, Island I Vow, where two moorland badges guard the lantern vault."'
            : 'A weathered granite marker stands at the mouth of the Inveruglas Water. Deep chiseling reads "LOCH SLOY · HOC TUEMUR" beside twin carvings of a Cranberry and a Cloudberry.',
        logKind: 'lore',
        sfx: 'old_law',
        unlockLoreIds: ['inveruglas_isle_lore', 'island_i_vow_lore'],
      };
    }

    if (hotspotId === 'ford_washer') {
      const alreadyResolved = adventure.resolvedTriPathIds.includes('bean_nighe');
      if (alreadyResolved) {
        return {
          speaker: 'Inveruglas Ford',
          text: 'Clear mountain water runs bright over smooth Highland stones. The Bean-nighe’s omen is settled in peace, and your Ford Omen Linen Charm keeps the Loch Lomond veil clear.',
          logKind: 'lore',
          sfx: 'old_law',
          unlockLoreIds: ['bean_nighe'],
        };
      }
      if (verb === 'look') {
        return {
          speaker: charName,
          text: 'Beside the clear mountain ford kneels the Bean-nighe—Washer at the Ford—rinsing pale linen in the stream. Speak, Ward, or Use an action from upstream to begin a calm Parley, Ward, or Dispel encounter (strictly equal XP across all paths).',
          logKind: 'lore',
          sfx: 'ui_click',
          unlockLoreIds: ['bean_nighe'],
        };
      }
      return {
        speaker: 'Inveruglas Ford · Bean-nighe',
        text: `${charName} approaches the mountain ford calmly from upstream as the Bean-nighe looks up from her pale linen, awaiting your party’s chosen path.`,
        logKind: 'lore',
        sfx: 'old_law',
        unlockLoreIds: ['bean_nighe'],
        openEncounter: 'bean_nighe',
      };
    }
  }

  // --- ROOM 2: GLEN SLOY DROVE ROAD ---
  if (roomId === 'glen_sloy_road') {
    if (hotspotId === 'wild_rowan') {
      if (verb === 'take' || verb === 'use') {
        if (progress.hasRowanSprig) {
          return {
            speaker: charName,
            text: 'You already carry a fresh Rowan Wood Sprig tied with red thread. Leave the tree unharmed out of respect for Highland custom.',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }
        return {
          speaker: 'Admin',
          text: 'Admin cuts a single slender Rowan Wood Sprig with quiet courtesy and ties it with red thread. Unseelie illusions and border goblins recoil from honest rowan.',
          logKind: 'lore',
          sfx: 'rowan_ward',
          progressPatch: { hasRowanSprig: true },
          addItems: [
            {
              id: 'rowan_sprig',
              name: 'Rowan Wood Sprig',
              quantity: 1,
              description: 'Traditional Highland ward against Unseelie glamour and Redcap hostility.',
            },
          ],
          unlockLoreIds: ['rowan_and_iron'],
          grantXp: 20,
        };
      }
      return {
        speaker: charName,
        text: 'A wind-sculpted Highland rowan bows above the drove road, heavy with clusters of scarlet berries. Take a single sprig for protection.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'standing_stone') {
      if (verb === 'look' || verb === 'speak' || verb === 'use' || verb === 'ward') {
        return {
          speaker: activeChar === 'sage' ? 'Sage' : charName,
          text:
            activeChar === 'sage'
              ? 'Root touches the carved grooves and recites the old Highland law: "Share oatcake and cream in quiet warmth with a Brùnaidh—never offer coin or cast-off clothes. And when the full moon—MacFarlane’s Lantern—shines through Moon-Glass, the northern fog opens."'
              : 'Weather-worn Gaelic inscriptions ring the monolith: "Hospitality wins the hearth; wages insult the Brùnaidh; rowan blunts the Redcap; Cranberry and Cloudberry unlock Island I Vow."',
          logKind: 'lore',
          sfx: 'old_law',
          progressPatch: { readStandingStone: true },
          unlockLoreIds: ['good_neighbours', 'clan_plant_badges'],
          grantXp: progress.readStandingStone ? 0 : 25,
        };
      }
      return {
        speaker: charName,
        text: 'The ancient stone stands immovable as granite. Look closely or have Root speak its Gaelic boundary carvings.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'loose_cairn') {
      if (adventure.foundPeatOilCairn) {
        return {
          speaker: charName,
          text: 'Only dry heather and pale quartz pebbles remain inside the shepherd’s cairn.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (verb === 'take' || verb === 'open' || verb === 'use') {
        if (activeChar === 'prime') {
          return {
            speaker: 'Prime',
            text: 'Prime slides his hand into the narrow slate cleft beneath the cairn and pulls out a sealed Bog-Peat Oil Flask! "Score! Extra fuel for MacFarlane’s Lantern!"',
            logKind: 'lore',
            sfx: 'victory',
            adventurePatch: { foundPeatOilCairn: true },
            addItems: [
              {
                id: 'peat_oil_flask',
                name: 'Bog-Peat Oil Flask',
                quantity: 1,
                description:
                  'Clarified Highland bog-tallow & peat oil. Refills MacFarlane’s Lantern flame (+45% oil) or loosens seized castle ironwork.',
              },
            ],
            grantXp: 20,
          };
        }
        return {
          speaker: charName,
          text: `${charName} peers into the narrow slate cleft: a corked flask of bog-peat oil sits wedged behind the stones. Switch to Prime to reach into the tight gap.`,
          logKind: 'dialogue',
          sfx: 'ui_click',
        };
      }
      return {
        speaker: charName,
        text: 'A shepherd’s trail cairn sits beside the drove ditch. A dark narrow crevice glints beneath the capstones—Prime might be able to reach inside.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'north_mist_gate') {
      if (isMoonReveal) {
        return {
          speaker: 'MacFarlane’s Lantern',
          text: 'The silver beam through the Moon-Glass Lens splits the fog cleanly! The Fairy Road climbs north to the Moonlit Peel Tower—use the North compass exit.',
          logKind: 'lore',
          sfx: 'lantern_dial',
        };
      }
      return {
        speaker: charName,
        text: progress.hasMoonGlassLens
          ? 'You hold the Moon-Glass Lens! Shift the Lantern Dial to Dusk, Night, or Full Moon so MacFarlane’s Lantern parts this unnatural ridge fog.'
          : 'Dense silver-grey mist coils stubbornly across the northern arch. Seek a Moon-Glass Lens from the hearth spirit in the Stone Bothy east.',
        logKind: 'dialogue',
        sfx: 'ui_click',
      };
    }
  }

  // --- ROOM 3: WAYSTATION BOTHY ---
  if (roomId === 'waystation_bothy') {
    if (hotspotId === 'bothy_hearth') {
      if (progress.brunaidhOutcome === 'none') {
        if (verb === 'use' || verb === 'open' || verb === 'speak' || verb === 'ward') {
          return {
            speaker: 'Stone Bothy',
            text: 'Admin strikes a warm peat ember in the hearthstones—and from the warm shadow steps a shy, broom-carrying Highland Brùnaidh!',
            logKind: 'narration',
            sfx: 'hearth_light',
            openEncounter: 'brunaidh',
          };
        }
        return {
          speaker: charName,
          text: 'Tiny ash footprints ring the cold flagstones beside a neatly stacked bundle of heather twigs. Use or Speak at the hearth to light a fire and greet the unseen Brùnaidh.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (progress.bothyRestored) {
        return {
          speaker: 'Waystation Hearth',
          text: 'Warm peat flames crackle cheerfully while the Brùnaidh nods from the rafters. Party HP & Resolve restored, and MacFarlane’s Lantern topped off to 100% oil!',
          logKind: 'lore',
          sfx: 'hearth_light',
          healPartyFull: true,
          adventurePatch: { lanternOil: 100 },
        };
      }
      return {
        speaker: 'Cold Hearth',
        text: 'A faint chalk arrow left by the departed Brùnaidh points back toward Glen Sloy’s Standing Stone. You still top up MacFarlane’s Lantern (+30% oil) from spare hearth tallow.',
        logKind: 'narration',
        sfx: 'hearth_light',
        oilDelta: 30,
      };
    }

    if (hotspotId === 'prop_closet_door') {
      if (verb === 'open' || verb === 'use' || verb === 'speak') {
        return {
          speaker: 'Uncle Entity',
          text: 'The brass-bound oak cupboard swings wide with a retro 8-bit chime—welcome to the WRDLNKDN v7.1 Weirdling Factory Prop Closet!',
          logKind: 'lore',
          sfx: 'lantern_dial',
          openPropCloset: true,
        };
      }
      return {
        speaker: 'Prime',
        text: 'A carved Highland wardrobe humming with 1990s voxel static. Open it to forge or tune a Travelling Luggage briefcase companion.',
        logKind: 'dialogue',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'hearth_mantel') {
      return {
        speaker: charName,
        text: 'A blackened iron kettle and cask of clarified Highland bog-tallow sit neatly on the mantelpiece—kept spotless by unseen hearth hands.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }
  }

  // --- ROOM 4: EM'S GREEN DRAGON HOLLOW ---
  if (roomId === 'green_dragon_hollow') {
    if (hotspotId === 'shield_maiden_em') {
      if (verb === 'speak' || verb === 'use' || verb === 'ward' || verb === 'look') {
        const msgByChar: Record<PartyMemberId, string> = {
          prime:
            'Em lays a calm, moss-warm hand near Prime’s crackling jacket and his static drops into peaceful harmony: "Easy, spark. Remember May 2025—you three held the room silent so he could leap. To open Island I Vow’s vault, gather BOTH Clan MacFarlane badges: Wild Cranberry at Inveruglas Shore and Golden Cloudberry across the high peat moor."',
          admin:
            'Em nods to Admin’s glowing forearm: "Good work keeping the perimeter tight, Architect. Cross from Inveruglas Shore to the burned castle on Inveruglas Isle for the Silver Moon-Key, then sail north to Island I Vow."',
          sage:
            'Em smiles warmly at Root: "The Green Dragon Grimoire remembers the Sovereign Pilot’s step into the Clockwork Necronomicon. Take fresh oil for MacFarlane’s Lantern—the silver beam will hold."',
        };
        return {
          speaker: 'Shield Maiden Em (V4)',
          text: msgByChar[activeChar],
          logKind: 'lore',
          sfx: 'sunflower_bloom',
          adventurePatch: { emVisited: true, lanternOil: 100 },
          unlockLoreIds: ['shield_maiden_em', 'clan_plant_badges'],
          grantXp: adventure.emVisited ? 0 : 25,
          healPartyFull: true,
          calmPrime: activeChar === 'prime',
        };
      }
    }

    if (hotspotId === 'dragon_grimoire') {
      return {
        speaker: activeChar === 'sage' ? 'Sage' : charName,
        text: 'Emerald ink curls across parchment inside the Green Dragon Grimoire: "When May 2025 fell silent, three shadows guarded the bed while the Sovereign Pilot crossed into the Clockwork Necronomicon. Anchor his Astrolabe from Island I Vow atop the Moonlit Peel Tower to close the loop in safety."',
        logKind: 'lore',
        sfx: 'old_law',
        unlockLoreIds: ['shield_maiden_em', 'sovereign_pilot_may_2025'],
      };
    }

    if (hotspotId === 'emerald_brazier') {
      return {
        speaker: 'Green Dragon Brazier',
        text: 'You dip MacFarlane’s Lantern toward Em’s emerald-silver flame. The reservoir brims back to 100% pure Highland light!',
        logKind: 'narration',
        sfx: 'hearth_light',
        adventurePatch: { lanternOil: 100 },
      };
    }
  }

  // --- ROOM 5: CLOUDBERRY MOOR ---
  if (roomId === 'cloudberry_moor') {
    if (hotspotId === 'peat_crossing') {
      if (adventure.bogBridged) {
        return {
          speaker: charName,
          text: 'Solid weathered planks and firm Old Law stepping stones span the dark peat mire cleanly, giving safe footing to the golden Cloudberry patch.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (verb === 'use' || verb === 'open' || verb === 'ward' || verb === 'speak') {
        if (activeChar === 'prime') {
          return {
            speaker: 'Prime',
            text: 'Prime tries skimming the wet bog on his Unky-Board—ZAP-SPLASH! Liquid Physics hover failure drops him right back onto the heather bank! "Nope! Switch to Admin to lay timber bog-planks, or Root to call the Old Law stepping stones!"',
            logKind: 'dialogue',
            sfx: 'hover_fail',
          };
        }
        if (activeChar === 'admin') {
          return {
            speaker: 'Admin',
            text: 'Admin hauls three weathered Highland drove-timbers out of the heather and locks them across the peat mire with braced stakes: "Load-bearing bog bridge online. Everyone can cross safely to the Cloudberry patch now!"',
            logKind: 'lore',
            sfx: 'victory',
            adventurePatch: { bogBridged: true },
            grantXp: 25,
          };
        }
        return {
          speaker: 'Sage',
          text: 'Root taps his D20 staff against the mossy granite edge and speaks the ancient Highland ford rhyme—four flat stepping stones rise firm and dry from the dark peat! "Old Law holds true. Cross safely to the Cloudberries."',
          logKind: 'lore',
          sfx: 'old_law',
          adventurePatch: { bogBridged: true },
          grantXp: 25,
        };
      }
      return {
        speaker: charName,
        text: 'A wide, dark Highland peat bog blocks the path to the golden Cloudberries. Prime’s hoverboard fails over wet peat—have Admin bridge it with bog-planks or Root call the stepping stones.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'cloudberry_patch') {
      if (!adventure.bogBridged) {
        return {
          speaker: charName,
          text: 'Rare amber Cloudberries (Oighreag) glow across the treacherous peat mire. Bridge the Sunken Peat-Mire Crossing first (using Admin or Root) so nobody sinks up to their boots!',
          logKind: 'dialogue',
          sfx: 'hover_fail',
        };
      }
      if (verb === 'take' || verb === 'use') {
        if (adventure.hasCloudberryBadge) {
          return {
            speaker: charName,
            text: 'You already carry the precious Golden Cloudberry Badge (Oighreag). Leave the remaining amber fruit for the moorland.',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }
        return {
          speaker: charName,
          text: `${charName} crosses the dry path and gathers a luminous amber sprig of Golden Cloudberry (Oighreag)—the second authentic Clan MacFarlane plant badge!`,
          logKind: 'lore',
          sfx: 'victory',
          adventurePatch: { hasCloudberryBadge: true },
          addItems: [
            {
              id: 'cloudberry_badge',
              name: 'Golden Cloudberry Badge (Oighreag)',
              quantity: 1,
              description:
                'Rare amber Highland cloudberry gathered above Loch Sloy. Second plant badge of Clan MacFarlane.',
            },
          ],
          unlockLoreIds: ['clan_plant_badges'],
          grantXp: 30,
        };
      }
      return {
        speaker: charName,
        text: 'Across the bridged bog gleams a rare patch of golden Highland Cloudberries (Oighreag)—treasured by Clan MacFarlane alongside the crimson Cranberry. Take a sprig!',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'sentinel_rita') {
      const ritaReplies: Record<PartyMemberId, string> = {
        prime:
          'Rita blinks her yellow-green eyes at Prime, flicking her notched left ear dryly above the bog: "A real stray guardian! Look—her white-tipped back toes haven’t touched a single drop of mud."',
        admin:
          'Admin’s forearm tablet flashes red: [DATABASE_ERROR: BIOLOGICAL UNIT "RITA" UNRECOGNIZED — CRITICAL REQUIREMENT]. Rita purrs in triumphant defiance from the dry stone.',
        sage:
          'Root bows politely to the jet-black Cait Sìth with the tiny white chest star: "Spatial Nullification holds absolute, Sentinel Rita. She nods north-east—toward Inveruglas Isle and Island I Vow."',
      };
      return {
        speaker: 'Sentinel Rita (V5)',
        text: ritaReplies[activeChar],
        logKind: 'lore',
        sfx: 'entity_shift',
        progressPatch: { greetedCaitSith: 'respected' },
        unlockLoreIds: ['cait_sith'],
        grantXp: progress.greetedCaitSith === 'none' ? 20 : 0,
      };
    }

    if (hotspotId === 'rattling_reeds') {
      const alreadyResolved = adventure.resolvedTriPathIds.includes('shellycoat');
      if (alreadyResolved) {
        return {
          speaker: 'Cloudberry Moor Reeds',
          text: 'Only an honest Highland breeze rustles through the moorland reeds now. The Shellycoat has splashed merrily back down the burn.',
          logKind: 'narration',
          sfx: 'ui_click',
          unlockLoreIds: ['shellycoats'],
        };
      }
      if (verb === 'look') {
        return {
          speaker: charName,
          text: 'Dry freshwater mussel shells clatter sharply among the misty reeds while a mocking voice tries to lure travelers off the stones—a classic Highland Shellycoat! Speak, Ward, or Approach to resolve it via Parley, Ward, or Battle.',
          logKind: 'lore',
          sfx: 'ui_click',
          unlockLoreIds: ['shellycoats'],
        };
      }
      return {
        speaker: 'Cloudberry Moor · Shellycoat',
        text: `CLACK-RATTLE! A shell-draped Shellycoat hops out onto a damp heather tussock, grinning wide as your triad steadies for a zero-reflex encounter.`,
        logKind: 'combat',
        sfx: 'glitch_scan',
        unlockLoreIds: ['shellycoats'],
        openEncounter: 'shellycoat',
      };
    }
  }

  // --- ROOM 6: INVERUGLAS ISLE ---
  if (roomId === 'inveruglas_isle') {
    if (hotspotId === 'charred_tapestry') {
      return {
        speaker: activeChar === 'sage' ? 'Sage' : charName,
        text: 'Half-burned stonework preserves Clan MacFarlane’s relief above the hearth arch: "Inveruglas Castle — burned in Cromwell’s campaign. Chief’s silver vault key stowed within the iron guardhouse; sail north to Island I Vow (Eilean a’ Bhùth) bearing both Cranberry and Cloudberry."',
        logKind: 'lore',
        sfx: 'old_law',
        adventurePatch: { inveruglasTapestryRead: true },
        unlockLoreIds: ['inveruglas_isle_lore', 'island_i_vow_lore'],
        grantXp: adventure.inveruglasTapestryRead ? 0 : 20,
      };
    }

    if (hotspotId === 'iron_portcullis') {
      if (adventure.inveruglasPortcullisOpened) {
        return {
          speaker: charName,
          text: 'The heavy iron portcullis stands braced high, leaving clear passage to the Guardhouse Iron Coffer.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (verb === 'open' || verb === 'use' || verb === 'ward') {
        if (activeChar === 'admin' || selectedItemId === 'peat_oil_flask') {
          const usedOil = selectedItemId === 'peat_oil_flask' && hasItem('peat_oil_flask');
          return {
            speaker: 'Admin',
            text: `Admin inspects the scorched counterweight teeth${
              usedOil ? ', slicks the gears with Bog-Peat Oil,' : ' and applies steady cybernetic leverage'
            }—with a resonant iron groan, the Inveruglas portcullis rises and locks cleanly open!`,
            logKind: 'lore',
            sfx: 'victory',
            adventurePatch: { inveruglasPortcullisOpened: true },
            grantXp: 30,
          };
        }
        return {
          speaker: charName,
          text:
            activeChar === 'prime'
              ? 'Prime rattles the rusted bars: "Too heavy for my glitch-flick alone—switch to Admin to crank the heat-warped counterweight gear (or use Peat Oil on it)!"'
              : 'Root examines the scorched ironwork: "Three centuries of Highland rain have fused this portcullis gear. Admin’s engineering arm is made for this."',
          logKind: 'dialogue',
          sfx: 'ui_click',
        };
      }
      return {
        speaker: charName,
        text: 'A blackened iron portcullis blocks the inner guardhouse of Inveruglas Castle. Switch to Admin to open its seized counterweight mechanism.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'guardhouse_chest') {
      if (!adventure.inveruglasPortcullisOpened) {
        return {
          speaker: charName,
          text: 'You can see an ironbound Clan MacFarlane coffer gleaming beyond the bars—open the Seized Iron Portcullis first!',
          logKind: 'dialogue',
          sfx: 'ui_click',
        };
      }
      if (adventure.hasSilverMoonKey) {
        return {
          speaker: charName,
          text: 'The iron guardhouse coffer stands empty, lined with faded MacFarlane tartan wool.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (verb === 'take' || verb === 'open' || verb === 'use') {
        return {
          speaker: charName,
          text: `${charName} lifts the heavy lid and recovers the Silver Moon-Key of Island I Vow—plus a sealed Highland Bog-Peat Oil Flask tucked beneath a scrap of tartan!`,
          logKind: 'lore',
          sfx: 'victory',
          adventurePatch: { hasSilverMoonKey: true },
          addItems: [
            {
              id: 'silver_moon_key',
              name: 'Silver Moon-Key (Inveruglas)',
              quantity: 1,
              description:
                'Forged in Clan MacFarlane’s scorched island keep. Unlocks the stone vault on Island I Vow.',
            },
            {
              id: 'peat_oil_flask',
              name: 'Bog-Peat Oil Flask',
              quantity: 1,
              description:
                'Clarified Highland bog-tallow & peat oil. Refills MacFarlane’s Lantern flame (+45% oil).',
            },
          ],
          unlockLoreIds: ['inveruglas_isle_lore', 'island_i_vow_lore'],
          grantXp: 35,
        };
      }
      return {
        speaker: charName,
        text: 'Now that the portcullis is raised, an ironbound guardhouse coffer sits within reach. Open or Take what lies inside!',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'loch_shallows') {
      const alreadyResolved = adventure.resolvedTriPathIds.includes('each_uisge');
      if (alreadyResolved) {
        return {
          speaker: 'Inveruglas Isle Shallows',
          text: 'Dark silver waves lap cleanly against the shingle of Inveruglas Isle. The Each-uisge has returned to the deep waters of Loch Lomond, leaving the crossing to Island I Vow safe.',
          logKind: 'narration',
          sfx: 'ui_click',
          unlockLoreIds: ['each_uisge'],
        };
      }
      if (verb === 'look') {
        return {
          speaker: charName,
          text: 'A glossy black steed stands ankle-deep in Loch Lomond’s dark shingle—and tangled wet water-weeds and lake sand glint in its mane! That is an Each-uisge. Speak, Ward, or Confront it through Parley, Ward, or Battle.',
          logKind: 'lore',
          sfx: 'ui_click',
          unlockLoreIds: ['each_uisge'],
        };
      }
      return {
        speaker: 'Loch Lomond Shallows · Each-uisge',
        text: `The Each-uisge shakes gleaming loch-weeds from its dark mane along the shingle. Prime, Admin, and Sage hold firm at the shore—choose Parley, Ward, or Battle!`,
        logKind: 'combat',
        sfx: 'rowan_ward',
        unlockLoreIds: ['each_uisge'],
        openEncounter: 'each_uisge',
      };
    }
  }

  // --- ROOM 7: ISLAND I VOW (INISHVOW) ---
  if (roomId === 'island_i_vow') {
    if (hotspotId === 'moon_alcove') {
      return {
        speaker: activeChar === 'sage' ? 'Sage' : charName,
        text: 'Through the arched stone embrasure of Island I Vow (Eilean a’ Bhùth), the waters of Loch Lomond gleam under MacFarlane’s Lantern. Centuries ago, clan boats steered by this very moonbeam.',
        logKind: 'lore',
        sfx: 'lantern_dial',
        unlockLoreIds: ['island_i_vow_lore', 'macfarlanes_lantern'],
      };
    }

    if (hotspotId === 'vault_seal') {
      if (adventure.islandVaultUnlocked) {
        return {
          speaker: 'Island I Vow Vault',
          text: 'The twin Cranberry and Cloudberry carvings glow softly around the open stone vault. Inspect the Sovereign Pilot’s Echo Pedestal inside!',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }

      // Specific item placements (Shadowgate/Maniac Mansion combo puzzle!)
      if (verb === 'use' && selectedItemId === 'cranberry_badge') {
        if (adventure.cranberrySealPlaced) {
          return {
            speaker: charName,
            text: 'The Wild Cranberry Badge is already seated firmly in the left stone recess.',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }
        return {
          speaker: charName,
          text: `${charName} presses the Wild Cranberry Badge (Muileag) into the left heraldic recess—crimson light threads along the ancient stone!`,
          logKind: 'lore',
          sfx: 'hearth_light',
          adventurePatch: { cranberrySealPlaced: true },
          grantXp: 25,
        };
      }

      if (verb === 'use' && selectedItemId === 'cloudberry_badge') {
        if (adventure.cloudberrySealPlaced) {
          return {
            speaker: charName,
            text: 'The Golden Cloudberry Badge is already seated firmly in the right stone recess.',
            logKind: 'dialogue',
            sfx: 'ui_click',
          };
        }
        return {
          speaker: charName,
          text: `${charName} sets the Golden Cloudberry Badge (Oighreag) into the right heraldic recess—amber highland light chimes across the vault face!`,
          logKind: 'lore',
          sfx: 'sunflower_bloom',
          adventurePatch: { cloudberrySealPlaced: true },
          grantXp: 25,
        };
      }

      // Auto-complete convenience or Silver Moon-Key turn
      if (verb === 'open' || verb === 'use' || verb === 'ward') {
        const nextCranberry = adventure.cranberrySealPlaced || adventure.hasCranberryBadge;
        const nextCloudberry = adventure.cloudberrySealPlaced || adventure.hasCloudberryBadge;

        if (!nextCranberry || !nextCloudberry || !adventure.hasSilverMoonKey) {
          const missing: string[] = [];
          if (!nextCranberry) missing.push('Wild Cranberry Badge (Inveruglas Shore)');
          if (!nextCloudberry) missing.push('Golden Cloudberry Badge (Cloudberry Moor)');
          if (!adventure.hasSilverMoonKey) missing.push('Silver Moon-Key (Inveruglas Isle Castle)');
          return {
            speaker: charName,
            text: `The Double-Seal Clan Vault waits in quiet majesty. Still required to unlock Island I Vow: ${missing.join(' · ')}.`,
            logKind: 'dialogue',
            sfx: 'ui_click',
            adventurePatch: {
              cranberrySealPlaced: nextCranberry,
              cloudberrySealPlaced: nextCloudberry,
            },
          };
        }

        return {
          speaker: 'Island I Vow Vault',
          text: `${charName} seats both Clan MacFarlane badges—Cranberry and Cloudberry—turns the Silver Moon-Key from Inveruglas Isle, and raises MacFarlane’s Lantern! With a deep resonant hum of brass clockwork, the ancient stone vault swings wide!`,
          logKind: 'lore',
          sfx: 'victory',
          adventurePatch: {
            cranberrySealPlaced: true,
            cloudberrySealPlaced: true,
            islandVaultUnlocked: true,
          },
          unlockLoreIds: ['island_i_vow_lore', 'clan_plant_badges'],
          grantXp: 60,
        };
      }

      return {
        speaker: charName,
        text: `A massive stone door carved with "HOC TUEMUR — THIS I’LL DEFEND." Status: Cranberry Seal (${
          adventure.cranberrySealPlaced ? 'Placed' : adventure.hasCranberryBadge ? 'In Pack' : 'Missing'
        }) · Cloudberry Seal (${
          adventure.cloudberrySealPlaced ? 'Placed' : adventure.hasCloudberryBadge ? 'In Pack' : 'Missing'
        }) · Silver Moon-Key (${adventure.hasSilverMoonKey ? 'In Pack' : 'Missing'}).`,
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'astrolabe_pedestal') {
      if (!adventure.islandVaultUnlocked) {
        return {
          speaker: charName,
          text: 'Behind the sealed vault wall hums a familiar brass cadence—like a pocket watch ticking backward toward May 2025. Unlock the Clan MacFarlane Double-Seal Vault first.',
          logKind: 'narration',
          sfx: 'ui_click',
        };
      }
      if (adventure.hasSovereignAstrolabe) {
        return {
          speaker: 'Sovereign Pilot’s Echo',
          text: 'A gentle holographic ripple of the Sovereign Pilot at his cloud-keep desk smiles once and salutes with an "In Omnia Paratus" mug. Carry the Clockwork Astrolabe up to the Moonlit Peel Tower Beacon!',
          logKind: 'lore',
          sfx: 'lantern_dial',
        };
      }
      return {
        speaker: 'Sovereign Pilot’s Echo',
        text: 'Inside the Island I Vow vault rests the Sovereign Pilot’s Clockwork Astrolabe! As you lift it, an unspoken memory flashes: Ward 4B in May 2025, three guardians holding the perimeter while he bridged one lifetime across the Highlands. Carry this Astrolabe to the Moonlit Peel Tower Watch-Beacon!',
        logKind: 'lore',
        sfx: 'victory',
        adventurePatch: { hasSovereignAstrolabe: true },
        addItems: [
          {
            id: 'sovereign_astrolabe',
            name: 'Sovereign Pilot’s Clockwork Astrolabe',
            quantity: 1,
            description:
              'Recovered from the double-sealed vault of Island I Vow. Bridges Loch Sloy’s Peel Tower Beacon back to the May 2025 vigil.',
          },
        ],
        unlockLoreIds: ['sovereign_pilot_may_2025', 'island_i_vow_lore'],
        grantXp: 50,
      };
    }
  }

  // --- ROOM 8: MOONLIT PEEL TOWER & CONVERGENCE SUMMIT ---
  if (roomId === 'peel_tower_lookout') {
    if (hotspotId === 'border_redcap_gate') {
      if (progress.redcapOutcome === 'none') {
        return {
          speaker: 'Peel Tower Flagstones',
          text: 'CLANK—CLANK—CLANK! Heavy iron-shod boots stamp out of the moonlit arch—the Border Redcap raises his scarred pike! Stand your ground!',
          logKind: 'combat',
          sfx: 'rowan_ward',
          openEncounter: 'redcap',
        };
      }
      return {
        speaker: charName,
        text: 'The Border Redcap has yielded the watchtower flagstones. Only cool mountain wind and silver moonlight sweep the parapet now.',
        logKind: 'narration',
        sfx: 'ui_click',
      };
    }

    if (hotspotId === 'lantern_beacon') {
      if (progress.redcapOutcome === 'none') {
        return {
          speaker: charName,
          text: 'The iron-booted Border Redcap still guards the flagstones before the watch-beacon! Confront or ward him off first.',
          logKind: 'dialogue',
          sfx: 'ui_click',
        };
      }
      if (!adventure.hasSovereignAstrolabe) {
        return {
          speaker: 'Sage',
          text: 'The Peel Tower Watch-Beacon awaits its brass heart: sail across Loch Lomond from Inveruglas Shore to Inveruglas Isle and Island I Vow, unlock the Cranberry & Cloudberry Clan Vault, and bring back the Sovereign Pilot’s Clockwork Astrolabe!',
          logKind: 'dialogue',
          sfx: 'lantern_dial',
        };
      }
      return {
        speaker: 'Grand Convergence · MacFarlane’s Lantern',
        text: 'You seat the Sovereign Pilot’s Clockwork Astrolabe inside the Peel Tower Watch-Beacon and touch MacFarlane’s Lantern to the brass rings! A towering beam of warm amber and silver moonlight sweeps across Glen Sloy, Inveruglas Isle, Island I Vow—and softly illuminates Ward 4B in May 2025. The monitor steadies; the Sovereign Pilot smiles; Prime, Admin, and Root stand unbroken: "Hoc Tuemur — This I’ll Defend."',
        logKind: 'lore',
        sfx: 'victory',
        adventurePatch: { convergenceReached: true, lanternOil: 100 },
        progressPatch: { sliceComplete: true },
        grantXp: adventure.convergenceReached ? 0 : 120,
      };
    }

    if (hotspotId === 'loch_vista') {
      return {
        speaker: 'Peel Tower Overlook',
        text: 'Far below, Loch Sloy water rushes down past the Stone Bothy and Green Dragon Hollow into Loch Lomond, where Inveruglas Isle and Island I Vow gleam like silver jewels beneath MacFarlane’s Lantern.',
        logKind: 'narration',
        sfx: 'lantern_dial',
      };
    }
  }

  return {
    speaker: charName,
    text: `${charName} studies the scene carefully beneath MacFarlane’s Lantern, ready for your next command.`,
    logKind: 'narration',
    sfx: 'ui_click',
  };
}
