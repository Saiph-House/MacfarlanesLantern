import { FocalObserverId, TonalGelId } from './clockworkRulesEngine';
import { GridPos, ThemeId, TimeOfDay } from '../types/game';

export type WakeTrackId = 'ALP' | 'HCE' | 'SHEM' | 'SHAUN';

export interface WakeMuxTrackFrame {
  trackId: WakeTrackId;
  code: string;
  archetype: string;
  role: string;
  lastAction: string;
  status: 'Active' | 'Shedding' | 'Guarding' | 'Compiled' | 'Flushed';
}

export interface WakeMuxDlqEntry {
  id: string;
  timestamp: string;
  thunderword: string;
  reason: string;
  recoveryTarget: string;
}

export interface WakeMuxState {
  cycleNumber: number;
  vicoEpoch: 'Epoch I: Dawn Riverrun' | 'Epoch II: Highland Commons' | 'Epoch III: Veiled Dusk' | 'Epoch IV: Lunar Recorso';
  loadSheddingActive: boolean;
  alpRiverPulseActive: boolean;
  custodyLocked: boolean; // Human custody G = 1
  lastDispatchSeq: number;
  tracks: Record<WakeTrackId, WakeMuxTrackFrame>;
  dlq: WakeMuxDlqEntry[];
}

export const INITIAL_WAKE_MUX_STATE: WakeMuxState = {
  cycleNumber: 1,
  vicoEpoch: 'Epoch II: Highland Commons',
  loadSheddingActive: false,
  alpRiverPulseActive: true,
  custodyLocked: true,
  lastDispatchSeq: 1,
  tracks: {
    ALP: {
      trackId: 'ALP',
      code: 'Track 00',
      archetype: 'ALP · Anna Livia Plurabelle',
      role: 'Memory Bus & 40Hz Carrier Wave',
      lastAction: 'Mounted Glen Sloy folklore index & local offline memory sediment.',
      status: 'Active',
    },
    HCE: {
      trackId: 'HCE',
      code: 'Track 01',
      archetype: 'HCE · Infrastructure Core',
      role: 'Sensory Load & Thermal Margin Governor',
      lastAction: 'Balanced 16-bit canvas & Web Audio synthesis within steady budget.',
      status: 'Active',
    },
    SHEM: {
      trackId: 'SHEM',
      code: 'Track 02',
      archetype: 'Shem the Penman',
      role: 'Folk-Law, Clockwork & WCAG 2.2 AA Linter',
      lastAction: 'Verified 4.5:1 contrast, dry-paw Spatial Nullification & zero corporate beige.',
      status: 'Guarding',
    },
    SHAUN: {
      trackId: 'SHAUN',
      code: 'Track 03',
      archetype: 'Shaun the Post',
      role: 'Accessible UI, Captions & Audio Compiler',
      lastAction: 'Compiled plain-English aria-live narration & natural-audio segue bridge.',
      status: 'Compiled',
    },
  },
  dlq: [],
};

// Original 100-letter Highland-Clockwork Thunderword (zero copied IP; pure onomatopoeic portmanteau)
export const HIGHLAND_THUNDERWORD_100 =
  'Sloypeatlochbrunaidhrowanironlanternclarsachbongothrashglamourwardoathhearthcairnglenveiloakcablespark';

export function resolveVicoEpoch(timeOfDay: TimeOfDay): WakeMuxState['vicoEpoch'] {
  switch (timeOfDay) {
    case 'dawn':
      return 'Epoch I: Dawn Riverrun';
    case 'day':
      return 'Epoch II: Highland Commons';
    case 'dusk':
      return 'Epoch III: Veiled Dusk';
    case 'night':
    case 'full_moon':
      return 'Epoch IV: Lunar Recorso';
  }
}

export interface DispatchActionInput {
  actionSummary: string;
  speaker: string;
  playerPos: GridPos;
  timeOfDay: TimeOfDay;
  focalObserver: FocalObserverId;
  theme: ThemeId;
  tonalGel: TonalGelId;
  unlockedLoreCount: number;
  reducedMotion: boolean;
  shemNote?: string;
}

/**
 * Deterministic Quad-Lane Wake-Mux Dispatcher (TS-WAKEMUX-2026-V1)
 * Runs all four parallel tracks (ALP, HCE, Shem, Shaun) synchronously in zero-latency local memory.
 */
export function dispatchWakeMuxAction(
  prev: WakeMuxState,
  input: DispatchActionInput
): WakeMuxState {
  const seq = prev.lastDispatchSeq + 1;
  const epoch = resolveVicoEpoch(input.timeOfDay);

  const alpMsg = `Fetched ${input.unlockedLoreCount} Lore records & Cycle ${prev.cycleNumber} sediment for (${input.playerPos.x}, ${input.playerPos.y}).`;
  const hceMsg = prev.loadSheddingActive
    ? 'Deterministic Load Shedding active: ambient motion throttled; accessibility & audio locked.'
    : input.reducedMotion
    ? 'Reduced Motion locked: zero frame-stutter, steady low-power Highland render.'
    : `Steady render budget · Gel: ${input.tonalGel.replace('_', ' ')} · Observer: ${input.focalObserver}.`;
  const shemMsg =
    input.shemNote ||
    `Linter passed (${input.theme} · WCAG AA · Rita dry-paw invariant & folk-law check clean).`;
  const shaunMsg = `Compiled [${input.speaker}] output to aria-live transcript & natural audio cue: ${input.actionSummary.slice(0, 72)}${input.actionSummary.length > 72 ? '…' : ''}`;

  return {
    ...prev,
    vicoEpoch: epoch,
    lastDispatchSeq: seq,
    tracks: {
      ALP: {
        ...prev.tracks.ALP,
        lastAction: alpMsg,
        status: 'Active',
      },
      HCE: {
        ...prev.tracks.HCE,
        lastAction: hceMsg,
        status: prev.loadSheddingActive ? 'Shedding' : 'Active',
      },
      SHEM: {
        ...prev.tracks.SHEM,
        lastAction: shemMsg,
        status: 'Guarding',
      },
      SHAUN: {
        ...prev.tracks.SHAUN,
        lastAction: shaunMsg,
        status: 'Compiled',
      },
    },
  };
}

/**
 * Thunderword Circuit Breaker & Osgood-Rupert Failsafe
 * Flushes volatile encounter/glamour entropy into the local Dead-Letter Queue (DLQ)
 * and restores clean custody (G = 1) at the Bare-Metal Waystation Hearth.
 */
export function triggerThunderwordReset(
  prev: WakeMuxState,
  reason: string
): WakeMuxState {
  const now = new Date();
  const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  const dlqEntry: WakeMuxDlqEntry = {
    id: `dlq-${Date.now()}`,
    timestamp,
    thunderword: HIGHLAND_THUNDERWORD_100,
    reason,
    recoveryTarget: 'Waystation Hearth · Bare-Metal Commons (G=1)',
  };

  return {
    ...prev,
    lastDispatchSeq: prev.lastDispatchSeq + 1,
    dlq: [dlqEntry, ...prev.dlq].slice(0, 8),
    tracks: {
      ALP: {
        ...prev.tracks.ALP,
        lastAction: 'Preserved Lore Ledger & XP sediment across river reset.',
        status: 'Active',
      },
      HCE: {
        ...prev.tracks.HCE,
        lastAction: 'Osgood-Rupert solenoid air-gap cleared volatile state in 12.4 ms.',
        status: 'Active',
      },
      SHEM: {
        ...prev.tracks.SHEM,
        lastAction: `Thunderword Trap tripped: flushed "${reason}" to Dead-Letter Queue.`,
        status: 'Flushed',
      },
      SHAUN: {
        ...prev.tracks.SHAUN,
        lastAction: 'Re-anchored Uncle Entity triad cleanly at Waystation Hearth (G=1).',
        status: 'Compiled',
      },
    },
  };
}

/**
 * Viconian Ouroboros Loop (Recorso -> Riverrun)
 * Advances the cyclic data drum from Full Moon back to Dawn without erasing Lore or Waystation craft.
 */
export function advanceOuroborosCycle(prev: WakeMuxState): WakeMuxState {
  const nextCycle = prev.cycleNumber + 1;
  return {
    ...prev,
    cycleNumber: nextCycle,
    vicoEpoch: 'Epoch I: Dawn Riverrun',
    lastDispatchSeq: prev.lastDispatchSeq + 1,
    tracks: {
      ALP: {
        ...prev.tracks.ALP,
        lastAction: `Ouroboros Riverrun Cycle ${nextCycle}: carried all folklore sediment forward into Dawn.`,
        status: 'Active',
      },
      HCE: {
        ...prev.tracks.HCE,
        lastAction: 'Glen Sloy cycle looped cleanly with zero NULL termination.',
        status: 'Active',
      },
      SHEM: {
        ...prev.tracks.SHEM,
        lastAction: 'All Highland wards & Rita dry-paw invariants verified for new cycle.',
        status: 'Guarding',
      },
      SHAUN: {
        ...prev.tracks.SHAUN,
        lastAction: 'Compiled fresh Highland Dawn arrival along Sunken Drove Road.',
        status: 'Compiled',
      },
    },
  };
}
