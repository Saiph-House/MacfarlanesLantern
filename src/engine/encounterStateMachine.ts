import { InventoryItem, PartyMemberId } from '../types/game';

export type TriPathCreatureId = 'bean_nighe' | 'each_uisge' | 'shellycoat';

export type TriPathTrack = 'parley' | 'ward' | 'battle';

export interface TriPathCreatureDef {
  id: TriPathCreatureId;
  name: string;
  gaelicTitle: string;
  court: 'Seelie' | 'Unseelie';
  locationLabel: string;
  loreId: string;
  introNarration: string;
  parleyHint: string;
  wardHint: string;
  battleHint: string;
  scanReadout: string;
  maxHp: number;
  baseDamage: number;
  equalXpReward: number;
  equalRewardItem: InventoryItem;
  postures: string[];
  victorySummary: Record<TriPathTrack, string>;
}

export interface TriPathEncounterState {
  type: 'tri_path';
  creatureId: TriPathCreatureId;
  turn: number;
  activeMemberIndex: number;
  enemyHp: number;
  enemyMaxHp: number;
  parleyTrust: number;
  wardSeal: number;
  scanned: boolean;
  wardShieldTurns: number;
  holdingLine: boolean;
  lastTurnSummary: string;
  enemyTelegraph: string;
  resolved: boolean;
  victoryPath?: TriPathTrack;
}

export const TRI_PATH_CREATURES: Record<TriPathCreatureId, TriPathCreatureDef> = {
  bean_nighe: {
    id: 'bean_nighe',
    name: 'Bean-nighe (Washer at the Ford)',
    gaelicTitle: 'A’ Bhean-nighe · Inveruglas Ford',
    court: 'Seelie',
    locationLabel: 'Inveruglas Water Ford',
    loreId: 'bean_nighe',
    introNarration:
      'Beside the rushing Inveruglas ford kneels a solitary spirit washing pale linen in clear mountain water. Approached calmly from upstream, she waits without haste to test your courtesy, boundary craft, or resolve.',
    parleyHint:
      'Approach calmly from upstream with respectful Gaelic ford etiquette and Sage’s hospitality offering.',
    wardHint:
      'Place Admin’s clean rowan-and-salt threshold line on the near bank without disturbing her water.',
    battleHint:
      'Use Glitch-Scan, steady iron stance, and D20 probability waves to dispel the misty shroud illusion.',
    scanReadout:
      'Prime’s Glitch-Scan: Seelie omen bound by upstream etiquette. Calm Parley, respectful Rowan Ward, or Shroud Dispel all grant strictly equal progression.',
    maxHp: 90,
    baseDamage: 12,
    equalXpReward: 75,
    equalRewardItem: {
      id: 'ford_omen_charm',
      name: 'Ford Omen Linen Charm',
      quantity: 1,
      description:
        'Woven Highland linen gifted at Inveruglas Ford. Reveals truthful veil bearings without peril.',
    },
    postures: [
      'Rinses pale linen calmly in the upstream current, watching your footing.',
      'Hums a low Gaelic pibroch cadence while mist curls above the stones.',
      'Pauses with steady eyes, measuring your courtesy before answering.',
    ],
    victorySummary: {
      parley:
        'Honored by your upstream Gaelic etiquette and quiet courtesy, the Bean-nighe bows once, answers your question truthfully about Island I Vow, and leaves the Ford Omen Linen Charm on a dry boulder.',
      ward:
        'Respecting Admin’s clean rowan-and-salt threshold along the near bank, the Bean-nighe acknowledges the boundary law and sets the Ford Omen Linen Charm beside your lantern.',
      battle:
        'Your unified dispel clears the ford’s heavy omen mist cleanly without harm; the Bean-nighe nods at your steadiness and leaves the Ford Omen Linen Charm resting on dry stone.',
    },
  },
  each_uisge: {
    id: 'each_uisge',
    name: 'Each-uisge (Highland Water Horse)',
    gaelicTitle: 'An t-Each-uisge · Loch Lomond Shallows',
    court: 'Unseelie',
    locationLabel: 'Inveruglas Isle Dark Shallows',
    loreId: 'each_uisge',
    introNarration:
      'A sleek black Highland steed steps from the choppy waters of Loch Lomond, dark water-weeds and wet lake sand tangled visibly in its mane. Its adhesive hide glints in the lantern light—zero reflex rush, choose your path deliberately.',
    parleyHint:
      'Have Sage recite the Spoken Old Law of Loch Lomond and speak Clan MacFarlane’s ancient shore covenant.',
    wardHint:
      'Run Prime’s Glitch-Scan to expose the loch-weed glamour, then have Admin drive Cold Iron & Rowan boundary stakes.',
    battleHint:
      'Execute turn-based tactical strikes with Cold Iron, Static Flick, and Staff of D20s to drive it back to deep water.',
    scanReadout:
      'Prime’s Glitch-Scan: Water-weeds and lake sand confirm an Each-uisge! Vulnerable to Cold Iron stakes, Spoken Loch Law, and tactical Cold Iron strikes.',
    maxHp: 110,
    baseDamage: 16,
    equalXpReward: 85,
    equalRewardItem: {
      id: 'loch_sand_talisman',
      name: 'Loch-Sand & Cold Iron Talisman',
      quantity: 1,
      description:
        'Secured along Inveruglas Isle’s shallows. Breaks adhesive Unseelie glamours along Loch Lomond.',
    },
    postures: [
      'Paws the stony shallows, shaking glistening loch-weeds from its dark mane.',
      'Circles the skiff landing slowly, testing the edge of your lantern ring.',
      'Rears against the dark water with a resonant splash, waiting on your turn.',
    ],
    victorySummary: {
      parley:
        'Bound by Sage’s Spoken Old Law of Loch Lomond and the Clan MacFarlane shore covenant, the Each-uisge lowers its mane and glides peacefully beneath the dark water, leaving the Loch-Sand Talisman on the shingle.',
      ward:
        'Caught between Prime’s Glamour Break and Admin’s Cold Iron & Rowan stakes, the Each-uisge recoils from the warded shore and retreats to the deeps, leaving behind the Loch-Sand Talisman.',
      battle:
        'Driven back by disciplined turn-based Cold Iron strikes and D20 casts, the Each-uisge plunges back into Loch Lomond—yielding the Loch-Sand Talisman upon the wet stones.',
    },
  },
  shellycoat: {
    id: 'shellycoat',
    name: 'Shellycoat (Bog Trickster)',
    gaelicTitle: 'Còta-shlige · Cloudberry Peat Mire',
    court: 'Unseelie',
    locationLabel: 'Cloudberry Moor Reeds',
    loreId: 'shellycoat',
    introNarration:
      'Clattering river shells rattle from the misty heather reeds as a hunched bog trickster mimics a traveler’s cry to lure you off the solid stones. Take your time—Parley, Ward, and Battle all yield strictly equal XP and fuel.',
    parleyHint:
      'Have Sage call out honest coastal truth and swap a sharp Highland riddle until the Shellycoat laughs.',
    wardHint:
      'Use Prime’s Glitch-Scan to shatter the vocal mimicry and Admin’s Rowan/Salt line to mark dry footing.',
    battleHint:
      'Shatter the rattling shell coat cleanly with turn-based Static Flick, Cold Iron, and D20 casts.',
    scanReadout:
      'Prime’s Glitch-Scan: Acoustic lure trickster draped in river shells. Dissolves fast under spoken truth, Glitch-Scan + Rowan Ward, or steady tactical strikes.',
    maxHp: 85,
    baseDamage: 13,
    equalXpReward: 65,
    equalRewardItem: {
      id: 'peat_oil_flask',
      name: 'Bog-Peat Oil Flask',
      quantity: 1,
      description:
        'Clarified Highland bog-tallow & peat oil recovered from dry reeds. Refills MacFarlane’s Lantern (+45% oil).',
    },
    postures: [
      'Rattles its freshwater shell cloak from the reeds, tossing a mock echo across the peat.',
      'Hops sideways along a tussock, chuckling behind a curtain of damp mist.',
      'Taps two mussel shells together in rhythm, waiting for your party’s move.',
    ],
    victorySummary: {
      parley:
        'Delighted by Sage’s dry Highland wit and coastal truth, the Shellycoat cackles, points out a forgotten shepherd’s Bog-Peat Oil Flask, and splashes merrily back into the burn.',
      ward:
        'With its vocal mimicry pierced by Prime and dry footing sealed by Admin’s Rowan & Salt boundary, the Shellycoat concedes the moor and leaves a Bog-Peat Oil Flask behind.',
      battle:
        'Its shell-glamour cracked cleanly in turn-based skirmish, the Shellycoat tumbles laughing back into the misty burn—dropping a sealed Bog-Peat Oil Flask on dry heather.',
    },
  },
};

export function createTriPathEncounter(creatureId: TriPathCreatureId): TriPathEncounterState {
  const def = TRI_PATH_CREATURES[creatureId];
  return {
    type: 'tri_path',
    creatureId,
    turn: 1,
    activeMemberIndex: 0,
    enemyHp: def.maxHp,
    enemyMaxHp: def.maxHp,
    parleyTrust: 0,
    wardSeal: 0,
    scanned: false,
    wardShieldTurns: 0,
    holdingLine: false,
    lastTurnSummary: def.introNarration,
    enemyTelegraph: def.postures[0],
    resolved: false,
  };
}

export type TriPathActionId =
  | 'parley_action'
  | 'ward_action'
  | 'battle_action'
  | 'support_heal';

export interface TriPathStepResult {
  nextState: TriPathEncounterState;
  speaker: string;
  logText: string;
  logKind: 'dialogue' | 'combat' | 'lore';
  sfx:
    | 'old_law'
    | 'rowan_ward'
    | 'glitch_scan'
    | 'static_flick'
    | 'cold_iron'
    | 'd20_cast'
    | 'hearth_mend'
    | 'victory'
    | 'redcap_hit';
  resolveCost: number;
  partyHealAll?: number;
  damageTargetId?: PartyMemberId;
  damageAmount?: number;
  resolvedVictory?: {
    path: TriPathTrack;
    xp: number;
    loreId: string;
    rewardItem: InventoryItem;
    summary: string;
  };
}

export function stepTriPathEncounter(
  state: TriPathEncounterState,
  memberId: PartyMemberId,
  action: TriPathActionId,
  bonuses: {
    hasRowanSprig: boolean;
    hasOatcake: boolean;
    waystationTier: number;
  }
): TriPathStepResult {
  const def = TRI_PATH_CREATURES[state.creatureId];
  let nextHp = state.enemyHp;
  let nextParley = state.parleyTrust;
  let nextWard = state.wardSeal;
  let nextScanned = state.scanned;
  let nextShieldTurns = state.wardShieldTurns;
  let nextHolding = state.holdingLine;
  let resolveCost = 0;
  let partyHealAll = 0;
  let speaker = memberId === 'prime' ? 'Prime' : memberId === 'admin' ? 'Admin' : 'Sage';
  let logText = '';
  let logKind: 'dialogue' | 'combat' | 'lore' = 'dialogue';
  let sfx: TriPathStepResult['sfx'] = 'old_law';

  if (action === 'parley_action') {
    if (memberId === 'prime') {
      const gain = nextScanned ? 34 : 26;
      nextParley = Math.min(100, nextParley + gain);
      nextScanned = true;
      sfx = 'glitch_scan';
      logText = `Prime lowers his board politely and reads the spirit’s rhythm cleanly (+${gain} Parley Trust · Weaknesses logged).`;
    } else if (memberId === 'admin') {
      const gain = 28;
      nextParley = Math.min(100, nextParley + gain);
      nextHolding = true;
      sfx = 'old_law';
      logText = `Admin buttons his cold-iron pouch shut in visible courtesy and holds a calm perimeter (+${gain} Parley Trust).`;
    } else {
      const gain = bonuses.hasOatcake ? 46 : 38;
      nextParley = Math.min(100, nextParley + gain);
      sfx = 'old_law';
      logKind = 'lore';
      logText = `Sage speaks the ancient Gaelic hospitality oath${
        bonuses.hasOatcake ? ' alongside warm bannock etiquette' : ''
      }! (+${gain} Parley Trust)`;
    }
  } else if (action === 'ward_action') {
    if (memberId === 'prime') {
      const gain = 34;
      nextWard = Math.min(100, nextWard + gain);
      nextScanned = true;
      sfx = 'glitch_scan';
      logText = `Prime flashes Glitch-Scan across the mist, puncturing deceptive glamour cleanly! (+${gain} Ward Seal)`;
    } else if (memberId === 'admin') {
      const gain = bonuses.hasRowanSprig ? 44 : 34;
      nextWard = Math.min(100, nextWard + gain);
      nextShieldTurns = 3;
      sfx = 'rowan_ward';
      logKind = 'lore';
      logText = `Admin lays a ${
        bonuses.hasRowanSprig ? 'red-threaded Rowan & Salt' : 'Cold Iron & Salt'
      } boundary ring! Incoming strain halved for 3 turns (+${gain} Ward Seal).`;
    } else {
      const gain = nextShieldTurns > 0 ? 40 : 30;
      nextWard = Math.min(100, nextWard + gain);
      sfx = 'old_law';
      logText = `Sage anchors the boundary with Spoken Highland Law (+${gain} Ward Seal).`;
    }
  } else if (action === 'battle_action') {
    logKind = 'combat';
    if (memberId === 'prime') {
      const dmg = nextScanned ? 30 : 24;
      nextHp = Math.max(0, nextHp - dmg);
      sfx = 'static_flick';
      logText = `Prime snaps an Unky-Board Static Flick for ${dmg} tactical damage!`;
    } else if (memberId === 'admin') {
      resolveCost = 4;
      const dmg = nextScanned ? 36 : 28;
      nextHp = Math.max(0, nextHp - dmg);
      nextHolding = true;
      sfx = 'cold_iron';
      logText = `Admin drives a Cold Iron counter-strike for ${dmg} damage while shielding the triad!`;
    } else {
      resolveCost = 6;
      const roll = Math.floor(Math.random() * 20) + 1;
      const dmg = roll >= 16 ? 38 : roll >= 9 ? 28 : 20;
      nextHp = Math.max(0, nextHp - dmg);
      sfx = 'd20_cast';
      logText = `Sage spins the Staff of D20s — Natural ${roll}! Probability wave deals ${dmg} damage.`;
    }
  } else {
    // support_heal
    resolveCost = 6;
    partyHealAll = 26 + bonuses.waystationTier * 4;
    sfx = 'hearth_mend';
    logText = `${speaker} shares a warm ANA Highland tonic—restoring +${partyHealAll} HP across Prime, Admin, and Sage!`;
  }

  // Check for Equal-XP Resolution on ANY of the 3 tracks!
  let victoryPath: TriPathTrack | undefined;
  if (nextParley >= 100) victoryPath = 'parley';
  else if (nextWard >= 100) victoryPath = 'ward';
  else if (nextHp <= 0) victoryPath = 'battle';

  if (victoryPath) {
    const summary = def.victorySummary[victoryPath];
    const resolvedState: TriPathEncounterState = {
      ...state,
      enemyHp: nextHp,
      parleyTrust: nextParley,
      wardSeal: nextWard,
      scanned: nextScanned,
      wardShieldTurns: nextShieldTurns,
      holdingLine: nextHolding,
      lastTurnSummary: summary,
      enemyTelegraph: 'Encounter resolved cleanly.',
      resolved: true,
      victoryPath,
    };
    return {
      nextState: resolvedState,
      speaker: `${def.name} · ${victoryPath.toUpperCase()} Victory`,
      logText: `${summary} (+${def.equalXpReward} Equal XP & ${def.equalRewardItem.name})`,
      logKind: 'lore',
      sfx: 'victory',
      resolveCost,
      partyHealAll: partyHealAll || undefined,
      resolvedVictory: {
        path: victoryPath,
        xp: def.equalXpReward,
        loreId: def.loreId,
        rewardItem: def.equalRewardItem,
        summary,
      },
    };
  }

  // Advance turn order (Prime -> Admin -> Sage -> Spirit response)
  const nextMemberIndex = state.activeMemberIndex + 1;
  if (nextMemberIndex < 3) {
    return {
      nextState: {
        ...state,
        activeMemberIndex: nextMemberIndex,
        enemyHp: nextHp,
        parleyTrust: nextParley,
        wardSeal: nextWard,
        scanned: nextScanned,
        wardShieldTurns: nextShieldTurns,
        holdingLine: nextHolding,
        lastTurnSummary: logText,
      },
      speaker,
      logText,
      logKind,
      sfx,
      resolveCost,
      partyHealAll: partyHealAll || undefined,
    };
  }

  // End of full triad round: creature reacts gently (reduced by Ward/Parley progress)
  const calmReduction = nextParley >= 50 || nextWard >= 50 ? 0.65 : 1;
  const wardMult = nextShieldTurns > 0 ? 0.5 : 1;
  const rawDmg = Math.max(4, Math.round(def.baseDamage * calmReduction * wardMult));
  const finalDmg = nextHolding ? Math.max(3, rawDmg - 4) : rawDmg;
  const targetId: PartyMemberId = nextHolding
    ? 'admin'
    : (['prime', 'admin', 'sage'][state.turn % 3] as PartyMemberId);

  const nextTurn = state.turn + 1;
  const nextTelegraph = def.postures[nextTurn % def.postures.length];
  const turnSummary = `${logText} ${def.name} tests ${targetId.toUpperCase()}’s footing (-${finalDmg} HP${
    nextShieldTurns > 0 ? ', softened by Rowan Ward' : ''
  }).`;

  return {
    nextState: {
      ...state,
      turn: nextTurn,
      activeMemberIndex: 0,
      enemyHp: nextHp,
      parleyTrust: nextParley,
      wardSeal: nextWard,
      scanned: nextScanned,
      wardShieldTurns: Math.max(0, nextShieldTurns - 1),
      holdingLine: false,
      lastTurnSummary: turnSummary,
      enemyTelegraph: nextTelegraph,
    },
    speaker,
    logText: turnSummary,
    logKind,
    sfx,
    resolveCost,
    partyHealAll: partyHealAll || undefined,
    damageTargetId: targetId,
    damageAmount: finalDmg,
  };
}
