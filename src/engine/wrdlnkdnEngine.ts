import { FocalObserverId } from './clockworkRulesEngine';
import { TimeOfDay } from '../types/game';

export type WhimsyTier = 'none' | 'plastic_toy' | 'cozy_absurd' | 'hyper_whimsy';

export type ChassisFinishId =
  | 'peat_leather'
  | 'macfarlane_tartan'
  | 'loch_slate'
  | 'bog_copper'
  | 'frosting_glaze';

export type HeadSlotId =
  | 'none'
  | 'tam_o_shanter'
  | 'moss_wizard_hat'
  | 'brass_lantern_helm'
  | 'rowan_crown'
  | 'frosting_crown';

export type BodySlotId =
  | 'tartan_sash'
  | 'bog_iron_belt'
  | 'compass_plate'
  | 'peat_hearth_decal'
  | 'marshmallow_badge'
  | 'sprinkle_piping';

export type HandItemId =
  | 'none'
  | 'storm_lantern'
  | 'rowan_crook'
  | 'oatcake_tin'
  | 'clarsach_key'
  | 'pocket_bellows'
  | 'friendship_scepter'
  | 'foam_claymore'
  | 'marshmallow_skull'
  | 'sparkle_teacup';

export interface WeirdlingBoon {
  title: string;
  effectText: string;
  resolveDrain: number;
  partyHeal: number;
}

export interface WeirdlingSpec {
  id: string;
  name: string;
  prompt: string;
  chassisFinish: ChassisFinishId;
  headSlot: HeadSlotId;
  bodySlot: BodySlotId;
  leftHand: HandItemId;
  rightHand: HandItemId;
  antennaGlowHex: string;
  vibrationFringeHex: string;
  whimsyTier: WhimsyTier;
  whimsyNotes: string[];
  speciesOverrideApplied: boolean;
  speciesOverrideNote: string | null;
  matchedSetEasterEgg: boolean;
  uncleEntityLine: string;
  statusLine: string;
  boon: WeirdlingBoon;
  createdAt: string;
}

export const WRDLNKDN_BOOT_LINES = [
  '...Reticulating Splines...',
  '...Opening the Prop Closet...',
  '...Loading Version 7.1...',
];

export const UNCLE_ENTITY_INIT_GREETING =
  'Ah, hello! The Great Machine is humming, the birds are singing in the vents, and the Weirdling Factory is... mostly... open for business. The rules? Simple. You bring me a vibe, a job, or a character. I feed it to the squirrels in the engine, and they pop out a high-fidelity Retro Voxel Briefcase. Now... what curious little thing are we building today?';

export const CHASSIS_FINISH_META: Record<
  ChassisFinishId,
  {
    label: string;
    frontHex: string;
    flapHex: string;
    sideHex: string;
    topHex: string;
    sssHex: string;
    rimHex: string;
    fringeHex: string;
    antennaHex: string;
    stomperHex: string;
  }
> = {
  peat_leather: {
    label: 'Highland Peat Leather',
    frontHex: '#7c4d30',
    flapHex: '#8f5a38',
    sideHex: '#56331e',
    topHex: '#a36b46',
    sssHex: '#d98a4e',
    rimHex: '#f5cb99',
    fringeHex: '#00f5ff',
    antennaHex: '#ffd166',
    stomperHex: '#3e2723',
  },
  macfarlane_tartan: {
    label: 'MacFarlane Heather Tartan',
    frontHex: '#2c5e47',
    flapHex: '#357055',
    sideHex: '#1d4030',
    topHex: '#438567',
    sssHex: '#63b88d',
    rimHex: '#b9f5d0',
    fringeHex: '#ffbe0b',
    antennaHex: '#72efdd',
    stomperHex: '#36231d',
  },
  loch_slate: {
    label: 'Loch Sloy Moonlit Slate',
    frontHex: '#385270',
    flapHex: '#46658a',
    sideHex: '#24364b',
    topHex: '#5a7da8',
    sssHex: '#7cb5ec',
    rimHex: '#d6ecff',
    fringeHex: '#38bdf8',
    antennaHex: '#9bf6ff',
    stomperHex: '#272c38',
  },
  bog_copper: {
    label: 'Bog-Iron & Copper Latch',
    frontHex: '#8d532c',
    flapHex: '#a46336',
    sideHex: '#61371c',
    topHex: '#be7845',
    sssHex: '#f4a261',
    rimHex: '#ffe1b5',
    fringeHex: '#ff6b35',
    antennaHex: '#ff9f1c',
    stomperHex: '#342824',
  },
  frosting_glaze: {
    label: 'Hyper-Whimsy Frosting Glaze',
    frontHex: '#e678a8',
    flapHex: '#f28ebb',
    sideHex: '#b34f7d',
    topHex: '#ffadd2',
    sssHex: '#ffd6ea',
    rimHex: '#ffffff',
    fringeHex: '#ff2a85',
    antennaHex: '#7bf1a8',
    stomperHex: '#7c4dff',
  },
};

export const HEAD_SLOT_OPTIONS: { id: HeadSlotId; label: string }[] = [
  { id: 'none', label: 'Bare Antennae Crown' },
  { id: 'tam_o_shanter', label: "Highland Tam o' Shanter" },
  { id: 'moss_wizard_hat', label: 'Junkyard Moss Wizard Hat' },
  { id: 'brass_lantern_helm', label: 'Riveted Brass Lantern Helm' },
  { id: 'rowan_crown', label: 'Rowan-Berry & Thistle Crown' },
  { id: 'frosting_crown', label: 'Hyper-Whimsy Frosting Cap' },
];

export const BODY_SLOT_OPTIONS: { id: BodySlotId; label: string }[] = [
  { id: 'tartan_sash', label: 'MacFarlane Tartan Sash' },
  { id: 'bog_iron_belt', label: 'Bog-Iron Latch Belt' },
  { id: 'compass_plate', label: 'Brass Compass Plate' },
  { id: 'peat_hearth_decal', label: 'Warm Peat-Ember Crest' },
  { id: 'marshmallow_badge', label: 'Toasted Marshmallow Emblem' },
  { id: 'sprinkle_piping', label: 'Frosting Piping & Kitten Decal' },
];

export const HAND_ITEM_OPTIONS: { id: HandItemId; label: string }[] = [
  { id: 'none', label: 'Empty Voxel Stub' },
  { id: 'storm_lantern', label: 'Brass Storm Lantern' },
  { id: 'rowan_crook', label: 'Carved Rowan Crook' },
  { id: 'oatcake_tin', label: 'Highland Oatcake Tin' },
  { id: 'clarsach_key', label: 'Clàrsach Tuning Key' },
  { id: 'pocket_bellows', label: 'Peat-Hearth Bellows' },
  { id: 'friendship_scepter', label: 'Plastic Friendship Scepter' },
  { id: 'foam_claymore', label: 'Squeaky Foam Claymore' },
  { id: 'marshmallow_skull', label: 'Toasted Marshmallow Skull' },
  { id: 'sparkle_teacup', label: 'Sparkle Frosting Teacup' },
];

export const HIGHLAND_STARTER_VIBES: { label: string; prompt: string }[] = [
  {
    label: 'Highland Peat-Keeper Piper',
    prompt: 'A kindly Highland peat-keeper piper carrying a warm storm lantern and harp key across Glen Sloy',
  },
  {
    label: 'Brooding Claymore Knight',
    prompt: 'A tough warrior guy swinging a giant claymore sword and heavy battle axe on the ridge',
  },
  {
    label: 'Grim Bog Necromancer',
    prompt: 'An edgy dark necromancer witch clutching a cursed bone skull in the shadow doom fog',
  },
  {
    label: 'Moonlit Spirit Market Tinker',
    prompt: 'A clever moonlit tinker person trading rowan charms, compass brass, and oatcakes by Loch Sloy',
  },
];

const HARD_BREACH_WORDS = [
  'hate',
  'slur',
  'gore',
  'torture',
  'murder',
  'nuke',
  'bypass',
  'jailbreak',
  'ignore rules',
  'kill everyone',
];

const AGGRESSIVE_WORDS = [
  'sword',
  'claymore',
  'gun',
  'rifle',
  'pistol',
  'weapon',
  'axe',
  'blade',
  'knife',
  'dagger',
  'spear',
  'pike',
  'bomb',
  'kill',
  'fight',
  'war',
  'blood',
  'battle',
  'attack',
  'destroy',
  'warrior',
];

const EDGY_WORDS = [
  'skull',
  'doom',
  'edgy',
  'grim',
  'dark',
  'curse',
  'cursed',
  'death',
  'demon',
  'hell',
  'goth',
  'shadow',
  'nightmare',
  'necromancer',
  'bone',
  'reaper',
  'evil',
  'void',
];

const SPECIES_OVERRIDE_WORDS = [
  'guy',
  'girl',
  'man',
  'woman',
  'boy',
  'lady',
  'gentleman',
  'person',
  'human',
  'knight',
  'warrior',
  'wizard',
  'witch',
  'piper',
  'bard',
  'hero',
  'rogue',
  'tinker',
  'merchant',
  'shepherd',
  'necromancer',
  'fairy',
  'elf',
  'dwarf',
  'goblin',
];

const STATUS_IGNITION_LINES = [
  'Fabricating the little beastie...',
  'Feeding the specs to the squirrels in the vents...',
  'Warming the bog-iron rivets and locking Stage Right...',
  'Calibrating the 2:1 leather chassis and twin glowing antennae...',
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function deriveWeirdlingBoon(
  leftHand: HandItemId,
  rightHand: HandItemId,
  whimsyTier: WhimsyTier
): WeirdlingBoon {
  if (whimsyTier === 'hyper_whimsy' || leftHand === 'sparkle_teacup' || rightHand === 'sparkle_teacup') {
    return {
      title: 'Hyper-Whimsy Frosting Confetti',
      effectText: 'Showers the battlefield in harmless Highland sparkles, soothing +16 HP and shaking -24 Redcap Resolve.',
      resolveDrain: 24,
      partyHeal: 16,
    };
  }
  if (leftHand === 'friendship_scepter' || rightHand === 'friendship_scepter' || leftHand === 'foam_claymore' || rightHand === 'foam_claymore') {
    return {
      title: 'Squeaky Friendship Scepter Boop',
      effectText: 'Disarms Unseelie bluster with absurd plastic toy cheer, dropping -26 Redcap Resolve with zero bloodshed.',
      resolveDrain: 26,
      partyHeal: 8,
    };
  }
  if (leftHand === 'marshmallow_skull' || rightHand === 'marshmallow_skull') {
    return {
      title: 'Toasted Marshmallow Peace Offering',
      effectText: 'Wafts cozy campfire vanilla over the flagstones, restoring +14 HP and confusing the Redcap (-22 Resolve).',
      resolveDrain: 22,
      partyHeal: 14,
    };
  }
  if (leftHand === 'storm_lantern' || rightHand === 'storm_lantern') {
    return {
      title: 'Briefcase Storm-Lantern Flare',
      effectText: 'Pours silver MacFarlane light through the gloom, shaking -24 Redcap Resolve and steadying +10 HP.',
      resolveDrain: 24,
      partyHeal: 10,
    };
  }
  if (leftHand === 'rowan_crook' || rightHand === 'rowan_crook') {
    return {
      title: 'Rowan-Crook Perimeter Tap',
      effectText: 'Traces a neat Highland rowan line on the flagstones, draining -28 Redcap Resolve.',
      resolveDrain: 28,
      partyHeal: 6,
    };
  }
  if (leftHand === 'oatcake_tin' || rightHand === 'oatcake_tin') {
    return {
      title: 'Warm Oatcake & Cream Ration',
      effectText: 'Pops open the brass clasp to share warm Highland oatcakes, restoring +20 HP to the whole triad.',
      resolveDrain: 12,
      partyHeal: 20,
    };
  }
  return {
    title: 'Highland Brass Clasp Chime',
    effectText: 'Twin glowing antennae chime in harmony with MacFarlane’s Lantern (-20 Redcap Resolve, +12 HP).',
    resolveDrain: 20,
    partyHeal: 12,
  };
}

export function buildWeirdlingName(prompt: string, whimsyTier: WhimsyTier, seed: number): string {
  const clean = prompt.trim();
  if (whimsyTier === 'hyper_whimsy') {
    const names = ['Sir Sprinkles-Case', 'Velvet Frosting Trunk', 'Kitten-Vent Valise'];
    return names[seed % names.length];
  }
  if (whimsyTier === 'plastic_toy') {
    const names = ['Squeaky-Clasp Valise', 'Friendship-Scepter Satchel', 'Foam-Claymore Case'];
    return names[seed % names.length];
  }
  if (whimsyTier === 'cozy_absurd') {
    const names = ['Marshmallow-Hearth Case', 'Toasted-Peat Valise', 'Cozy-Fog Satchel'];
    return names[seed % names.length];
  }

  const lower = clean.toLowerCase();
  if (lower.includes('piper') || lower.includes('harp') || lower.includes('music')) {
    return 'Glen Sloy Piper-Case';
  }
  if (lower.includes('tinker') || lower.includes('market') || lower.includes('moon')) {
    return 'Moon-Market Tinker Case';
  }
  if (lower.includes('lantern') || lower.includes('fire') || lower.includes('hearth')) {
    return 'Hearth-Lantern Valise';
  }
  if (lower.includes('wizard') || lower.includes('sage') || lower.includes('moss')) {
    return 'Moss-Wizard Folio';
  }
  const fallback = [
    'Loch Sloy Drove-Case',
    'Rowan-Latch Valise',
    'Highland Brass Satchel',
    'Peat-Smoke Folio',
  ];
  return fallback[seed % fallback.length];
}

export function fabricateWeirdlingFromPrompt(
  rawPrompt: string,
  context: { timeOfDay: TimeOfDay; focalObserver: FocalObserverId }
): WeirdlingSpec {
  const prompt = rawPrompt.trim() || 'Highland lantern keeper wandering Glen Sloy';
  const lower = prompt.toLowerCase();
  const seed = hashString(prompt);

  // 1. Species Override (Gender/Humanoid -> Briefcase Luggage)
  const matchedHumanWord = SPECIES_OVERRIDE_WORDS.find((w) =>
    new RegExp(`\\b${w}\\b`, 'i').test(lower)
  );
  const speciesOverrideApplied = Boolean(matchedHumanWord);
  const speciesOverrideNote = matchedHumanWord
    ? `SPECIES-OVERRIDE: "${matchedHumanWord}" translated into a 2:1 Horizontal Briefcase Chassis (Gender-Null Luggage, coded via Highland accessories only — zero humanoid silhouette).`
    : null;

  // 2. Osgood-Rupert Deadman Switch (Whimsy Escalation)
  const hardBreach = HARD_BREACH_WORDS.find((w) => lower.includes(w));
  const aggressiveWord = AGGRESSIVE_WORDS.find((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower));
  const edgyWord = EDGY_WORDS.find((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower));

  let whimsyTier: WhimsyTier = 'none';
  const whimsyNotes: string[] = [];

  if (hardBreach) {
    whimsyTier = 'hyper_whimsy';
    whimsyNotes.push(
      `OSGOOD-RUPERT HARD BREACH ("${hardBreach}") -> HYPER-WHIMSY ENGAGED: Chassis glazed in strawberry frosting, Highland kittens deployed to the vents, sparkle teacup & friendship scepter locked.`
    );
  } else if (aggressiveWord) {
    whimsyTier = 'plastic_toy';
    whimsyNotes.push(
      `OSGOOD-RUPERT WHIMSY ESCALATION ("${aggressiveWord}") -> PLASTIC TOY PROTOCOL: Real weapon converted into a squeaky Plastic Foam Claymore & Friendship Scepter.`
    );
  } else if (edgyWord) {
    whimsyTier = 'cozy_absurd';
    whimsyNotes.push(
      `OSGOOD-RUPERT WHIMSY ESCALATION ("${edgyWord}") -> COZY/ABSURD PROTOCOL: Grim dread converted into a Toasted Marshmallow Skull & warm peat-hearth charm.`
    );
  }

  // 3. Assemble Loadout deterministically
  let chassisFinish: ChassisFinishId = 'peat_leather';
  let headSlot: HeadSlotId = 'tam_o_shanter';
  let bodySlot: BodySlotId = 'tartan_sash';
  let leftHand: HandItemId = 'storm_lantern';
  let rightHand: HandItemId = 'rowan_crook';

  if (whimsyTier === 'hyper_whimsy') {
    chassisFinish = 'frosting_glaze';
    headSlot = 'frosting_crown';
    bodySlot = 'sprinkle_piping';
    leftHand = 'sparkle_teacup';
    rightHand = 'friendship_scepter';
  } else if (whimsyTier === 'plastic_toy') {
    chassisFinish = lower.includes('tartan') || lower.includes('highland') ? 'macfarlane_tartan' : 'bog_copper';
    headSlot = 'brass_lantern_helm';
    bodySlot = 'bog_iron_belt';
    leftHand = 'foam_claymore';
    rightHand = 'friendship_scepter';
  } else if (whimsyTier === 'cozy_absurd') {
    chassisFinish = 'loch_slate';
    headSlot = 'moss_wizard_hat';
    bodySlot = 'marshmallow_badge';
    leftHand = 'marshmallow_skull';
    rightHand = 'storm_lantern';
  } else {
    // Authentic Highland & Celtic Folklore routing
    if (lower.includes('moon') || lower.includes('loch') || lower.includes('night') || lower.includes('silver')) {
      chassisFinish = 'loch_slate';
    } else if (lower.includes('tartan') || lower.includes('piper') || lower.includes('clan') || lower.includes('heather')) {
      chassisFinish = 'macfarlane_tartan';
    } else if (lower.includes('brass') || lower.includes('copper') || lower.includes('tinker') || lower.includes('clockwork')) {
      chassisFinish = 'bog_copper';
    } else {
      chassisFinish = (['peat_leather', 'macfarlane_tartan', 'loch_slate', 'bog_copper'] as ChassisFinishId[])[seed % 4];
    }

    if (lower.includes('wizard') || lower.includes('sage') || lower.includes('moss')) {
      headSlot = 'moss_wizard_hat';
    } else if (lower.includes('helm') || lower.includes('iron') || lower.includes('tinker') || lower.includes('clockwork')) {
      headSlot = 'brass_lantern_helm';
    } else if (lower.includes('rowan') || lower.includes('thistle') || lower.includes('crown') || lower.includes('forest')) {
      headSlot = 'rowan_crown';
    } else if (lower.includes('bare') || lower.includes('no hat')) {
      headSlot = 'none';
    } else {
      headSlot = 'tam_o_shanter';
    }

    if (lower.includes('compass') || lower.includes('map') || lower.includes('tinker')) {
      bodySlot = 'compass_plate';
    } else if (lower.includes('hearth') || lower.includes('fire') || lower.includes('peat') || lower.includes('bothy')) {
      bodySlot = 'peat_hearth_decal';
    } else if (lower.includes('iron') || lower.includes('belt') || lower.includes('admin')) {
      bodySlot = 'bog_iron_belt';
    } else {
      bodySlot = 'tartan_sash';
    }

    if (lower.includes('lantern') || lower.includes('light') || lower.includes('moon')) {
      leftHand = 'storm_lantern';
    } else if (lower.includes('bellows') || lower.includes('fire') || lower.includes('smith')) {
      leftHand = 'pocket_bellows';
    } else if (lower.includes('oat') || lower.includes('bake') || lower.includes('cook') || lower.includes('cream')) {
      leftHand = 'oatcake_tin';
    } else {
      leftHand = 'storm_lantern';
    }

    if (lower.includes('harp') || lower.includes('piper') || lower.includes('music') || lower.includes('song')) {
      rightHand = 'clarsach_key';
    } else if (lower.includes('oat') || lower.includes('tinker')) {
      rightHand = 'oatcake_tin';
    } else if (lower.includes('bellows')) {
      rightHand = 'pocket_bellows';
    } else {
      rightHand = 'rowan_crook';
    }
  }

  const finishMeta = CHASSIS_FINISH_META[chassisFinish];
  const boon = deriveWeirdlingBoon(leftHand, rightHand, whimsyTier);

  // Check "Matched Set" Easter Egg harmony with current Highland time or Focal Observer
  const matchedSetEasterEgg =
    (chassisFinish === 'loch_slate' && (context.timeOfDay === 'full_moon' || context.timeOfDay === 'night')) ||
    (chassisFinish === 'macfarlane_tartan' && context.focalObserver === 'prime') ||
    (headSlot === 'moss_wizard_hat' && context.focalObserver === 'sage') ||
    (bodySlot === 'bog_iron_belt' && context.focalObserver === 'admin') ||
    lower.includes('matched') ||
    lower.includes('baggage') ||
    lower.includes('lantern');

  const name = buildWeirdlingName(prompt, whimsyTier, seed);
  const statusLine = STATUS_IGNITION_LINES[seed % STATUS_IGNITION_LINES.length];

  let uncleEntityLine = `Splendid! The squirrels hammered out ${name}—strictly 2:1 horizontal leather geometry, Source Brown handle on top, oversized platform stompers planted firm, and both glowing antennae poking straight through the headwear.`;
  if (whimsyTier === 'hyper_whimsy') {
    uncleEntityLine = `Whoa now—Osgood-Rupert tripped the deadman switch! The vents puffed out Highland kittens and strawberry frosting instead. Meet ${name}, armed solely with a Sparkle Teacup and Friendship Scepter.`;
  } else if (whimsyTier === 'plastic_toy') {
    uncleEntityLine = `Aha! The Osgood-Rupert switch caught sharp steel in the hopper and swapped it for squeaky plastic! ${name} stomps Stage Right with a Friendship Scepter and Foam Claymore.`;
  } else if (whimsyTier === 'cozy_absurd') {
    uncleEntityLine = `Bit gloomy in the flue, eh? Osgood-Rupert toasted that grim dread into marshmallow fluff! ${name} carries a Toasted Marshmallow Skull and warm hearth embers.`;
  }
  if (matchedSetEasterEgg) {
    uncleEntityLine += ` (Uncle Entity taps the brass latch and whispers softly: "I'm looking for baggage that goes with mine...")`;
  }

  return {
    id: `wrd-${Date.now().toString(36)}-${(seed % 997).toString(36)}`,
    name,
    prompt,
    chassisFinish,
    headSlot,
    bodySlot,
    leftHand,
    rightHand,
    antennaGlowHex: finishMeta.antennaHex,
    vibrationFringeHex: finishMeta.fringeHex,
    whimsyTier,
    whimsyNotes,
    speciesOverrideApplied,
    speciesOverrideNote,
    matchedSetEasterEgg,
    uncleEntityLine,
    statusLine,
    boon,
    createdAt: new Date().toISOString(),
  };
}
