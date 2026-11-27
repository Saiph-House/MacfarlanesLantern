import { InventoryItem } from '../types/game';

export type WaystationTierId = 'hearth_core' | 'rowan_perimeter' | 'lantern_beacon';

export interface WaystationTierDef {
  id: WaystationTierId;
  tierNumber: 1 | 2 | 3;
  name: string;
  builder: string;
  requirementLabel: string;
  effectSummary: string;
  folkloreNote: string;
}

export const WAYSTATION_RESTORATION_TIERS: WaystationTierDef[] = [
  {
    id: 'hearth_core',
    tierNumber: 1,
    name: 'Tier 1 · Hearth Core',
    builder: 'Admin (V2) & The Brùnaidh',
    requirementLabel: 'Dry peat embers & polite Highland hospitality',
    effectSummary:
      'Restores warm shelter inside the Stone Bothy, enables full party HP/Resolve rest, and refills MacFarlane’s Lantern to 100% oil.',
    folkloreNote:
      'A well-swept hearth honored with oatcakes and cream anchors the boundary against moorland chill.',
  },
  {
    id: 'rowan_perimeter',
    tierNumber: 2,
    name: 'Tier 2 · Rowan & Salt Perimeter',
    builder: 'Admin (V2 — The Patch)',
    requirementLabel: 'Requires Tier 1 + Wild Rowan Wood Sprig',
    effectSummary:
      'Weaves red-threaded rowan sprigs and dry hearth salt across the threshold, shielding the waystation from The Sluagh on the west wind and granting +15 max Resolve in warding.',
    folkloreNote:
      'Rowan wood blunts Unseelie glamour; salt and cold iron mark a clear, courteous boundary.',
  },
  {
    id: 'lantern_beacon',
    tierNumber: 3,
    name: 'Tier 3 · Moon-Glass Lantern Beacon',
    builder: 'Admin (V2) & Sage (V3)',
    requirementLabel: 'Requires Tier 2 + Moon-Glass Lens',
    effectSummary:
      'Mounts a brass reflector tuned to MacFarlane’s Lantern above the bothy lintel—reduces travel oil drain by half across Glen Sloy and reveals distant Loch Lomond spirit roads.',
    folkloreNote:
      'Echoes the midnight beacon watch of Clan MacFarlane between Inveruglas Isle and Island I Vow.',
  },
];

export interface AnaCraftingRecipe {
  id: string;
  name: string;
  anaTier: string;
  anaPriority: string;
  somaticMeasure: string;
  ingredientsLabel: string;
  requiresFlag?: 'cranberry' | 'cloudberry' | 'rowan';
  effectLabel: string;
  description: string;
  outputItem: InventoryItem;
  immediateHealHp?: number;
  immediateRestoreResolve?: number;
  immediateOilBoost?: number;
  calmsPrime?: boolean;
}

export const ANA_CRAFTING_RECIPES: AnaCraftingRecipe[] = [
  {
    id: 'bannock_cream',
    name: 'Warm Bannocks & Fresh Cream',
    anaTier: 'ANA Priority 3 · Sync-Protocol',
    anaPriority: 'High-Trust Hospitality Feasting',
    somaticMeasure: 'The Palm-Full (oats) + The Dash (cream)',
    ingredientsLabel: 'Waystation hearth oats & clean dairy (Always available at hearth)',
    effectLabel: 'Crafts +1 Oatcake & Bowl of Cream · Restores +20 HP to triad',
    description:
      'Griddle-baked Highland oatcakes paired with fresh cream. Honored by the Brùnaidh and Seelie Court Heralds as pure reciprocity without insult.',
    outputItem: {
      id: 'oatcake_cream',
      name: 'Oatcake & Bowl of Cream',
      quantity: 1,
      description: 'Simple Highland hospitality offering honored by hearth spirits (ANA Sync-Protocol).',
    },
    immediateHealHp: 20,
  },
  {
    id: 'cranberry_poultice',
    name: 'Medicinal Cranberry Poultice (Muileag)',
    anaTier: 'ANA Tier 10 · Alchemical Precision',
    anaPriority: 'Low-Noise Clinical Restoration',
    somaticMeasure: 'The Pinch (crushed cranberry) + The Scosch (heather honey)',
    ingredientsLabel: 'Requires Wild Cranberry Badge (Muileag) gathered at Inveruglas Shore',
    requiresFlag: 'cranberry',
    effectLabel: 'Crafts +1 Cranberry Poultice · Restores full HP across party',
    description:
      'Clarified European Cranberry (Vaccinium oxycoccos) compress eliminating digestive and inflammatory kernel panics after cold moor crossings.',
    outputItem: {
      id: 'cranberry_poultice',
      name: 'Medicinal Cranberry Poultice',
      quantity: 1,
      description: 'ANA Tier 10 Alchemical Precision compress crafted from Clan MacFarlane cranberries.',
    },
    immediateHealHp: 999,
  },
  {
    id: 'cloudberry_cordial',
    name: 'Cloudberry & Heather Cordial (Oighreag)',
    anaTier: 'ANA Priority 2 · Adaptive Environmental Fuel',
    anaPriority: 'Highland Cold-Biome Cognitive Optimization',
    somaticMeasure: 'The Dash (amber nectar) + The Pinch (rowan bark)',
    ingredientsLabel: 'Requires Golden Cloudberry Badge (Oighreag) from Ben Vorlich Ridge',
    requiresFlag: 'cloudberry',
    effectLabel: 'Crafts +1 Cloudberry Cordial · Full Resolve + 35% Lantern Oil',
    description:
      'Warm amber Cloudberry (Rubus chamaemorus) elixir calibrated for cold Highland mist and clear working memory on long night watches.',
    outputItem: {
      id: 'cloudberry_cordial',
      name: 'Cloudberry & Heather Cordial',
      quantity: 1,
      description: 'ANA Adaptive Fuel brewed from Clan MacFarlane golden cloudberries.',
    },
    immediateRestoreResolve: 999,
    immediateOilBoost: 35,
  },
  {
    id: 'vagal_safety_anchor',
    name: 'Vagal Safety Anchor Ration (VSA)',
    anaTier: 'ANA Tier 12 · Vagal Safety Anchor',
    anaPriority: 'Monotropic Stability & Sensory Damper',
    somaticMeasure: 'The Ancestral Halt (exact familiar warmth, zero spice shock)',
    ingredientsLabel: 'Plain hearth-warm bannock & mild Highland cheese curds',
    effectLabel: 'Calms Prime’s sensory overload · Restores +25 Resolve & +20 HP',
    description:
      'Zero-friction, predictable safe-food ration acting as a structural damper during high-bitrate sensory overload—keeps Prime grounded without losing clarity.',
    outputItem: {
      id: 'vsa_ration',
      name: 'Vagal Safety Anchor Ration',
      quantity: 1,
      description: 'ANA Tier 12 safe-food damper stabilizing sensory overload and working memory.',
    },
    immediateHealHp: 20,
    immediateRestoreResolve: 25,
    calmsPrime: true,
  },
  {
    id: 'rowan_iron_charm',
    name: 'Rowan & Cold Iron Boundary Charm',
    anaTier: 'Waystation Craft · Unseelie Ward',
    anaPriority: 'Equal-XP Ward Path Preparation',
    somaticMeasure: 'The Pinch (dry salt) + red wool twine',
    ingredientsLabel: 'Requires Wild Rowan Wood Sprig from Glen Sloy',
    requiresFlag: 'rowan',
    effectLabel: 'Crafts +1 Cold Iron & Rowan Charm (stowed politely for Unseelie)',
    description:
      'Admin’s signature field charm neutralizing Shellycoat lures, Each-uisge adhesive glamours, and Redcap ambushes without unnecessary bloodshed.',
    outputItem: {
      id: 'cold_iron_spike',
      name: 'Cold Iron & Rowan Charm',
      quantity: 1,
      description: 'Stowed politely in Admin’s bandolier; repels hostile Unseelie spirits cleanly.',
    },
  },
];

export const SOMATIC_CALIBRATION_GLOSSARY = [
  { name: 'The Pinch', detail: 'Tactile micro-dose (~1/8 tsp) for volatile Highland catalysts.' },
  { name: 'The Scosch', detail: 'Trace element ping (~1/32 tsp) bypassing the sensory firewall.' },
  { name: 'The Dash', detail: 'Fluid dynamics override governed by liquid viscosity.' },
  { name: 'The Palm-Full', detail: 'Hardware scaling adjusting portion volume to the specific traveler.' },
  { name: 'The Ancestral Halt', detail: 'Somatic olfactory saturation flag triggering a clean hard stop.' },
];
