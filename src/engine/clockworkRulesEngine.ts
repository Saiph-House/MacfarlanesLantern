import { GridPos, ThemeId } from '../types/game';

export type FocalObserverId = 'prime' | 'admin' | 'sage' | 'em_sight';

export type TonalGelId = 'highland_natural' | 'woodstock_resonance' | 'grunge_90s';

export type CommunicationMode =
  | 'speech'
  | 'thought'
  | 'muttered'
  | 'glitch'
  | 'tic'
  | 'caption'
  | 'lyrical';

export interface CharacterModuleSpec {
  id: string;
  name: string;
  alias: string;
  role: string;
  osState: string;
  philosophy: string;
  kernelSpecs: string;
  wardrobe: string[];
  artifacts: string[];
  auraHex: string;
  borderDescription: string;
}

export const CHARACTER_MODULES: CharacterModuleSpec[] = [
  {
    id: 'V1',
    name: 'Prime',
    alias: 'The Glitch',
    role: 'The Linguistic Glitch · High Activation Energy',
    osState: 'Asynchronous Execution / Overclocked (Throttled via Ritalin Patch)',
    philosophy: 'Gravity is just a suggestion when you’re overclocked.',
    kernelSpecs: 'Jagged spiky electric-blue hair, lanky build, jagged electric-blue sparks.',
    wardrobe: [
      'Sleeveless denim vest with DIY & 8-bit patches',
      'Open red flannel over dark hoodie',
      'Dark ripped jeans & unlaced high-top sneakers',
    ],
    artifacts: [
      'Oversized thick-rimmed black glasses (invariant observation tool)',
      'The Unky-Board (polymorphic electric-blue hovering data-deck)',
      'Over-Ear Isolation Monitors',
    ],
    auraHex: '#38bdf8',
    borderDescription: 'Jagged notched frame · Electric-blue inner stroke',
  },
  {
    id: 'V2',
    name: 'Admin',
    alias: 'The Patch',
    role: 'Environment Optimizer · Waystation & Bartertown Admin',
    osState: 'Asynchronous Execution / System Admin',
    philosophy: 'Don’t just fix the bug; optimize the environment so the bug can’t survive.',
    kernelSpecs: 'Salt-and-pepper dreadlocks tied back, rugged, scanning for traces.',
    wardrobe: [
      'Long weathered leather duster',
      'Greased henley shirt, tactical harness & heavy combat boots',
      'Bandolier for cables, iron spikes & repair tools',
    ],
    artifacts: [
      'Legacy Glasses (Prime’s older frames, slightly snug)',
      'Matte-black Cybernetic Right Arm with green/orange circuitry & forearm tablet',
      'Green Phosphor Tablet for asynchronous logging',
    ],
    auraHex: '#4ade80',
    borderDescription: 'Sharp 90-degree rectangular frame · CRT-green inner stroke',
  },
  {
    id: 'V3',
    name: 'Sage',
    alias: 'The Root',
    role: 'Part-Time Stand-Up Philosopher · System Sage & Lorekeeper',
    osState: 'Pathological Homeostasis / Root Access (25Hz Calming Resonance)',
    philosophy: 'The system doesn’t just break; it evolves. Welcome to the debugging phase.',
    kernelSpecs: 'Long flowing white hair and well-groomed white beard.',
    wardrobe: [
      'Deep royal purple robes with gold circuit-board hem embroidery',
      'Worn leather satchel packed with manuals, ballads & schematics',
      'Sturdy Highland traveler boots',
    ],
    artifacts: [
      'The Staff of D20s (glowing violet orb with orbiting polyhedral dice)',
      'The Clockwork Necronomicon (grimoire fusing arcane folklore & glowing circuit traces)',
      'Pink Writing Quill & Retro Voxel Briefcases',
    ],
    auraHex: '#c084fc',
    borderDescription: 'Nebulous rounded frame · Purple & gold inner stroke',
  },
  {
    id: 'V4',
    name: 'Em',
    alias: 'Shield Maiden / The Firewall',
    role: 'Structural Damper · Biological Grounding Wire',
    osState: 'Silver Moonlight Firewall · Un-Flattened Temporal Sight',
    philosophy: 'Stabilize the grid and suture clashing timelines with living root and silver thread.',
    kernelSpecs: 'Mid-30s, dark hair, sharp steady gaze. Sees Rita’s un-flattened truth.',
    wardrobe: [
      'Heavy green utility jacket with U.E. patch & sunflower embroidery',
      'Wide-brimmed straw hat wrapped in living vines & sunflowers',
      'Knee pads, combat boots & fingerless gloves',
    ],
    artifacts: [
      'The Green Dragon Grimoire & Glowing Green Spellbook',
      'The Aegis Dome (translucent green protective barrier)',
      'The Botanist’s Dagger (sutures timeline bleed & waste heat)',
    ],
    auraHex: '#86efac',
    borderDescription: 'Organic vine-woven frame · Soft moss-green inner stroke',
  },
  {
    id: 'V5',
    name: 'Rita (The Cait Sìth)',
    alias: 'The Sentinel / Furry Node',
    role: 'Unhackable Environmental Barometer & Boundary Watcher',
    osState: 'Spatial Nullification Active · Quantum Observer Paradox',
    philosophy: 'Dry paws only. Never compromise perimeter integrity.',
    kernelSpecs:
      'High-gloss jet-black shorthair with a single white chest star, solid black front paws, white-tipped back toes only, golden-green eyes, and a visibly notched left ear.',
    wardrobe: ['High-gloss jet-black Highland coat (invariant)'],
    artifacts: ['Spatial Nullification Pathfinding (zero liquid contact)', 'Negative Space Debugger'],
    auraHex: '#fbbf24',
    borderDescription: 'Quantum observer frame · Shifts per active focal traveler',
  },
  {
    id: 'V6',
    name: 'JG',
    alias: 'The Traveler',
    role: 'External Database · Narrative Override',
    osState: 'Prime Cockpit / Techno-Mage / Cloud Architect',
    philosophy: 'I reject your reality and substitute my own.',
    kernelSpecs: 'Confident pilot across three evolutionary phases.',
    wardrobe: ['Brown leather flight jacket'],
    artifacts: ['Decision Engine Cockpit', 'In Omnia Paratus Coffee Cup'],
    auraHex: '#67e8f9',
    borderDescription: 'Technical telemetry frame · Cyan inner stroke',
  },
  {
    id: 'V7',
    name: 'Cassie',
    alias: 'The Observer',
    role: 'Independent Archival Unit · Field Hacker & Reality Logger',
    osState: 'Read-Only Memory with Aggressive Uplink',
    philosophy: 'Data doesn’t lie, but it depends on the lens. Log the truth before the system overwrites it.',
    kernelSpecs: 'Shoulder-length brown hair, calm observant bearing, thick-rimmed glasses.',
    wardrobe: [
      'Progressive pixel-gradient yellow-to-pink trench coat (The Coat Protocol)',
      'White tee, tactical denim & red high-top sneakers',
    ],
    artifacts: ['Forearm Uplink Scanner', 'Weathered "PRIVATE" Field Ledger', 'Hexagonal Shelter Tent'],
    auraHex: '#f472b6',
    borderDescription: 'Clean archival frame · Scanning laser green/pink stroke',
  },
  {
    id: 'V8',
    name: 'Christi',
    alias: 'The Structural Sorcerer',
    role: 'Master of Systems Architecture · Techno-Mystic Data Weaver',
    osState: 'Analytical Omniscience / Structural Sorcery',
    philosophy: 'Magic is just structural engineering that the system hasn’t fully documented yet.',
    kernelSpecs: 'Wavy dark blonde hair, serene piercing green eyes, authoritative calm.',
    wardrobe: [
      'The Mantle of Logic: deep blue & crimson robes trimmed in gold with illuminated geometry & circuit traces',
    ],
    artifacts: ['Illuminating Data Nodes', 'Teal-and-Gold Geometric Glasses', 'Mark of the Outlier'],
    auraHex: '#60a5fa',
    borderDescription: 'Brass clockwork & clean blueprint frame · Bright blue inner stroke',
  },
  {
    id: 'V9',
    name: 'Brittney',
    alias: 'The Sunflower Girl',
    role: 'Protected Ward · The Narrative Anchor',
    osState: 'Expressive Intelligence / Spontaneous Witchcraft Initialization',
    philosophy: 'She still found a way.',
    kernelSpecs: 'Heart-shaped face, green-hazel eyes, invariant corrective eyewear.',
    wardrobe: [
      'Flowing yellow-and-white dress woven from sunflower petals and golden vines',
      'Woven tan straw hat',
    ],
    artifacts: ['Invariant Eyewear', 'Gladiator Fields Sunflower Sanctuary Pocket Plane'],
    auraHex: '#facc15',
    borderDescription: 'Warm sun-baked rounded frame · Golden-yellow inner stroke',
  },
];

export interface RitaObserverRender {
  mode: 'cartoon_2d' | 'tactical_panther' | 'network_node' | 'unflattened_truth';
  title: string;
  caption: string;
  auraColor: string;
}

/**
 * 05_environmental_physics.xml — QuantumObserverEffect (V5_RITA)
 * Collapses Rita's (Cait Sith) visual rendering state based on the active Focal Observer.
 */
export function resolveQuantumObserverRita(observer: FocalObserverId): RitaObserverRender {
  switch (observer) {
    case 'prime':
      return {
        mode: 'cartoon_2d',
        title: 'Flat 2D 90s Cartoon Sentinel (Prime POV)',
        caption:
          'Under Prime’s overclocked gaze, Rita collapses into a high-gloss 2D cartoon cat—white chest star gleaming, notched left ear perked, breaking isometric depth.',
        auraColor: '#38bdf8',
      };
    case 'admin':
      return {
        mode: 'tactical_panther',
        title: 'Hyper-Focused Tactical Panther (Admin POV)',
        caption:
          'Under Admin’s perimeter scan, Rita renders as a sleek tactical Highland panther poised on dry stone, monitoring the ridge with crisp CRT-green sightlines.',
        auraColor: '#4ade80',
      };
    case 'sage':
      return {
        mode: 'network_node',
        title: 'Geometric Network Node (Sage POV)',
        caption:
          'Under Sage’s root access, Rita appears as a serene living network node wrapped in a softly pulsing violet-gold geometric aura.',
        auraColor: '#c084fc',
      };
    case 'em_sight':
      return {
        mode: 'unflattened_truth',
        title: 'Un-Flattened Truth (Em’s Shield-Maiden Sight)',
        caption:
          'Through Em’s Silver Moonlight Firewall, all three truths hold at once: a real black Highland cat with a notched ear, emitting a geometric aura and casting a playful 2D cartoon shadow.',
        auraColor: '#86efac',
      };
  }
}

export interface LiquidPhysicsResult {
  allowed: boolean;
  dragApplied: boolean;
  hoverFailure: boolean;
  logSpeaker: string;
  logMessage: string;
}

/**
 * 05_environmental_physics.xml — KineticConstraints / LiquidPhysics
 * Enforces Unky-Board hover failure over water/peat muck, Prime's drag unless Ascended,
 * and Rita's absolute Spatial Nullification (zero liquid contact).
 */
export function evaluateLiquidPhysics(
  observer: FocalObserverId,
  tileKind: 'loch' | 'peat_bog' | 'dry',
  isMoonAscended: boolean,
  primeThrottled: boolean
): LiquidPhysicsResult {
  if (tileKind === 'dry') {
    return { allowed: true, dragApplied: false, hoverFailure: false, logSpeaker: '', logMessage: '' };
  }

  if (tileKind === 'loch') {
    return {
      allowed: false,
      dragApplied: false,
      hoverFailure: observer === 'prime',
      logSpeaker: observer === 'prime' ? 'Prime' : 'Admin',
      logMessage:
        observer === 'prime'
          ? 'The Unky-Board sputters at the edge of Loch Sloy! "Those boards don’t work on water unless you’ve got power!" (Rita refuses to even look at the wet bank—Spatial Nullification active.)'
          : 'Loch Sloy drops off deep past the mossy bank. Rita skirts cleanly along the dry stones—never a wet paw.',
    };
  }

  // Peat Bog Shallows tile (walkable, but governed by Liquid Physics!)
  if (observer === 'prime') {
    if (isMoonAscended && !primeThrottled) {
      return {
        allowed: true,
        dragApplied: false,
        hoverFailure: false,
        logSpeaker: 'Prime',
        logMessage:
          'Lunar Ascension active! Electric-blue arcs crackle beneath the Unky-Board as Prime glides cleanly two inches above the wet peat muck.',
      };
    }
    return {
      allowed: true,
      dragApplied: true,
      hoverFailure: true,
      logSpeaker: 'Prime',
      logMessage:
        'Unky-Board hover failure over the wet peat bog! "Those boards don’t work on water unless you’ve got power!" Prime splashes ankle-deep in Highland muck until Full Moon Ascension kicks in.',
    };
  }

  if (observer === 'admin') {
    return {
      allowed: true,
      dragApplied: false,
      hoverFailure: false,
      logSpeaker: 'Admin',
      logMessage:
        'Heavy combat boots find solid tussocks across the wet peat bog. Admin notes dry-root stepping stones so Rita’s paws never touch water.',
    };
  }

  return {
    allowed: true,
    dragApplied: false,
    hoverFailure: false,
    logSpeaker: 'Sage',
    logMessage:
      'Sage steps unhurriedly along the mossy peat-ridge. Even across damp moorland, the Sentinel Rita pathfinds exclusively over dry roots and high stones.',
  };
}

export interface EnvironmentalBleedState {
  primaryLightHex: string;
  secondaryLightHex: string | null;
  coPresenceBoundary: boolean;
  resonanceHz: number | null;
  label: string;
}

/**
 * 05_environmental_physics.xml — EnvironmentalBleed & CoPresenceLogic
 */
export function getEnvironmentalBleed(
  observer: FocalObserverId,
  primeThrottled: boolean
): EnvironmentalBleedState {
  if (observer === 'prime') {
    return {
      primaryLightHex: primeThrottled ? '#94a3b8' : '#38bdf8',
      secondaryLightHex: '#4ade80',
      coPresenceBoundary: true,
      resonanceHz: null,
      label: primeThrottled
        ? 'Prime Throttled (Ritalin Patch · Flat Grey Aura) · Co-Presence Boundary Active'
        : 'Prime Overclocked (Electric Blue) vs. Admin (CRT Green) Lighting Boundary',
    };
  }
  if (observer === 'admin') {
    return {
      primaryLightHex: '#4ade80',
      secondaryLightHex: primeThrottled ? '#94a3b8' : '#38bdf8',
      coPresenceBoundary: true,
      resonanceHz: null,
      label: 'Admin CRT-Green Grounding Bleed · Co-Presence Boundary Active',
    };
  }
  if (observer === 'sage') {
    return {
      primaryLightHex: '#c084fc',
      secondaryLightHex: '#f5b942',
      coPresenceBoundary: false,
      resonanceHz: 25,
      label: 'Sage Purple-Gold Nebulae · 25Hz Calming Homeostasis Resonance',
    };
  }
  return {
    primaryLightHex: '#86efac',
    secondaryLightHex: '#e2e8f0',
    coPresenceBoundary: false,
    resonanceHz: 25,
    label: 'Em’s Silver Moonlight Firewall · Un-Flattened Perception Active',
  };
}

export interface DialogueVisualStyle {
  entityKey: 'prime' | 'admin' | 'sage' | 'em' | 'rita' | 'folklore';
  auraHex: string;
  borderRadiusClass: string;
  fontClass: string;
  interactionLabel: string | null;
  isCollision: boolean;
  isChained: boolean;
  isHarmony: boolean;
}

/**
 * 04_rendering_rules.xml (Visual Communication Protocol) + 06_interaction_rules.xml (Chaining & Collision)
 */
export function evaluateDialogueInteraction(
  speaker: string,
  previousSpeaker: string | null,
  primeThrottled: boolean
): DialogueVisualStyle {
  const s = speaker.toLowerCase();
  const prev = (previousSpeaker || '').toLowerCase();

  let entityKey: DialogueVisualStyle['entityKey'] = 'folklore';
  if (s.includes('prime')) entityKey = 'prime';
  else if (s.includes('admin')) entityKey = 'admin';
  else if (s.includes('sage')) entityKey = 'sage';
  else if (s.includes('em') || s.includes('sunflower') || s.includes('gladiator')) entityKey = 'em';
  else if (s.includes('rita') || s.includes('cait')) entityKey = 'rita';

  let prevKey: DialogueVisualStyle['entityKey'] = 'folklore';
  if (prev.includes('prime')) prevKey = 'prime';
  else if (prev.includes('admin')) prevKey = 'admin';
  else if (prev.includes('sage')) prevKey = 'sage';
  else if (prev.includes('em') || prev.includes('sunflower')) prevKey = 'em';
  else if (prev.includes('rita') || prev.includes('cait')) prevKey = 'rita';

  const isChained = Boolean(previousSpeaker && entityKey !== 'folklore' && entityKey === prevKey);
  const isCollision =
    (entityKey === 'prime' && prevKey === 'admin') ||
    (entityKey === 'admin' && prevKey === 'prime');
  const isHarmony =
    (entityKey === 'sage' && (prevKey === 'em' || prev.includes('brùnaidh'))) ||
    (entityKey === 'em' && prevKey === 'sage');

  let interactionLabel: string | null = null;
  if (isCollision) {
    interactionLabel = 'Cross-Entity Friction · Spark / Autocorrect';
  } else if (isHarmony) {
    interactionLabel = 'Harmonious Vine & Nebula Overlap';
  } else if (isChained) {
    interactionLabel =
      entityKey === 'prime'
        ? 'Chained Electric Arc'
        : entityKey === 'admin'
        ? 'Chained CRT Trace'
        : 'Chained Resonance';
  }

  switch (entityKey) {
    case 'prime':
      return {
        entityKey,
        auraHex: primeThrottled ? '#94a3b8' : '#38bdf8',
        borderRadiusClass: 'rounded-none',
        fontClass: 'font-mono-tabular',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
    case 'admin':
      return {
        entityKey,
        auraHex: '#4ade80',
        borderRadiusClass: 'rounded-sm',
        fontClass: 'font-display',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
    case 'sage':
      return {
        entityKey,
        auraHex: '#c084fc',
        borderRadiusClass: 'rounded-2xl',
        fontClass: 'font-display',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
    case 'em':
      return {
        entityKey,
        auraHex: '#86efac',
        borderRadiusClass: 'rounded-xl',
        fontClass: 'font-sans italic',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
    case 'rita':
      return {
        entityKey,
        auraHex: '#fbbf24',
        borderRadiusClass: 'rounded-lg',
        fontClass: 'font-sans',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
    default:
      return {
        entityKey,
        auraHex: 'var(--border-subtle)',
        borderRadiusClass: 'rounded-lg',
        fontClass: 'font-sans',
        interactionLabel,
        isCollision,
        isChained,
        isHarmony,
      };
  }
}

export interface DebuggerDiagnostic {
  id: string;
  protocol: string;
  status: 'Clear' | 'Alert';
  somaticResponse: string;
  detail: string;
}

/**
 * 06_interaction_rules.xml — NegativeSpaceDebugger (Sentinel Rita)
 */
export function runNegativeSpaceDebugger(params: {
  theme: ThemeId;
  playerPos: GridPos;
  focalObserver: FocalObserverId;
  tonalGel: TonalGelId;
  primeThrottled: boolean;
  reducedMotion: boolean;
}): DebuggerDiagnostic[] {
  const isLightMode = params.theme === 'high-contrast-light';
  const ritaSafe = true; // Rita's Spatial Nullification is enforced on dry gatepost (7, 3)

  return [
    {
      id: 'corporate_beige',
      protocol: 'Corporate Beige Injection Guard',
      status: 'Clear',
      somaticResponse: isLightMode
        ? 'Rita squints briefly at the bright parchment theme, then approves the 4.5:1 high-contrast ink.'
        : 'Rita purrs steadily—zero corporate beige detected; authentic 16-bit Highland & comic ink borders holding firm.',
      detail: `Active theme: ${params.theme}. Dual-stroke entity borders & Scottish folklore vocabulary verified.`,
    },
    {
      id: 'environmental_bleed',
      protocol: 'Environmental Bleed & Co-Presence Boundary',
      status: params.primeThrottled && params.focalObserver === 'prime' ? 'Alert' : 'Clear',
      somaticResponse:
        params.primeThrottled && params.focalObserver === 'prime'
          ? 'Rita stares intently at a dimmed corner—Prime is running the Throttled Ritalin Patch (flat grey aura).'
          : 'Rita tracks the active light boundary across the flagstones—localized entity bleed confirmed.',
      detail: getEnvironmentalBleed(params.focalObserver, params.primeThrottled).label,
    },
    {
      id: 'spatial_nullification',
      protocol: 'Liquid Physics & Spatial Nullification (V5_RITA)',
      status: ritaSafe ? 'Clear' : 'Alert',
      somaticResponse:
        'Rita flicks her notched left ear and checks her white-tipped back toes—100% dry stone contact, zero wet paws.',
      detail: `Party at (${params.playerPos.x}, ${params.playerPos.y}). Rita anchored strictly on dry mossy gatepost (7, 3).`,
    },
    {
      id: 'quantum_observer',
      protocol: 'Quantum Observer Collapse & Entity Separation',
      status: 'Clear',
      somaticResponse:
        'Rita holds exact spatial coordinates with zero temporal paradox or entity bleed.',
      detail: `Active Observer: ${resolveQuantumObserverRita(params.focalObserver).title}. Tonal Gel: ${params.tonalGel.replace('_', ' ')}.`,
    },
  ];
}

export const ENGINE_PATCH_HIGHLIGHTS = [
  {
    version: 'v3.2',
    title: 'Sentinel Paradox & Visual Communication Origins',
    summary:
      'Codified Rita’s perception-rendering rules and bound dialogue borders, colors, and typography directly to the active speaking aspect.',
  },
  {
    version: 'v4.3',
    title: 'Quantum Observer Effect & Empathic Resonance',
    summary:
      'Upgraded Rita’s paradox so her visual form collapses explicitly based on Prime, Admin, Sage, or Em’s un-flattened sight.',
  },
  {
    version: 'v4.4',
    title: 'Name Sovereignty & Entity Shifter Protocol',
    summary:
      'Formalized Dual-Stroke Visual Communication, Same-Entity Chaining, Prime-vs-Admin Collision friction, and explicit Entity Shift rules.',
  },
  {
    version: 'v4.5.1–4.8',
    title: 'Clockwork Sorcery & Dual-Engine Accessibility Loop',
    summary:
      'Fused deterministic XML rules lookup with deep semantic screen-reader alt-text channels and Spiral Integration inside MacFarlane’s Lantern.',
  },
];
