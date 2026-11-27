import { CommunicationMode, FocalObserverId, TonalGelId } from '../engine/clockworkRulesEngine';
import type { TriPathEncounterState } from '../engine/encounterStateMachine';
import { WeirdlingSpec } from '../engine/wrdlnkdnEngine';

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night' | 'full_moon';

export type ThemeId =
  | 'classic-blue'
  | 'high-contrast-dark'
  | 'high-contrast-light'
  | 'warm-amber';

export type AudioStage =
  | 'title'
  | 'drove_road'
  | 'rowan_tree'
  | 'standing_stone'
  | 'bothy'
  | 'fairy_road'
  | 'brunaidh_parley'
  | 'redcap_battle'
  | 'lookout';

export type ScreenMode = 'title' | 'prologue' | 'explore' | 'encounter';

export type ExploreViewMode = 'shadowgate' | 'isometric';

export type ShadowgateVerb = 'look' | 'take' | 'use' | 'open' | 'speak' | 'ward';

export type AdventureRoomId =
  | 'inveruglas_shore'
  | 'glen_sloy_road'
  | 'waystation_bothy'
  | 'green_dragon_hollow'
  | 'cloudberry_moor'
  | 'inveruglas_isle'
  | 'island_i_vow'
  | 'peel_tower_lookout';

export interface AdventureState {
  currentRoomId: AdventureRoomId;
  visitedRooms: AdventureRoomId[];
  lanternOil: number;
  prologueComplete: boolean;
  hasCranberryBadge: boolean;
  hasCloudberryBadge: boolean;
  foundPeatOilCairn: boolean;
  ferryPinFreedByPrime: boolean;
  ferryWinchRepairedByAdmin: boolean;
  bogBridged: boolean;
  inveruglasTapestryRead: boolean;
  inveruglasPortcullisOpened: boolean;
  hasSilverMoonKey: boolean;
  cranberrySealPlaced: boolean;
  cloudberrySealPlaced: boolean;
  islandVaultUnlocked: boolean;
  hasSovereignAstrolabe: boolean;
  emVisited: boolean;
  convergenceReached: boolean;
  waystationTier: number;
  resolvedTriPathIds: string[];
}

export type PartyMemberId = 'prime' | 'admin' | 'sage';

export interface PartyMember {
  id: PartyMemberId;
  name: string;
  aspect: string;
  role: string;
  portrait: string;
  hp: number;
  maxHp: number;
  resolve: number;
  maxResolve: number;
  level: number;
  xp: number;
  statusLabel: string;
}

export interface GridPos {
  x: number;
  y: number;
}

export type LandmarkId =
  | 'drove_road'
  | 'rowan_tree'
  | 'standing_stone'
  | 'bothy'
  | 'ridge_gate'
  | 'cait_sith'
  | 'peel_tower'
  | 'loch_pier'
  | 'peat_bog';

export interface LandmarkDef {
  id: LandmarkId;
  name: string;
  shortDirection: string;
  pos: GridPos;
  audioStage: AudioStage;
  dayDescription: string;
  moonDescription: string;
}

export interface LoreEntry {
  id: string;
  title: string;
  category: 'Folk Law' | 'Good Neighbours' | 'Unseelie' | 'Highland Craft' | 'MacFarlane Lore';
  summary: string;
  body: string;
  fieldNote: string;
  unlockedByDefault?: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  speaker: string;
  text: string;
  kind: 'narration' | 'dialogue' | 'audio' | 'combat' | 'lore';
  commMode?: CommunicationMode;
}

export interface AudioStemMix {
  celticSoft: number;
  outlawFolk: number;
  chipAnalogGrit: number;
  highlandThrash: number;
  feynmanMalow: number;
}

export interface AudioSettings {
  muted: boolean;
  masterVolume: number;
  musicVolume: number;
  ambienceVolume: number;
  sfxVolume: number;
  narrationVolume: number;
  captionsEnabled: boolean;
  speechNarration: boolean;
  autoStageBlend: boolean;
  stems: AudioStemMix;
}

export type FontScale = 100 | 125 | 150 | 200;

export interface AccessibilitySettings {
  theme: ThemeId;
  fontScale: FontScale;
  reducedMotion: boolean;
  collapseMap: boolean;
  timeSyncMode: 'real_clock' | 'manual';
  manualTime: TimeOfDay;
  tonalGel: TonalGelId;
  primeThrottled: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  description: string;
}

export interface SliceProgress {
  hasRowanSprig: boolean;
  readStandingStone: boolean;
  inspectedBothyTracks: boolean;
  brunaidhOutcome: 'none' | 'befriended' | 'insulted';
  bothyRestored: boolean;
  hasMoonGlassLens: boolean;
  greetedCaitSith: 'none' | 'respected' | 'rushed';
  redcapOutcome: 'none' | 'warded' | 'defeated';
  sliceComplete: boolean;
  unlockedLoreIds: string[];
  focalObserver: FocalObserverId;
  sunflowerSanctuaryActive: boolean;
  cassieCoatPinkPct: number;
}

export interface BrunaidhEncounterState {
  type: 'brunaidh';
  step: 'intro' | 'resolved';
  inspectedByPrime: boolean;
  hearthSteadiedByAdmin: boolean;
  outcome?: 'befriended' | 'insulted';
}

export interface RedcapEncounterState {
  type: 'redcap';
  turn: number;
  activeMemberIndex: number;
  redcapHp: number;
  redcapMaxHp: number;
  redcapResolve: number;
  redcapMaxResolve: number;
  scanned: boolean;
  glamourActive: boolean;
  rowanWardTurns: number;
  holdingLine: boolean;
  redcapTelegraph: string;
  resolved: boolean;
  victoryPath?: 'warded' | 'defeated';
  weirdlingAssistUsed?: boolean;
}

export type ActiveEncounter =
  | BrunaidhEncounterState
  | RedcapEncounterState
  | TriPathEncounterState
  | null;

export interface SavedGameState {
  version: number;
  savedAt: string;
  party: PartyMember[];
  playerPos: GridPos;
  inventory: InventoryItem[];
  progress: SliceProgress;
  accessibility: AccessibilitySettings;
  audio: AudioSettings;
  log: LogEntry[];
  activeWeirdling?: WeirdlingSpec | null;
  weirdlingCollection?: WeirdlingSpec[];
  weirdlingInitSeen?: boolean;
  adventureState?: AdventureState;
  viewMode?: ExploreViewMode;
}
