import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Briefcase,
  Compass,
  Eye,
  Flame,
  Flower2,
  HardDrive,
  Heart,
  MapPin,
  Moon,
  Shield,
  SlidersHorizontal,
  Sparkles,
  SunMoon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LanternAudioEngine } from './audio/lanternAudioEngine';
import { AccessibleLandmarkCompass } from './components/AccessibleLandmarkCompass';
import { AccessibilityModal } from './components/AccessibilityModal';
import { DriveProjectVaultModal } from './components/DriveProjectVaultModal';
import { EncounterPanel } from './components/EncounterPanel';
import {
  isLochTile,
  isPeatBogTile,
  IsometricGlenCanvas,
} from './components/IsometricGlenCanvas';
import { LoreLedgerModal } from './components/LoreLedgerModal';
import { PrologueSequence } from './components/PrologueSequence';
import { ShadowgateViewport } from './components/ShadowgateViewport';
import { SoundscapePanel } from './components/SoundscapePanel';
import { TitleScreen } from './components/TitleScreen';
import { WaystationCraftingModal } from './components/WaystationCraftingModal';
import { WeirdlingFactoryModal } from './components/WeirdlingFactoryModal';
import {
  AnaCraftingRecipe,
  WaystationTierId,
} from './data/anaCraftingData';
import {
  detectRealWorldTimeOfDay,
  GLEN_LANDMARKS,
  GRID_SIZE,
  INITIAL_ACCESSIBILITY,
  INITIAL_AUDIO_SETTINGS,
  INITIAL_INVENTORY,
  INITIAL_PARTY,
  INITIAL_PROGRESS,
  STAGE_METADATA,
  TIME_METADATA,
} from './data/glenSloyData';
import {
  ADVENTURE_ROOMS,
  INITIAL_ADVENTURE_STATE,
  resolveShadowgateAction,
  RoomExit,
} from './data/macfarlaneWorld';
import {
  evaluateDialogueInteraction,
  evaluateLiquidPhysics,
  FocalObserverId,
  getEnvironmentalBleed,
  resolveQuantumObserverRita,
} from './engine/clockworkRulesEngine';
import {
  createTriPathEncounter,
  stepTriPathEncounter,
  TriPathActionId,
} from './engine/encounterStateMachine';
import {
  advanceOuroborosCycle,
  dispatchWakeMuxAction,
  INITIAL_WAKE_MUX_STATE,
  triggerThunderwordReset,
  WakeMuxState,
} from './engine/wakeMuxEngine';
import { CHASSIS_FINISH_META, WeirdlingSpec } from './engine/wrdlnkdnEngine';
import {
  clearOfflineSaveBackup,
  readOfflineSaveBackup,
  registerAndroidBackButtonHandler,
  writeOfflineSaveBackup,
} from './platform/capacitorBridge';
import {
  AccessibilitySettings,
  ActiveEncounter,
  AdventureRoomId,
  AdventureState,
  AudioSettings,
  AudioStage,
  AudioStemMix,
  ExploreViewMode,
  GridPos,
  InventoryItem,
  LandmarkDef,
  LogEntry,
  PartyMember,
  PartyMemberId,
  SavedGameState,
  ScreenMode,
  ShadowgateVerb,
  SliceProgress,
  TimeOfDay,
} from './types/game';

const SAVE_STORAGE_KEY = 'macfarlanes_lantern_save_v1';

function manhattan(a: GridPos, b: GridPos): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function makeLog(speaker: string, text: string, kind: LogEntry['kind']): LogEntry {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: `${hh}:${mm}`,
    speaker,
    text,
    kind,
  };
}

function loadSavedState(): SavedGameState | null {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedGameState;
    if (!parsed || !Array.isArray(parsed.party) || !parsed.progress) return null;
    return {
      ...parsed,
      progress: { ...INITIAL_PROGRESS, ...parsed.progress },
      accessibility: { ...INITIAL_ACCESSIBILITY, ...(parsed.accessibility || {}) },
      audio: { ...INITIAL_AUDIO_SETTINGS, ...(parsed.audio || {}) },
    };
  } catch {
    return null;
  }
}

const OBSERVER_OPTIONS: { id: FocalObserverId; label: string }[] = [
  { id: 'prime', label: 'Prime (V1)' },
  { id: 'admin', label: 'Admin (V2)' },
  { id: 'sage', label: 'Sage (V3)' },
  { id: 'em_sight', label: "Em's Sight (V4)" },
];

export default function App() {
  const [savedSnapshot, setSavedSnapshot] = useState<SavedGameState | null>(() => loadSavedState());
  const [screen, setScreen] = useState<ScreenMode>('title');

  const [party, setParty] = useState<PartyMember[]>(INITIAL_PARTY);
  const [playerPos, setPlayerPos] = useState<GridPos>({ x: 5, y: 6 });
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [progress, setProgress] = useState<SliceProgress>(INITIAL_PROGRESS);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return {
      ...INITIAL_ACCESSIBILITY,
      ...(savedSnapshot?.accessibility || {}),
      reducedMotion: savedSnapshot?.accessibility?.reducedMotion ?? Boolean(prefersReduced),
    };
  });
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => ({
    ...INITIAL_AUDIO_SETTINGS,
    ...(savedSnapshot?.audio || {}),
  }));
  const [log, setLog] = useState<LogEntry[]>([
    makeLog(
      'Glen Sloy',
      'Prime, Admin, and Sage arrive along the mossy Sunken Drove Road overlooking Loch Sloy. A Wild Rowan Tree stands west, Peat Bog Shallows southwest, a Mossy Standing Stone south, and a Ruined Stone Bothy east.',
      'narration'
    ),
  ]);

  const [encounter, setEncounter] = useState<ActiveEncounter>(null);
  const [clockTime, setClockTime] = useState<TimeOfDay>(() => detectRealWorldTimeOfDay());
  const [audioStage, setAudioStage] = useState<AudioStage>('title');
  const [liveCaption, setLiveCaption] = useState<string>(TIME_METADATA.day.ambientCaption);
  const [audioRunning, setAudioRunning] = useState<boolean>(false);

  const [soundscapeOpen, setSoundscapeOpen] = useState(false);
  const [loreOpen, setLoreOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [propClosetOpen, setPropClosetOpen] = useState(false);
  const [craftingOpen, setCraftingOpen] = useState(false);
  const [driveVaultOpen, setDriveVaultOpen] = useState(false);
  const [showPack, setShowPack] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [wakeMux, setWakeMux] = useState<WakeMuxState>(INITIAL_WAKE_MUX_STATE);
  const [activeWeirdling, setActiveWeirdling] = useState<WeirdlingSpec | null>(
    () => savedSnapshot?.activeWeirdling ?? null
  );
  const [weirdlingCollection, setWeirdlingCollection] = useState<WeirdlingSpec[]>(
    () => savedSnapshot?.weirdlingCollection ?? []
  );
  const [weirdlingInitSeen, setWeirdlingInitSeen] = useState<boolean>(
    () => savedSnapshot?.weirdlingInitSeen ?? false
  );
  const [adventure, setAdventure] = useState<AdventureState>(() => ({
    ...INITIAL_ADVENTURE_STATE,
    ...(savedSnapshot?.adventureState || {}),
    resolvedTriPathIds: Array.isArray(savedSnapshot?.adventureState?.resolvedTriPathIds)
      ? savedSnapshot.adventureState.resolvedTriPathIds
      : [],
  }));
  const [viewMode, setViewMode] = useState<ExploreViewMode>(
    () => savedSnapshot?.viewMode ?? 'shadowgate'
  );

  const activeChar: PartyMemberId =
    progress.focalObserver === 'em_sight' ? 'sage' : progress.focalObserver;

  const engineRef = useRef<LanternAudioEngine | null>(null);
  const commandsHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const lastSpeakerRef = useRef<string | null>(null);
  const backgroundRef = useRef<HTMLDivElement | null>(null);

  if (!engineRef.current) {
    engineRef.current = new LanternAudioEngine(audioSettings);
  }
  const engine = engineRef.current;

  const anyModalOpen =
    soundscapeOpen || loreOpen || a11yOpen || propClosetOpen || craftingOpen || driveVaultOpen;

  const effectiveTime: TimeOfDay =
    accessibility.timeSyncMode === 'manual' ? accessibility.manualTime : clockTime;

  const isMoonReveal =
    progress.hasMoonGlassLens &&
    (effectiveTime === 'dusk' || effectiveTime === 'night' || effectiveTime === 'full_moon');

  const ritaVisible = isMoonReveal || progress.focalObserver === 'em_sight';
  const ritaState = resolveQuantumObserverRita(progress.focalObserver);
  const bleedState = getEnvironmentalBleed(progress.focalObserver, accessibility.primeThrottled);

  // Sync device clock every 60 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setClockTime(detectRealWorldTimeOfDay());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  // Apply WCAG theme, reduced motion, and 100%-200% root font-scale magnification on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', accessibility.theme);
    root.classList.toggle('reduced-motion', accessibility.reducedMotion);
    const scale = accessibility.fontScale || 100;
    root.style.fontSize = `${scale}%`;
  }, [accessibility.theme, accessibility.reducedMotion, accessibility.fontScale]);

  // Keep background inert when any modal is open so TalkBack and keyboard focus cannot leak behind dialogs
  useEffect(() => {
    const el = backgroundRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (el) {
      el.inert = anyModalOpen;
    }
  }, [anyModalOpen, screen]);

  // Recover offline IndexedDB save backup if Android WebView localStorage was cleared
  useEffect(() => {
    if (savedSnapshot) return;
    let cancelled = false;
    void readOfflineSaveBackup(SAVE_STORAGE_KEY).then((raw) => {
      if (cancelled || !raw) return;
      try {
        const parsed = JSON.parse(raw) as SavedGameState;
        if (!parsed || !Array.isArray(parsed.party) || !parsed.progress) return;
        const recovered: SavedGameState = {
          ...parsed,
          progress: { ...INITIAL_PROGRESS, ...parsed.progress },
          accessibility: { ...INITIAL_ACCESSIBILITY, ...(parsed.accessibility || {}) },
          audio: { ...INITIAL_AUDIO_SETTINGS, ...(parsed.audio || {}) },
        };
        window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(recovered));
        setSavedSnapshot(recovered);
      } catch {
        // Ignore corrupted backup
      }
    });
    return () => {
      cancelled = true;
    };
  }, [savedSnapshot]);

  // Android hardware Back button / predictive back gesture handler via @capacitor/app
  useEffect(() => {
    return registerAndroidBackButtonHandler(() => {
      if (soundscapeOpen) {
        setSoundscapeOpen(false);
        return true;
      }
      if (loreOpen) {
        setLoreOpen(false);
        return true;
      }
      if (a11yOpen) {
        setA11yOpen(false);
        return true;
      }
      if (propClosetOpen) {
        setPropClosetOpen(false);
        return true;
      }
      if (craftingOpen) {
        setCraftingOpen(false);
        return true;
      }
      if (driveVaultOpen) {
        setDriveVaultOpen(false);
        return true;
      }
      if (showPack) {
        setShowPack(false);
        return true;
      }
      if (screen === 'prologue') {
        setScreen('title');
        return true;
      }
      if (screen === 'explore') {
        setScreen('title');
        return true;
      }
      return false;
    });
  }, [
    soundscapeOpen,
    loreOpen,
    a11yOpen,
    propClosetOpen,
    craftingOpen,
    driveVaultOpen,
    showPack,
    screen,
  ]);

  // Wire audio caption listener
  useEffect(() => {
    engine.onCaption((cap) => {
      setLiveCaption(cap);
    });
  }, [engine]);

  // Push audio setting updates to engine
  useEffect(() => {
    engine.updateSettings(audioSettings);
  }, [engine, audioSettings]);

  // Sync focal observer (Sage 25Hz resonance, Prime throttled state) & ALP 40Hz river pulse to engine
  useEffect(() => {
    engine.setFocalObserver(progress.focalObserver, accessibility.primeThrottled);
    engine.setAlpRiverPulse(wakeMux.alpRiverPulseActive);
  }, [engine, progress.focalObserver, accessibility.primeThrottled, wakeMux.alpRiverPulseActive]);

  // Sync engine stage & time of day
  useEffect(() => {
    engine.setContext(audioStage, effectiveTime, true);
  }, [engine, audioStage, effectiveTime]);

  const speakLine = useCallback(
    (text: string) => {
      if (!audioSettings.speechNarration || audioSettings.muted) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.volume = Math.max(0, Math.min(1, audioSettings.narrationVolume / 100));
        utter.rate = 0.98;
        window.speechSynthesis.speak(utter);
      } catch {
        // Speech synthesis unavailable
      }
    },
    [audioSettings.speechNarration, audioSettings.muted, audioSettings.narrationVolume]
  );

  const appendLog = useCallback(
    (speaker: string, text: string, kind: LogEntry['kind'] = 'narration') => {
      // Check Cross-Entity Collision (Prime vs Admin) from 06_interaction_rules.xml
      const interaction = evaluateDialogueInteraction(
        speaker,
        lastSpeakerRef.current,
        accessibility.primeThrottled
      );
      if (interaction.isCollision) {
        engine.playSfx('collision_spark');
      }
      lastSpeakerRef.current = speaker;

      setLog((prev) => [makeLog(speaker, text, kind), ...prev].slice(0, 40));

      // Dispatch synchronously across the Wake-Mux Quad-Lane Engine (ALP, HCE, Shem, Shaun)
      setWakeMux((prevMux) =>
        dispatchWakeMuxAction(prevMux, {
          actionSummary: text,
          speaker,
          playerPos,
          timeOfDay: effectiveTime,
          focalObserver: progress.focalObserver,
          theme: accessibility.theme,
          tonalGel: accessibility.tonalGel,
          unlockedLoreCount: progress.unlockedLoreIds.length,
          reducedMotion: accessibility.reducedMotion || prevMux.loadSheddingActive,
          shemNote: interaction.isCollision
            ? 'Caught Prime vs. Admin cross-entity friction; autocorrect & spark guard passed.'
            : undefined,
        })
      );

      // Progressive Coat Protocol (Cassie V7 archives each significant turn gently)
      if (kind === 'lore' || kind === 'combat') {
        setProgress((p) => ({
          ...p,
          cassieCoatPinkPct: Math.min(96, p.cassieCoatPinkPct + 4),
        }));
      }
      if (kind !== 'audio') {
        speakLine(`${speaker}: ${text}`);
      }
    },
    [
      speakLine,
      engine,
      accessibility.primeThrottled,
      accessibility.theme,
      accessibility.tonalGel,
      accessibility.reducedMotion,
      playerPos,
      effectiveTime,
      progress.focalObserver,
      progress.unlockedLoreIds.length,
    ]
  );

  const persistSave = useCallback(
    (
      nextParty = party,
      nextPos = playerPos,
      nextInv = inventory,
      nextProg = progress,
      nextA11y = accessibility,
      nextAudio = audioSettings,
      nextLog = log,
      nextWeirdling = activeWeirdling,
      nextCollection = weirdlingCollection,
      nextInitSeen = weirdlingInitSeen,
      nextAdventure = adventure,
      nextViewMode = viewMode
    ) => {
      const payload: SavedGameState = {
        version: 4,
        savedAt: new Date().toISOString(),
        party: nextParty,
        playerPos: nextPos,
        inventory: nextInv,
        progress: nextProg,
        accessibility: nextA11y,
        audio: nextAudio,
        log: nextLog.slice(0, 25),
        activeWeirdling: nextWeirdling,
        weirdlingCollection: nextCollection,
        weirdlingInitSeen: nextInitSeen,
        adventureState: nextAdventure,
        viewMode: nextViewMode,
      };
      try {
        const serialized = JSON.stringify(payload);
        window.localStorage.setItem(SAVE_STORAGE_KEY, serialized);
        void writeOfflineSaveBackup(SAVE_STORAGE_KEY, serialized);
        setSavedSnapshot(payload);
      } catch {
        // Ignore quota error
      }
    },
    [
      party,
      playerPos,
      inventory,
      progress,
      accessibility,
      audioSettings,
      log,
      activeWeirdling,
      weirdlingCollection,
      weirdlingInitSeen,
      adventure,
      viewMode,
    ]
  );

  useEffect(() => {
    if (screen !== 'title' && screen !== 'prologue') {
      persistSave();
    }
  }, [progress, party, playerPos, activeWeirdling, weirdlingCollection, adventure, viewMode, screen, persistSave]);

  const ensureAudioStarted = useCallback(async () => {
    await engine.start();
    setAudioRunning(true);
  }, [engine]);

  const grantPartyXp = useCallback((amount: number) => {
    setParty((prev) =>
      prev.map((m) => {
        const nextXp = m.xp + amount;
        const leveledUp = nextXp >= 100 && m.level === 1;
        return {
          ...m,
          xp: nextXp,
          level: leveledUp ? 2 : m.level,
          maxHp: leveledUp ? m.maxHp + 12 : m.maxHp,
          hp: leveledUp ? Math.min(m.maxHp + 12, m.hp + 12) : m.hp,
          maxResolve: leveledUp ? m.maxResolve + 8 : m.maxResolve,
          resolve: leveledUp ? Math.min(m.maxResolve + 8, m.resolve + 8) : m.resolve,
        };
      })
    );
  }, []);

  const unlockLore = useCallback((loreId: string) => {
    setProgress((prev) =>
      prev.unlockedLoreIds.includes(loreId)
        ? prev
        : { ...prev, unlockedLoreIds: [...prev.unlockedLoreIds, loreId] }
    );
  }, []);

  const addInventoryItem = useCallback((item: InventoryItem) => {
    setInventory((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  }, []);

  // Switch active Focal Observer (Entity Shifter Protocol + Quantum Observer Effect)
  const handleShiftFocalObserver = async (nextObs: FocalObserverId) => {
    await ensureAudioStarted();
    const prevObs = progress.focalObserver;
    if (prevObs === nextObs) return;

    engine.playSfx('entity_shift');
    setProgress((p) => ({
      ...p,
      focalObserver: nextObs,
      cassieCoatPinkPct: Math.min(96, p.cassieCoatPinkPct + 3),
    }));

    const ritaNext = resolveQuantumObserverRita(nextObs);
    if (prevObs === 'prime' && nextObs === 'admin') {
      appendLog(
        'Admin',
        `Entity Shift [Prime → Admin]: Electric-blue sparks part across a crisp CRT-green boundary as Admin takes point. ${ritaNext.caption}`,
        'dialogue'
      );
    } else if (prevObs === 'admin' && nextObs === 'sage') {
      appendLog(
        'Sage',
        `Entity Shift [Admin → Sage]: Golden threads weave into deep purple Highland robes with a calm 25Hz resonance. ${ritaNext.caption}`,
        'dialogue'
      );
    } else if (nextObs === 'em_sight') {
      appendLog(
        'Em (Silver Moonlight Firewall)',
        `Shield-Maiden Sight engaged: the Highland veil un-flattens. ${ritaNext.caption}`,
        'lore'
      );
    } else if (nextObs === 'prime') {
      appendLog(
        'Prime',
        `Prime hops back onto point—${
          accessibility.primeThrottled
            ? 'running calm on the Throttled Ritalin Patch.'
            : 'overclocked blue sparks zipping along the heather!'
        } ${ritaNext.caption}`,
        'dialogue'
      );
    } else if (nextObs === 'admin') {
      appendLog(
        'Admin',
        `Admin steps forward, scanning the drove road through legacy glasses. ${ritaNext.caption}`,
        'dialogue'
      );
    } else {
      appendLog(
        'Sage',
        `Sage assumes root lead, steady 25Hz resonance settling over the glen. ${ritaNext.caption}`,
        'dialogue'
      );
    }
  };

  // Toggle Gladiator Fields (Sunflower Sanctuary) pocket overlay (05_environmental_physics.xml)
  const handleToggleSunflowerSanctuary = async () => {
    await ensureAudioStarted();
    const nextActive = !progress.sunflowerSanctuaryActive;
    setProgress((p) => ({ ...p, sunflowerSanctuaryActive: nextActive }));
    if (nextActive) {
      engine.playSfx('sunflower_bloom');
      setParty((prev) =>
        prev.map((m) => ({
          ...m,
          resolve: m.maxResolve,
          statusLabel: 'Grounded',
        }))
      );
      appendLog(
        'Sunflower Sanctuary',
        'A quiet Ravenloft-style pocket of The Gladiator Fields blooms gently across the heather—golden sunflowers and warm Woodstock amber restoring full party Resolve.',
        'lore'
      );
    } else {
      engine.playSfx('ui_click');
      appendLog(
        'Glen Sloy',
        'The golden sunflower petals fold back through the veil, leaving the cool Highland heather.',
        'narration'
      );
    }
  };

  // Determine nearest landmark
  const nearbyLandmark: LandmarkDef | null = useMemo(() => {
    let best: LandmarkDef | null = null;
    let bestDist = 99;
    for (const lm of GLEN_LANDMARKS) {
      if (lm.id === 'cait_sith' && !ritaVisible) continue;
      const d = manhattan(playerPos, lm.pos);
      if (d <= 1 && d < bestDist) {
        best = lm;
        bestDist = d;
      }
    }
    return best;
  }, [playerPos, ritaVisible]);

  // Sync natural audio stage organically
  useEffect(() => {
    if (screen === 'title' || screen === 'prologue') {
      setAudioStage('title');
      return;
    }
    if (screen === 'encounter' && encounter) {
      if (encounter.type === 'brunaidh') {
        setAudioStage('brunaidh_parley');
      } else if (encounter.type === 'tri_path') {
        setAudioStage(
          encounter.creatureId === 'bean_nighe'
            ? 'brunaidh_parley'
            : encounter.creatureId === 'shellycoat'
            ? 'fairy_road'
            : 'redcap_battle'
        );
      } else {
        setAudioStage('redcap_battle');
      }
      return;
    }
    if (viewMode === 'shadowgate') {
      const roomDef = ADVENTURE_ROOMS[adventure.currentRoomId];
      if (adventure.currentRoomId === 'peel_tower_lookout' && progress.redcapOutcome === 'none') {
        setAudioStage('redcap_battle');
      } else {
        setAudioStage(roomDef.audioStage);
      }
      return;
    }
    if (progress.sliceComplete && playerPos.y <= 2) {
      setAudioStage('lookout');
      return;
    }
    if (nearbyLandmark) {
      if (nearbyLandmark.id === 'peel_tower' && progress.redcapOutcome !== 'none') {
        setAudioStage('lookout');
      } else {
        setAudioStage(nearbyLandmark.audioStage);
      }
    } else if (playerPos.y <= 3 && isMoonReveal) {
      setAudioStage('fairy_road');
    } else {
      setAudioStage('drove_road');
    }
  }, [
    screen,
    encounter,
    viewMode,
    adventure.currentRoomId,
    nearbyLandmark,
    playerPos,
    isMoonReveal,
    progress.redcapOutcome,
    progress.sliceComplete,
  ]);

  // --- MOVEMENT (Governed by Clockwork Liquid Physics & Fog Rules) ---

  const tryMoveTo = useCallback(
    (target: GridPos, announceLandmark?: string) => {
      if (screen !== 'explore') return;
      const tx = Math.max(0, Math.min(GRID_SIZE - 1, target.x));
      const ty = Math.max(0, Math.min(GRID_SIZE - 1, target.y));

      const tileKind = isLochTile(tx, ty) ? 'loch' : isPeatBogTile(tx, ty) ? 'peat_bog' : 'dry';
      const liquidResult = evaluateLiquidPhysics(
        progress.focalObserver,
        tileKind,
        effectiveTime === 'full_moon',
        accessibility.primeThrottled
      );

      if (!liquidResult.allowed) {
        engine.playSfx(liquidResult.hoverFailure ? 'hover_fail' : 'ui_click');
        appendLog(liquidResult.logSpeaker, liquidResult.logMessage, 'dialogue');
        return;
      }

      if (ty <= 2 && !isMoonReveal) {
        engine.playSfx('ui_click');
        setPlayerPos({ x: 5, y: 3 });
        appendLog(
          'Prime',
          'Whoa—hold up. That fog up the ridge isn’t normal Highland mist. My Unky-Board compass is spinning in circles. Check the Ruined Stone Bothy east for a lens that parts the veil.',
          'dialogue'
        );
        return;
      }

      setPlayerPos({ x: tx, y: ty });
      if (tileKind === 'peat_bog') {
        engine.playSfx(liquidResult.hoverFailure ? 'hover_fail' : 'step');
        appendLog(liquidResult.logSpeaker, liquidResult.logMessage, 'dialogue');
      } else {
        engine.playSfx('step');
        if (announceLandmark) {
          appendLog('Travel', `The triad walks over to ${announceLandmark}.`, 'narration');
        }
      }
    },
    [
      screen,
      progress.focalObserver,
      effectiveTime,
      accessibility.primeThrottled,
      isMoonReveal,
      appendLog,
      engine,
    ]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (soundscapeOpen || loreOpen || a11yOpen || propClosetOpen || craftingOpen || driveVaultOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setSoundscapeOpen(true);
        return;
      }
      if (screen === 'title') return;
      if (e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setLoreOpen(true);
        return;
      }
      if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        setA11yOpen(true);
        return;
      }
      if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setPropClosetOpen(true);
        return;
      }
      if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setCraftingOpen(true);
        return;
      }

      if (screen !== 'explore') return;
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        tryMoveTo({ x: playerPos.x, y: playerPos.y - 1 });
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        tryMoveTo({ x: playerPos.x, y: playerPos.y + 1 });
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        tryMoveTo({ x: playerPos.x - 1, y: playerPos.y });
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        tryMoveTo({ x: playerPos.x + 1, y: playerPos.y });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    playerPos,
    tryMoveTo,
    soundscapeOpen,
    loreOpen,
    a11yOpen,
    propClosetOpen,
    craftingOpen,
    driveVaultOpen,
  ]);

  // --- START / CONTINUE ---

  const handleStartNew = async () => {
    await ensureAudioStarted();
    engine.playSfx('hearth_light');
    setParty(INITIAL_PARTY);
    setPlayerPos({ x: 2, y: 9 });
    setInventory(INITIAL_INVENTORY);
    setProgress(INITIAL_PROGRESS);
    setAdventure(INITIAL_ADVENTURE_STATE);
    setViewMode('shadowgate');
    setEncounter(null);
    lastSpeakerRef.current = null;
    setLog([
      makeLog(
        'Inveruglas Shore · Loch Lomond',
        'May 2025 dissolves into wet Highland granite and mist. Prime, Admin, and Root awaken at Inveruglas Landing carrying MacFarlane’s Lantern—Wild Cranberries gleam by the pier, a seized iron ferry winch holds the skiff to Inveruglas Isle and Island I Vow, and Glen Sloy climbs north.',
        'narration'
      ),
    ]);
    setScreen('prologue');
  };

  const handleCompletePrologue = async () => {
    await ensureAudioStarted();
    engine.playSfx('lantern_dial');
    setAdventure((prev) => ({ ...prev, prologueComplete: true }));
    setScreen('explore');
  };

  const handlePrologueAudioCue = useCallback(
    (frameIndex: number) => {
      if (!audioRunning) return;
      if (frameIndex === 0) engine.playSfx('ui_click');
      else if (frameIndex === 1) engine.playSfx('entity_shift');
      else if (frameIndex === 2) engine.playSfx('old_law');
      else engine.playSfx('lantern_dial');
    },
    [audioRunning, engine]
  );

  const handleContinue = async () => {
    await ensureAudioStarted();
    engine.playSfx('lantern_dial');
    if (savedSnapshot) {
      setParty(savedSnapshot.party);
      setPlayerPos(savedSnapshot.playerPos);
      setInventory(savedSnapshot.inventory);
      setProgress({ ...INITIAL_PROGRESS, ...savedSnapshot.progress });
      setAccessibility({ ...INITIAL_ACCESSIBILITY, ...savedSnapshot.accessibility });
      setAudioSettings({ ...INITIAL_AUDIO_SETTINGS, ...savedSnapshot.audio });
      setLog(savedSnapshot.log.length ? savedSnapshot.log : log);
      setActiveWeirdling(savedSnapshot.activeWeirdling ?? null);
      setWeirdlingCollection(savedSnapshot.weirdlingCollection ?? []);
      setWeirdlingInitSeen(savedSnapshot.weirdlingInitSeen ?? false);
      setAdventure({
        ...INITIAL_ADVENTURE_STATE,
        ...(savedSnapshot.adventureState || {}),
        resolvedTriPathIds: Array.isArray(savedSnapshot.adventureState?.resolvedTriPathIds)
          ? savedSnapshot.adventureState.resolvedTriPathIds
          : [],
      });
      setViewMode(savedSnapshot.viewMode ?? 'shadowgate');
    }
    setEncounter(null);
    setScreen('explore');
  };

  // --- SHADOWGATE × MANIAC MANSION ADVENTURE HANDLERS ---

  const handleExecuteShadowgateAction = async (
    verb: ShadowgateVerb,
    hotspotId: string,
    selectedItemId: string | null
  ) => {
    await ensureAudioStarted();
    const result = resolveShadowgateAction({
      roomId: adventure.currentRoomId,
      hotspotId,
      verb,
      selectedItemId,
      activeChar,
      adventure,
      progress,
      inventory,
      timeOfDay: effectiveTime,
    });

    if (result.sfx) {
      engine.playSfx(result.sfx);
    }
    if (result.adventurePatch) {
      setAdventure((prev) => ({ ...prev, ...result.adventurePatch }));
    }
    if (typeof result.oilDelta === 'number') {
      setAdventure((prev) => ({
        ...prev,
        lanternOil: Math.max(0, Math.min(100, prev.lanternOil + result.oilDelta!)),
      }));
    }
    if (result.progressPatch) {
      setProgress((prev) => ({ ...prev, ...result.progressPatch }));
    }
    if (result.addItems) {
      for (const item of result.addItems) {
        addInventoryItem(item);
      }
    }
    if (result.consumeItemId) {
      setInventory((prev) =>
        prev.map((i) =>
          i.id === result.consumeItemId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i
        )
      );
    }
    if (result.unlockLoreIds) {
      for (const loreId of result.unlockLoreIds) {
        unlockLore(loreId);
      }
    }
    if (result.grantXp && result.grantXp > 0) {
      grantPartyXp(result.grantXp);
    }
    if (result.healPartyFull) {
      setParty((prev) =>
        prev.map((m) => ({ ...m, hp: m.maxHp, resolve: m.maxResolve, statusLabel: 'Rested' }))
      );
    }
    if (result.calmPrime) {
      setAccessibility((prev) => ({ ...prev, primeThrottled: true }));
    }

    appendLog(result.speaker, result.text, result.logKind);

    if (result.openPropCloset) {
      setPropClosetOpen(true);
      return;
    }

    if (result.openEncounter === 'brunaidh') {
      setEncounter({
        type: 'brunaidh',
        step: 'intro',
        inspectedByPrime: false,
        hearthSteadiedByAdmin: false,
      });
      setScreen('encounter');
      return;
    }

    if (result.openEncounter === 'redcap') {
      engine.setRedcapCalmFactor(0);
      setEncounter({
        type: 'redcap',
        turn: 1,
        activeMemberIndex: 0,
        redcapHp: 110,
        redcapMaxHp: 110,
        redcapResolve: 100,
        redcapMaxResolve: 100,
        scanned: false,
        glamourActive: true,
        rowanWardTurns: 0,
        holdingLine: false,
        redcapTelegraph: 'Stamps heavy iron boots and hefts his scarred Border pike.',
        resolved: false,
        weirdlingAssistUsed: false,
      });
      setScreen('encounter');
      return;
    }

    if (
      result.openEncounter === 'bean_nighe' ||
      result.openEncounter === 'each_uisge' ||
      result.openEncounter === 'shellycoat'
    ) {
      setEncounter(createTriPathEncounter(result.openEncounter));
      setScreen('encounter');
    }
  };

  const handleTravelAdventureExit = async (exit: RoomExit) => {
    await ensureAudioStarted();
    const ferryLocked = exit.unlockRequirement === 'ferry' && !adventure.ferryWinchRepairedByAdmin;
    const moonLocked = exit.unlockRequirement === 'moon_lens' && !isMoonReveal;

    if (ferryLocked || moonLocked) {
      engine.playSfx('ui_click');
      appendLog(
        'Blocked Path',
        exit.lockedMessage || 'Something bars the way forward.',
        'dialogue'
      );
      return;
    }

    const effectiveCost =
      adventure.waystationTier >= 3
        ? Math.max(2, Math.ceil(exit.travelOilCost * 0.5))
        : exit.travelOilCost;
    const nextOil = adventure.lanternOil - effectiveCost;
    if (nextOil <= 0) {
      // Fair Shadowgate tension + Osgood-Rupert Failsafe (zero frustrating softlocks!)
      engine.playSfx('thunderword_reset');
      const safeRoom = progress.bothyRestored ? 'waystation_bothy' : 'inveruglas_shore';
      setAdventure((prev) => ({
        ...prev,
        currentRoomId: safeRoom,
        lanternOil: 55,
      }));
      setPlayerPos(ADVENTURE_ROOMS[safeRoom].gridPos);
      appendLog(
        'Lantern Gutter · Osgood-Rupert Failsafe',
        `MacFarlane’s Lantern gutters down to a final spark as the Highland dark presses close—yet the Sovereign Pilot’s ward guides the triad safely back to ${ADVENTURE_ROOMS[safeRoom].name} with 55% reserve flame. Keep Peat-Oil Flasks handy or rest at Em’s Hollow / the Bothy!`,
        'narration'
      );
      return;
    }

    const destRoom = ADVENTURE_ROOMS[exit.targetRoomId];
    engine.playSfx('step');
    setAdventure((prev) => ({
      ...prev,
      currentRoomId: exit.targetRoomId,
      lanternOil: nextOil,
      visitedRooms: prev.visitedRooms.includes(exit.targetRoomId)
        ? prev.visitedRooms
        : [...prev.visitedRooms, exit.targetRoomId],
    }));
    setPlayerPos(destRoom.gridPos);
    appendLog(
      destRoom.name,
      `You arrive at ${destRoom.name} (${destRoom.gaelicName}). ${
        isMoonReveal ? destRoom.moonAtmosphereLead : destRoom.atmosphereLead
      }`,
      'narration'
    );
  };

  const handleFastTravelRoom = async (roomId: AdventureRoomId) => {
    await ensureAudioStarted();
    const destRoom = ADVENTURE_ROOMS[roomId];
    engine.playSfx('step');
    setAdventure((prev) => ({
      ...prev,
      currentRoomId: roomId,
      lanternOil: Math.max(15, prev.lanternOil - (prev.waystationTier >= 3 ? 2 : 4)),
    }));
    setPlayerPos(destRoom.gridPos);
    appendLog(
      'Landmark Compass',
      `Guided by the Accessible Landmark Compass, the triad returns directly to ${destRoom.name} (${destRoom.gaelicName}).`,
      'narration'
    );
  };

  const handleUpgradeWaystation = async (tierId: WaystationTierId) => {
    await ensureAudioStarted();
    const nextTier = tierId === 'hearth_core' ? 1 : tierId === 'rowan_perimeter' ? 2 : 3;
    engine.playSfx(nextTier === 3 ? 'victory' : 'hearth_light');
    setAdventure((prev) => ({
      ...prev,
      waystationTier: Math.max(prev.waystationTier, nextTier),
      lanternOil: 100,
    }));
    if (nextTier === 1) {
      setProgress((p) => ({ ...p, bothyRestored: true }));
    }
    if (nextTier === 2) {
      unlockLore('the_sluagh');
      setParty((prev) =>
        prev.map((m) => ({
          ...m,
          maxResolve: m.maxResolve + 15,
          resolve: m.maxResolve + 15,
        }))
      );
    }
    grantPartyXp(30);
    appendLog(
      'Admin · Waystation Matrix',
      nextTier === 1
        ? 'Tier 1 Hearth Core online! Warm peat embers restore full party shelter and 100% Lantern Oil (+30 XP).'
        : nextTier === 2
        ? 'Tier 2 Rowan & Salt Perimeter woven! The Sluagh cannot breach the threshold, and party Max Resolve rises by +15 (+30 XP).'
        : 'Tier 3 Moon-Glass Lantern Beacon lit above the bothy lintel! Highland travel oil drain is halved across all compass routes (+30 XP).',
      'lore'
    );
  };

  const handleCraftAnaRecipe = async (recipe: AnaCraftingRecipe) => {
    await ensureAudioStarted();
    engine.playSfx(recipe.calmsPrime ? 'sunflower_bloom' : 'hearth_light');
    addInventoryItem(recipe.outputItem);
    if (recipe.immediateHealHp || recipe.immediateRestoreResolve) {
      setParty((prev) =>
        prev.map((m) => ({
          ...m,
          hp: recipe.immediateHealHp ? Math.min(m.maxHp, m.hp + recipe.immediateHealHp) : m.hp,
          resolve: recipe.immediateRestoreResolve
            ? Math.min(m.maxResolve, m.resolve + recipe.immediateRestoreResolve)
            : m.resolve,
          statusLabel: recipe.calmsPrime && m.id === 'prime' ? 'Grounded (VSA)' : m.statusLabel,
        }))
      );
    }
    if (recipe.immediateOilBoost) {
      setAdventure((prev) => ({
        ...prev,
        lanternOil: Math.min(100, prev.lanternOil + recipe.immediateOilBoost!),
      }));
    }
    if (recipe.calmsPrime) {
      setAccessibility((prev) => ({ ...prev, primeThrottled: true }));
    }
    appendLog(
      `ANA Hearth Craft (${recipe.anaTier})`,
      `Crafted ${recipe.name} using ${recipe.somaticMeasure}. ${recipe.effectLabel}.`,
      'lore'
    );
  };

  const handleRefillLanternWithFlask = async () => {
    await ensureAudioStarted();
    const flask = inventory.find((i) => i.id === 'peat_oil_flask' && i.quantity > 0);
    if (!flask) return;
    engine.playSfx('hearth_light');
    setInventory((prev) =>
      prev.map((i) =>
        i.id === 'peat_oil_flask' ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i
      )
    );
    setAdventure((prev) => ({
      ...prev,
      lanternOil: Math.min(100, prev.lanternOil + 45),
    }));
    appendLog(
      'MacFarlane’s Lantern',
      'You pour clarified Highland bog-peat oil into the brass reservoir (+45% Lantern Flame). Warm gold steadies across the glen.',
      'narration'
    );
  };

  // --- LANDMARK INTERACTIONS ---

  const handleInteractLandmark = async (landmark: LandmarkDef) => {
    await ensureAudioStarted();
    if (manhattan(playerPos, landmark.pos) > 1) {
      tryMoveTo(landmark.pos, landmark.name);
      return;
    }

    switch (landmark.id) {
      case 'rowan_tree': {
        if (!progress.hasRowanSprig) {
          engine.playSfx('rowan_snip');
          setProgress((p) => ({ ...p, hasRowanSprig: true }));
          addInventoryItem({
            id: 'rowan_sprig',
            name: 'Rowan Wood Sprig',
            quantity: 1,
            description: 'Cut by Admin to craft Highland protective wards against Unseelie threats.',
          });
          unlockLore('rowan_and_iron');
          grantPartyXp(20);
          appendLog(
            'Admin',
            'Admin snips a bright-berried Rowan Wood Sprig: "Don’t just fix the bug; optimize the environment so the bug can’t survive. Rowan keeps Unseelie mischief off your back." (+20 XP · Lore Ledger updated)',
            'dialogue'
          );
        } else {
          engine.playSfx('ui_click');
          appendLog(
            'Admin',
            'The wild rowan sways calmly in the Highland breeze. We took only one sprig—good stewardship keeps the perimeter strong.',
            'dialogue'
          );
        }
        break;
      }

      case 'peat_bog': {
        const res = evaluateLiquidPhysics(
          progress.focalObserver,
          'peat_bog',
          effectiveTime === 'full_moon',
          accessibility.primeThrottled
        );
        engine.playSfx(res.hoverFailure ? 'hover_fail' : 'step');
        appendLog(res.logSpeaker, res.logMessage, 'dialogue');
        break;
      }

      case 'standing_stone': {
        engine.playSfx('stone_chime');
        if (!progress.readStandingStone) {
          setProgress((p) => ({ ...p, readStandingStone: true }));
          unlockLore('good_neighbours');
          grantPartyXp(25);
          appendLog(
            'Sage',
            'Sage opens the Clockwork Necronomicon beside the monolith and translates the Gaelic rhyme: "Leave cream by the peat, keep cold iron in your coat, and never offer wages to a hearth-keeper." (+25 XP · Lore Ledger updated)',
            'lore'
          );
        } else if (progress.brunaidhOutcome === 'insulted' && !progress.hasMoonGlassLens) {
          setProgress((p) => ({ ...p, hasMoonGlassLens: true }));
          addInventoryItem({
            id: 'moon_glass_lens',
            name: 'Moon-Glass Lens',
            quantity: 1,
            description: 'Fits MacFarlane’s Lantern to part unnatural fog and reveal Fairy Roads.',
          });
          appendLog(
            'Prime',
            'Following the Brùnaidh’s chalk arrow, Prime spots a Moon-Glass Lens tucked into the standing stone! "Fitted straight into MacFarlane’s Lantern—shift the Lantern Dial to Dusk, Night, or Full Moon to clear that ridge fog!"',
            'dialogue'
          );
        } else {
          appendLog(
            'Sage',
            'The standing stone hums with a steady 25Hz Highland resonance. Christi’s structural note comes to mind: "Magic is just structural engineering that the system hasn’t fully documented yet."',
            'dialogue'
          );
        }
        break;
      }

      case 'loch_pier': {
        engine.playSfx('cait_purr');
        appendLog(
          'Sage',
          effectiveTime === 'full_moon'
            ? 'Silver moonlight lays a quiet bridge across Loch Sloy. Across the dark water, Spirit Market lanterns flicker peacefully.'
            : 'Clear Highland water laps against the weathered pier. Notice Rita won’t step anywhere near the wet rocks—Spatial Nullification keeps every paw dry.',
          'narration'
        );
        break;
      }

      case 'bothy': {
        if (progress.brunaidhOutcome === 'none') {
          engine.playSfx('hearth_light');
          setProgress((p) => ({ ...p, inspectedBothyTracks: true }));
          appendLog(
            'Prime',
            'Prime kneels beside the cold hearth: "Hold on—neat birch-broom marks in the ash! Somebody lives here." Admin fits the fallen hearthstones back together and sparks a warm peat fire...',
            'dialogue'
          );
          setEncounter({
            type: 'brunaidh',
            step: 'intro',
            inspectedByPrime: false,
            hearthSteadiedByAdmin: false,
          });
          setScreen('encounter');
        } else if (progress.bothyRestored) {
          engine.playSfx('hearth_mend');
          setParty((prev) =>
            prev.map((m) => ({ ...m, hp: m.maxHp, resolve: m.maxResolve, statusLabel: 'Rested' }))
          );
          persistSave();
          setSaveNotice('Rested at Waystation Hearth · Full HP & Resolve restored · Saved offline.');
          window.setTimeout(() => setSaveNotice(''), 4000);
          appendLog(
            'Waystation Hearth',
            'Peat embers crackle like a Highland Freehold hearth while warm acoustic guitar drifts through the bothy. Prime, Admin, and Sage restore full HP and Resolve, and your journey saves offline.',
            'narration'
          );
        } else {
          engine.playSfx('ui_click');
          appendLog(
            'Ruined Bothy',
            'The hearth stays warm, though the Brùnaidh vanished after the wage faux pas. A chalk mark still points south toward the Mossy Standing Stone.',
            'narration'
          );
        }
        break;
      }

      case 'ridge_gate': {
        if (!isMoonReveal) {
          engine.playSfx('ui_click');
          appendLog(
            'Prime',
            progress.hasMoonGlassLens
              ? 'We have the Moon-Glass Lens fitted! Turn the Lantern Dial to Dusk, Night, or Full Moon to let MacFarlane’s Lantern part this unnatural fog.'
              : 'Thick, unnatural fog seals the north ridge. Investigate the Ruined Stone Bothy to the east first.',
            'dialogue'
          );
        } else {
          engine.playSfx('lantern_dial');
          appendLog(
            'Fairy Road',
            'MacFarlane’s Lantern casts a silver corridor through the parted mist. Shimmering stepping stones lead straight north to the Ruined Peel Tower.',
            'narration'
          );
        }
        break;
      }

      case 'cait_sith': {
        if (!ritaVisible) break;
        engine.playSfx('cait_purr');
        if (progress.greetedCaitSith === 'none') {
          setProgress((p) => ({ ...p, greetedCaitSith: 'respected' }));
          unlockLore('cait_sith');
          grantPartyXp(25);
          appendLog(
            'Rita (Cait Sìth)',
            `Perched cleanly on dry stone with white-tipped back toes and a visibly notched left ear, Rita blinks slowly and tilts her head toward the Ruined Peel Tower. (${ritaState.title} — +25 XP · Lore Ledger updated)`,
            'lore'
          );
        } else {
          appendLog(
            'Rita (Cait Sìth)',
            `${ritaState.caption} Try switching the Focal Observer above to watch Rita’s Quantum Observer state shift in real time.`,
            'narration'
          );
        }
        break;
      }

      case 'peel_tower': {
        if (!isMoonReveal) {
          appendLog('Prime', 'The unnatural fog still hides the Peel Tower trail.', 'dialogue');
          return;
        }
        if (progress.redcapOutcome === 'none') {
          engine.setRedcapCalmFactor(0);
          engine.playSfx('redcap_hit');
          unlockLore('border_redcap');
          appendLog(
            'Border Redcap',
            'Heavy iron boots clank across the moonlit flagstones! A hunched Border Redcap steps from the crumbled archway, leveling a battered iron pike. "My stones! My ridge! Pay the toll or take the iron!"',
            'combat'
          );
          setEncounter({
            type: 'redcap',
            turn: 1,
            activeMemberIndex: 0,
            redcapHp: 110,
            redcapMaxHp: 110,
            redcapResolve: 100,
            redcapMaxResolve: 100,
            scanned: false,
            glamourActive: true,
            rowanWardTurns: 0,
            holdingLine: false,
            redcapTelegraph: 'Hefts his heavy iron pike, guarding the tower stairs.',
            resolved: false,
          });
          setScreen('encounter');
        } else {
          engine.playSfx('victory');
          appendLog(
            'Peel Tower Lookout',
            'From the moonlit battlements, MacFarlane’s Lantern sweeps across all of Glen Sloy—revealing misty lochs, distant standing stones, and the warm shimmer of the Moonlit Spirit Market across the water. (Vertical Slice 0.1 Complete)',
            'narration'
          );
        }
        break;
      }

      default: {
        engine.playSfx('ui_click');
        appendLog(
          'Sunken Drove Road',
          'Mossy Highland cobblestones stretch cleanly between Loch Sloy, the wild rowan, the peat bog, the standing stone, and the upland bothy.',
          'narration'
        );
      }
    }
  };

  // --- ENCOUNTER HANDLERS ---

  const handleBrunaidhAction = (
    action: 'prime_inspect' | 'admin_hearth' | 'offer_coin' | 'offer_oatcake' | 'finish'
  ) => {
    if (!encounter || encounter.type !== 'brunaidh') return;

    if (action === 'prime_inspect') {
      engine.playSfx('glitch_scan');
      setEncounter({ ...encounter, inspectedByPrime: true });
      appendLog(
        'Prime',
        'Prime whispers: "Not a glitch or a glamour—real hearth spirit. Remember the Standing Stone rhyme: never offer wages or clothes!"',
        'dialogue'
      );
      return;
    }

    if (action === 'admin_hearth') {
      engine.playSfx('hearth_light');
      setEncounter({ ...encounter, hearthSteadiedByAdmin: true });
      appendLog(
        'Admin',
        'Admin quietly buttons his cold-iron pouch shut and banks the peat embers steady. The Brùnaidh’s shoulders relax.',
        'dialogue'
      );
      return;
    }

    if (action === 'offer_oatcake') {
      engine.playSfx('victory');
      unlockLore('brunaidh');
      grantPartyXp(45);
      setParty((prev) =>
        prev.map((m) => ({ ...m, hp: m.maxHp, resolve: m.maxResolve, statusLabel: 'Warmed' }))
      );
      setInventory((prev) =>
        prev.map((i) =>
          i.id === 'oatcake_cream' ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i
        )
      );
      addInventoryItem({
        id: 'moon_glass_lens',
        name: 'Moon-Glass Lens',
        quantity: 1,
        description: 'Gifted by the Brùnaidh. Tunes MacFarlane’s Lantern to part unnatural fog.',
      });
      setProgress((p) => ({
        ...p,
        brunaidhOutcome: 'befriended',
        bothyRestored: true,
        hasMoonGlassLens: true,
      }));
      setEncounter({ ...encounter, step: 'resolved', outcome: 'befriended' });
      appendLog(
        'Sage',
        'Sage sets an oatcake and a clean bowl of cream beside the hearthstone without making a fuss. The Brùnaidh nods once, restores the whole bothy into a cozy Waystation Sanctuary, and leaves a luminous Moon-Glass Lens on the stone!',
        'lore'
      );
      return;
    }

    if (action === 'offer_coin') {
      engine.playSfx('ui_click');
      unlockLore('brunaidh');
      grantPartyXp(45);
      setProgress((p) => ({ ...p, brunaidhOutcome: 'insulted', bothyRestored: false }));
      setEncounter({ ...encounter, step: 'resolved', outcome: 'insulted' });
      appendLog(
        'The Brùnaidh',
        '"Coin and cast-offs? Do I look like a hired hand?" The Brùnaidh scoffs and vanishes into the peat smoke—leaving a chalk arrow pointing south toward the Standing Stone so you can still learn the ridge secret.',
        'dialogue'
      );
      return;
    }

    if (action === 'finish') {
      setEncounter(null);
      setScreen('explore');
      if (progress.hasMoonGlassLens) {
        appendLog(
          'MacFarlane’s Lantern',
          'Moon-Glass Lens fitted! Use the Lantern Dial below to tune the light to Full Moon (or Dusk/Night) and part the fog on the North Ridge.',
          'narration'
        );
      }
    }
  };

  const handleRedcapAction = (
    memberId: 'prime' | 'admin' | 'sage',
    skill:
      | 'glitch_scan'
      | 'static_flick'
      | 'break_glamour'
      | 'rowan_ward'
      | 'hold_line'
      | 'cold_iron'
      | 'old_law'
      | 'hearth_mend'
      | 'd20_cast'
  ) => {
    if (!encounter || encounter.type !== 'redcap' || encounter.resolved) return;

    let nextHp = encounter.redcapHp;
    let nextResolve = encounter.redcapResolve;
    let nextScanned = encounter.scanned;
    let nextGlamour = encounter.glamourActive;
    let nextRowanTurns = encounter.rowanWardTurns;
    let nextHolding = encounter.holdingLine;
    let resolveCost = 0;

    if (memberId === 'prime') {
      if (skill === 'glitch_scan') {
        engine.playSfx('glitch_scan');
        nextScanned = true;
        appendLog(
          'Prime',
          'Prime flashes the Unky-Board: "Glitch-Scan locked! Heavy iron boots slow him down—weak to Cold Iron, Rowan Wards, and Spoken Highland Law."',
          'combat'
        );
      } else if (skill === 'static_flick') {
        engine.playSfx('static_flick');
        const dmg = nextGlamour ? 14 : 22;
        nextHp = Math.max(0, nextHp - dmg);
        appendLog(
          'Prime',
          `Prime snaps a kinetic Static Flick off his Unky-Board for ${dmg} damage!`,
          'combat'
        );
      } else if (skill === 'break_glamour') {
        resolveCost = 6;
        engine.playSfx('glitch_scan');
        nextGlamour = false;
        nextResolve = Math.max(0, nextResolve - 18);
        appendLog(
          'Prime',
          'Prime shatters the tower’s misleading shadow glamour! The Redcap blinks in the honest moonlight (-18 Redcap Resolve).',
          'combat'
        );
      }
    } else if (memberId === 'admin') {
      if (skill === 'rowan_ward') {
        engine.playSfx('rowan_ward');
        nextRowanTurns = 3;
        nextResolve = Math.max(0, nextResolve - 16);
        appendLog(
          'Admin',
          'Admin plants the Rowan Wood Sprig into the flagstones, echoing Em’s green Aegis Dome perimeter! Incoming damage halved for 3 turns (-16 Redcap Resolve).',
          'combat'
        );
      } else if (skill === 'hold_line') {
        engine.playSfx('rowan_ward');
        nextHolding = true;
        appendLog(
          'Admin',
          'Admin plants his heavy boots and raises his cybernetic forearm guard: "Right here. Nobody gets past me."',
          'combat'
        );
      } else if (skill === 'cold_iron') {
        resolveCost = 4;
        engine.playSfx('cold_iron');
        const dmg = nextScanned ? 32 : 25;
        nextHp = Math.max(0, nextHp - dmg);
        appendLog(
          'Admin',
          `Admin drives a Cold Iron Spike counter-blow for ${dmg} heavy Unseelie damage!`,
          'combat'
        );
      }
    } else if (memberId === 'sage') {
      if (skill === 'old_law') {
        engine.playSfx('old_law');
        const drain = nextRowanTurns > 0 ? 34 : 20;
        nextResolve = Math.max(0, nextResolve - drain);
        appendLog(
          'Sage',
          `Sage raises the Staff of D20s and speaks the ancient Highland boundary oath! ${
            nextRowanTurns > 0
              ? 'Amplified by Admin’s Rowan Ward, the law shakes the Redcap’s nerve!'
              : 'The Redcap snarls, losing footing.'
          } (-${drain} Redcap Resolve)`,
          'combat'
        );
      } else if (skill === 'hearth_mend') {
        resolveCost = 8;
        engine.playSfx('hearth_mend');
        setParty((prev) =>
          prev.map((m) => ({ ...m, hp: Math.min(m.maxHp, m.hp + 26) }))
        );
        appendLog(
          'Sage',
          'Sage brews a warm wave of Hearth Mend—restoring +26 HP across Prime, Admin, and Sage!',
          'combat'
        );
      } else if (skill === 'd20_cast') {
        resolveCost = 6;
        engine.playSfx('d20_cast');
        const roll = Math.floor(Math.random() * 20) + 1;
        const dmg = roll >= 17 ? 38 : roll >= 10 ? 26 : 18;
        nextHp = Math.max(0, nextHp - dmg);
        appendLog(
          'Sage',
          `The orbiting dice spin—Natural ${roll}! Probability wave strikes the Redcap for ${dmg} damage${
            roll >= 17 ? ' (Critical Highland Roll!)' : ''
          }.`,
          'combat'
        );
      }
    }

    if (resolveCost > 0) {
      setParty((prev) =>
        prev.map((m) =>
          m.id === memberId ? { ...m, resolve: Math.max(0, m.resolve - resolveCost) } : m
        )
      );
    }

    const calmFactor = 1 - nextResolve / encounter.redcapMaxResolve;
    engine.setRedcapCalmFactor(calmFactor);

    if (nextResolve <= 0 || nextHp <= 0) {
      const victoryPath = nextResolve <= 0 ? 'warded' : 'defeated';
      engine.playSfx('victory');
      engine.setRedcapCalmFactor(1);
      grantPartyXp(90);
      setProgress((p) => ({
        ...p,
        redcapOutcome: victoryPath,
        sliceComplete: true,
      }));
      setEncounter({
        ...encounter,
        redcapHp: nextHp,
        redcapResolve: nextResolve,
        scanned: nextScanned,
        glamourActive: nextGlamour,
        rowanWardTurns: nextRowanTurns,
        holdingLine: nextHolding,
        resolved: true,
        victoryPath,
        redcapTelegraph:
          victoryPath === 'warded'
            ? 'Spits at the rowan boundary, mutters a curse, and retreats across the scree.'
            : 'Drops his battered pike and scrambles back down the far crag into the hills.',
      });
      appendLog(
        'Victory',
        victoryPath === 'warded'
          ? 'Bound by Admin’s Rowan Ward and Sage’s Old Law, the Border Redcap yields the tower without bloodshed! (+90 XP to all three travelers)'
          : 'With heavy iron boots clattering, the Border Redcap retreats into the dark scree! (+90 XP to all three travelers)',
        'combat'
      );
      return;
    }

    const nextMemberIdx = encounter.activeMemberIndex + 1;
    if (nextMemberIdx < 3) {
      setEncounter({
        ...encounter,
        activeMemberIndex: nextMemberIdx,
        redcapHp: nextHp,
        redcapResolve: nextResolve,
        scanned: nextScanned,
        glamourActive: nextGlamour,
        rowanWardTurns: nextRowanTurns,
        holdingLine: nextHolding,
      });
    } else {
      engine.playSfx('redcap_hit');
      const baseDmg = 18;
      const wardedDmg = nextRowanTurns > 0 ? Math.round(baseDmg * 0.5) : baseDmg;
      const finalDmg = nextHolding ? Math.max(4, wardedDmg - 5) : wardedDmg;
      const targetId = nextHolding
        ? 'admin'
        : (['prime', 'admin', 'sage'][encounter.turn % 3] as 'prime' | 'admin' | 'sage');

      setParty((prev) =>
        prev.map((m) =>
          m.id === targetId ? { ...m, hp: Math.max(6, m.hp - finalDmg) } : m
        )
      );

      appendLog(
        'Border Redcap',
        `The Redcap swings his iron pike at ${targetId.toUpperCase()} for ${finalDmg} damage${
          nextRowanTurns > 0 ? ' (softened by Rowan Ward!)' : ''
        }.`,
        'combat'
      );

      setEncounter({
        ...encounter,
        turn: encounter.turn + 1,
        activeMemberIndex: 0,
        redcapHp: nextHp,
        redcapResolve: nextResolve,
        scanned: nextScanned,
        glamourActive: nextGlamour,
        rowanWardTurns: Math.max(0, nextRowanTurns - 1),
        holdingLine: false,
        redcapTelegraph:
          nextResolve < 50
            ? 'Looks rattled by the Highland law—shifting uneasily in his iron boots.'
            : 'Clanks his iron heels on the stone and lines up another pike sweep.',
      });
    }
  };

  const handleFinishRedcap = () => {
    setEncounter(null);
    setScreen('explore');
    setAudioStage('lookout');
    appendLog(
      'Peel Tower Lookout',
      'From the moonlit battlements, MacFarlane’s Lantern illuminates the wider valley below—misty lochs, distant standing stones, and the faint golden glow of the Moonlit Spirit Market across the water. Your journey has saved offline.',
      'narration'
    );
  };

  // ZERO-REFLEX TRI-PATH ENCOUNTER HANDLERS (Parley / Ward / Battle with Equal XP Parity)
  const handleTriPathAction = (
    memberId: 'prime' | 'admin' | 'sage',
    action: TriPathActionId
  ) => {
    if (!encounter || encounter.type !== 'tri_path' || encounter.resolved) return;

    const step = stepTriPathEncounter(encounter, memberId, action, {
      hasRowanSprig: progress.hasRowanSprig,
      hasOatcake: inventory.some((i) => i.id === 'oatcake_cream' && i.quantity > 0),
      waystationTier: adventure.waystationTier,
    });

    engine.playSfx(step.sfx);

    if (step.resolveCost > 0 || step.partyHealAll || (step.damageTargetId && step.damageAmount)) {
      setParty((prev) =>
        prev.map((m) => {
          let nextHp = m.hp;
          let nextResolve = m.resolve;
          if (step.resolveCost > 0 && m.id === memberId) {
            nextResolve = Math.max(0, nextResolve - step.resolveCost);
          }
          if (step.partyHealAll) {
            nextHp = Math.min(m.maxHp, nextHp + step.partyHealAll);
          }
          if (step.damageTargetId === m.id && step.damageAmount) {
            nextHp = Math.max(6, nextHp - step.damageAmount);
          }
          return { ...m, hp: nextHp, resolve: nextResolve };
        })
      );
    }

    setEncounter(step.nextState);
    appendLog(step.speaker, step.logText, step.logKind);

    if (step.resolvedVictory) {
      grantPartyXp(step.resolvedVictory.xp);
      unlockLore(step.resolvedVictory.loreId);
      addInventoryItem(step.resolvedVictory.rewardItem);
      setAdventure((prev) => ({
        ...prev,
        resolvedTriPathIds: prev.resolvedTriPathIds.includes(encounter.creatureId)
          ? prev.resolvedTriPathIds
          : [...prev.resolvedTriPathIds, encounter.creatureId],
      }));
    }
  };

  const handleFinishTriPath = () => {
    setEncounter(null);
    setScreen('explore');
    appendLog(
      'MacFarlane’s Lantern',
      'The triad returns calmly to the Highland path, lore and rewards preserved offline.',
      'narration'
    );
  };

  // WRDLNKDN v7.1 Travelling Luggage Once-Per-Battle Assist
  const handleWeirdlingAssist = () => {
    if (!encounter || encounter.type !== 'redcap' || encounter.resolved || encounter.weirdlingAssistUsed || !activeWeirdling) {
      return;
    }
    const { boon, name, whimsyTier } = activeWeirdling;
    engine.playSfx(whimsyTier !== 'none' ? 'whimsy_boing' : 'weirdling_forge');

    const nextResolve = Math.max(0, encounter.redcapResolve - boon.resolveDrain);
    setParty((prev) =>
      prev.map((m) => ({
        ...m,
        hp: Math.min(m.maxHp, m.hp + boon.partyHeal),
      }))
    );
    const calmFactor = 1 - nextResolve / encounter.redcapMaxResolve;
    engine.setRedcapCalmFactor(calmFactor);

    appendLog(
      `${name} (Luggage Assist)`,
      `${name} stomps forward on oversized platform boots and triggers ${boon.title}! (${boon.effectText})`,
      'combat'
    );

    if (nextResolve <= 0) {
      engine.playSfx('victory');
      engine.setRedcapCalmFactor(1);
      grantPartyXp(90);
      setProgress((p) => ({
        ...p,
        redcapOutcome: 'warded',
        sliceComplete: true,
      }));
      setEncounter({
        ...encounter,
        redcapResolve: 0,
        weirdlingAssistUsed: true,
        resolved: true,
        victoryPath: 'warded',
        redcapTelegraph:
          'Blinks in disbelief at the whistling retro voxel briefcase, lowers his pike, and retreats down the crag.',
      });
      appendLog(
        'Victory',
        `Between Highland law and ${name}'s Travelling Luggage charm, the Border Redcap yields the Peel Tower without bloodshed! (+90 XP to all three travelers)`,
        'combat'
      );
      return;
    }

    setEncounter({
      ...encounter,
      redcapResolve: nextResolve,
      weirdlingAssistUsed: true,
      redcapTelegraph: `Eyeing ${name}'s glowing antennae suspiciously while shifting in his heavy iron boots.`,
    });
  };

  // WRDLNKDN Architect v7.1 Prop Closet Handlers
  const handleFabricateWeirdling = async (spec: WeirdlingSpec) => {
    await ensureAudioStarted();
    engine.playSfx(spec.whimsyTier !== 'none' ? 'whimsy_boing' : 'weirdling_forge');
    appendLog(
      'Uncle Entity (Prop Closet v7.1)',
      `${spec.statusLine} Forged ${spec.name} (${CHASSIS_FINISH_META[spec.chassisFinish].label}). ${
        spec.whimsyNotes.length > 0
          ? spec.whimsyNotes[0]
          : spec.matchedSetEasterEgg
          ? `Matched Set harmony detected—Uncle Entity whispers: "I'm looking for baggage that goes with mine..."`
          : '2:1 Horizontal Briefcase locked Stage Right with glowing antennae clear.'
      }`,
      'lore'
    );
  };

  const handleAssignWeirdling = async (spec: WeirdlingSpec | null) => {
    await ensureAudioStarted();
    setActiveWeirdling(spec);
    if (spec) {
      engine.playSfx('lantern_dial');
      appendLog(
        'Travelling Luggage',
        `${spec.name} stomps out of the Waystation Prop Closet and falls in right behind Uncle Entity! Boon ready: ${spec.boon.title}.`,
        'dialogue'
      );
    } else {
      engine.playSfx('ui_click');
      appendLog(
        'Waystation Prop Closet',
        'Your Travelling Luggage briefcase rests safely back inside the Prop Closet.',
        'narration'
      );
    }
  };

  const handleSaveWeirdlingToShelf = (spec: WeirdlingSpec) => {
    engine.playSfx('ui_click');
    setWeirdlingCollection((prev) => {
      if (prev.some((w) => w.id === spec.id)) return prev;
      return [spec, ...prev].slice(0, 6);
    });
  };

  const handleDeleteWeirdlingFromShelf = (id: string) => {
    engine.playSfx('ui_click');
    setWeirdlingCollection((prev) => prev.filter((w) => w.id !== id));
    if (activeWeirdling?.id === id) {
      setActiveWeirdling(null);
    }
  };

  // --- SOUNDSCAPE & SETTINGS HANDLERS ---

  const handleToggleAudioPreview = async () => {
    if (!audioRunning) {
      await ensureAudioStarted();
      setAudioSettings((s) => ({ ...s, muted: false }));
    } else {
      setAudioSettings((s) => ({ ...s, muted: !s.muted }));
    }
  };

  const handleToggleAudioRunning = async () => {
    if (audioRunning) {
      engine.stop();
      setAudioRunning(false);
    } else {
      await ensureAudioStarted();
    }
  };

  const handleUpdateStem = (key: keyof AudioStemMix, value: number) => {
    setAudioSettings((prev) => ({
      ...prev,
      stems: { ...prev.stems, [key]: value },
    }));
  };

  const buildSaveJsonString = useCallback((): string => {
    persistSave();
    const payload: SavedGameState = {
      version: 4,
      savedAt: new Date().toISOString(),
      party,
      playerPos,
      inventory,
      progress,
      accessibility,
      audio: audioSettings,
      log: log.slice(0, 25),
      activeWeirdling,
      weirdlingCollection,
      weirdlingInitSeen,
      adventureState: adventure,
      viewMode,
    };
    return JSON.stringify(payload, null, 2);
  }, [
    persistSave,
    party,
    playerPos,
    inventory,
    progress,
    accessibility,
    audioSettings,
    log,
    activeWeirdling,
    weirdlingCollection,
    weirdlingInitSeen,
    adventure,
    viewMode,
  ]);

  const buildChronicleMarkdown = useCallback((): string => {
    const currentRoom = ADVENTURE_ROOMS[adventure.currentRoomId];
    const questChecklist = [
      { done: adventure.hasCranberryBadge, label: 'Gather Wild Cranberry Badge at Inveruglas Shore' },
      { done: adventure.ferryWinchRepairedByAdmin, label: 'Repair Seized Ferry Winch with Admin to reach Inveruglas Isle' },
      { done: adventure.hasCloudberryBadge, label: 'Harvest Cloudberry Badge on Inveruglas Isle' },
      { done: progress.hasMoonGlassLens, label: 'Earn Moon-Glass Lens from the Bothy Hearth / Standing Stone' },
      { done: adventure.islandVaultUnlocked, label: 'Unlock Island I Vow Vault Seal (Cranberry + Cloudberry + Motto)' },
      { done: progress.redcapOutcome !== 'none', label: 'Resolve the Border Redcap at Peel Tower Lookout' },
      { done: adventure.convergenceReached, label: 'Light Peel Tower Watch-Beacon with the Clockwork Astrolabe' },
    ];

    const lines: string[] = [
      "# MacFarlane's Lantern — Project & Expedition Chronicle",
      '',
      `- Exported: ${new Date().toISOString()}`,
      `- Current Location: ${currentRoom.name} (${currentRoom.gaelicName})`,
      `- Glen Clock: ${TIME_METADATA[effectiveTime].label}`,
      `- Lantern Oil: ${adventure.lanternOil}%`,
      `- Waystation Tier: ${adventure.waystationTier} / 3`,
      `- Unlocked Lore Entries: ${progress.unlockedLoreIds.length}`,
      `- Ouroboros Cycle: ${wakeMux.cycleNumber}`,
      '',
      '## Uncle Entity Triad Status',
      ...party.map(
        (m) =>
          `- **${m.name}** (${m.aspect}) — Level ${m.level} (${m.xp} XP), HP ${m.hp}/${m.maxHp}, Resolve ${m.resolve}/${m.maxResolve}`
      ),
      '',
      '## Quest Ledger Milestones',
      ...questChecklist.map((step) => `- [${step.done ? 'x' : ' '}] ${step.label}`),
      '',
      '## Traveler Pack Inventory',
      ...inventory
        .filter((i) => i.quantity > 0)
        .map((i) => `- **${i.name}** (x${i.quantity}): ${i.description}`),
      '',
      '## Recent Field Log Transcript',
      ...log.slice(0, 15).map((entry) => `- [${entry.timestamp}] **${entry.speaker}**: ${entry.text}`),
      '',
    ];

    return lines.join('\n');
  }, [adventure, effectiveTime, progress, wakeMux.cycleNumber, party, inventory, log]);

  const handleExportSave = () => {
    const raw = buildSaveJsonString();
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'macfarlanes-lantern-save.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSave = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as SavedGameState;
      if (!parsed || !Array.isArray(parsed.party) || !parsed.progress) return false;
      const mergedProg = { ...INITIAL_PROGRESS, ...parsed.progress };
      const mergedA11y = { ...INITIAL_ACCESSIBILITY, ...(parsed.accessibility || {}) };
      const mergedAudio = { ...INITIAL_AUDIO_SETTINGS, ...(parsed.audio || {}) };
      setParty(parsed.party);
      setPlayerPos(parsed.playerPos || { x: 5, y: 6 });
      setInventory(parsed.inventory || INITIAL_INVENTORY);
      setProgress(mergedProg);
      setAccessibility(mergedA11y);
      setAudioSettings(mergedAudio);
      if (Array.isArray(parsed.log)) setLog(parsed.log);
      setActiveWeirdling(parsed.activeWeirdling ?? null);
      setWeirdlingCollection(parsed.weirdlingCollection ?? []);
      setWeirdlingInitSeen(parsed.weirdlingInitSeen ?? false);
      setAdventure({
        ...INITIAL_ADVENTURE_STATE,
        ...(parsed.adventureState || {}),
        resolvedTriPathIds: Array.isArray(parsed.adventureState?.resolvedTriPathIds)
          ? parsed.adventureState.resolvedTriPathIds
          : [],
      });
      setViewMode(parsed.viewMode ?? 'shadowgate');
      const nextSave: SavedGameState = {
        ...parsed,
        progress: mergedProg,
        accessibility: mergedA11y,
        audio: mergedAudio,
      };
      const serialized = JSON.stringify(nextSave);
      window.localStorage.setItem(SAVE_STORAGE_KEY, serialized);
      void writeOfflineSaveBackup(SAVE_STORAGE_KEY, serialized);
      setSavedSnapshot(nextSave);
      return true;
    } catch {
      return false;
    }
  };

  const handleResetSlice = () => {
    window.localStorage.removeItem(SAVE_STORAGE_KEY);
    void clearOfflineSaveBackup(SAVE_STORAGE_KEY);
    setSavedSnapshot(null);
    setParty(INITIAL_PARTY);
    setPlayerPos({ x: 2, y: 9 });
    setInventory(INITIAL_INVENTORY);
    setProgress(INITIAL_PROGRESS);
    setAdventure(INITIAL_ADVENTURE_STATE);
    setViewMode('shadowgate');
    setWakeMux(INITIAL_WAKE_MUX_STATE);
    setActiveWeirdling(null);
    setWeirdlingCollection([]);
    setWeirdlingInitSeen(false);
    setEncounter(null);
    setA11yOpen(false);
    setScreen('title');
  };

  // Wake-Mux Track 01 HCE Load Shedding toggle (calms decorative motion while keeping full game & accessibility locked)
  const handleToggleLoadShedding = () => {
    setWakeMux((prev) => ({
      ...prev,
      loadSheddingActive: !prev.loadSheddingActive,
    }));
  };

  // Wake-Mux Thunderword Circuit Breaker & Osgood-Rupert Air-Gap (flushes volatile state to DLQ, snaps triad to Hearth safely with G=1)
  const handleTriggerThunderword = async (reason: string) => {
    await ensureAudioStarted();
    engine.playSfx('thunderword_reset');
    engine.setRedcapCalmFactor(0);
    setWakeMux((prev) => triggerThunderwordReset(prev, reason));
    setEncounter(null);
    setScreen('explore');
    setLoreOpen(false);
    const hearthPos = progress.bothyRestored ? { x: 9, y: 6 } : { x: 5, y: 6 };
    setPlayerPos(hearthPos);
    setParty((prev) =>
      prev.map((m) => ({
        ...m,
        hp: Math.max(m.hp, Math.round(m.maxHp * 0.75)),
        statusLabel: 'Grounded (G=1)',
      }))
    );
    setLog((prev) => [
      makeLog(
        'Osgood-Rupert Failsafe',
        `100-letter Highland Thunderword cleared volatile state (${reason}) to the Dead-Letter Queue in 12.4 ms. Triad safely re-anchored at ${
          progress.bothyRestored ? 'Waystation Hearth' : 'Sunken Drove Road'
        } with all Lore & XP intact.`,
        'narration'
      ),
      ...prev,
    ].slice(0, 40));
  };

  // Viconian Ouroboros Loop (Recorso -> Riverrun): loops Glen Sloy cleanly from Full Moon to Dawn while keeping Lore, XP, and Sanctuary!
  const handleAdvanceOuroboros = async () => {
    await ensureAudioStarted();
    engine.playSfx('lantern_dial');
    setWakeMux((prev) => advanceOuroborosCycle(prev));
    setAccessibility((prev) => ({ ...prev, timeSyncMode: 'manual', manualTime: 'dawn' }));
    setEncounter(null);
    setScreen('explore');
    setLoreOpen(false);
    setPlayerPos({ x: 5, y: 6 });
    setParty((prev) =>
      prev.map((m) => ({ ...m, hp: m.maxHp, resolve: m.maxResolve, statusLabel: 'Renewed' }))
    );
    setProgress((prev) => ({
      ...prev,
      redcapOutcome: 'none',
      sliceComplete: false,
    }));
    setLog((prev) => [
      makeLog(
        'Ouroboros Riverrun',
        `Cycle ${wakeMux.cycleNumber + 1} begins at Highland Dawn ("…a long the riverrun"). All Lore Ledger entries, XP, Level, Moon-Glass Lens, and Waystation warmth carry forward as the valley renews.`,
        'lore'
      ),
      ...prev,
    ].slice(0, 40));
  };

  // --- RENDER ---

  if (screen === 'title') {
    return (
      <>
        <div ref={backgroundRef} aria-hidden={anyModalOpen || undefined}>
          <TitleScreen
            hasSavedGame={Boolean(savedSnapshot)}
            accessibility={accessibility}
            audioSettings={audioSettings}
            effectiveTime={effectiveTime}
            audioActive={audioRunning}
            onStartNew={handleStartNew}
            onContinue={handleContinue}
            onToggleAudioPreview={handleToggleAudioPreview}
            onOpenSoundscape={async () => {
              await ensureAudioStarted();
              setSoundscapeOpen(true);
            }}
            onOpenDriveVault={() => setDriveVaultOpen(true)}
            onUpdateAccessibility={(patch) =>
              setAccessibility((prev) => ({ ...prev, ...patch }))
            }
            onUpdateAudio={(patch) => setAudioSettings((prev) => ({ ...prev, ...patch }))}
          />
        </div>

        <SoundscapePanel
          isOpen={soundscapeOpen}
          engine={engine}
          settings={audioSettings}
          currentStage={audioStage}
          currentTime={effectiveTime}
          reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
          alpRiverPulseActive={wakeMux.alpRiverPulseActive}
          onToggleAlpRiverPulse={() =>
            setWakeMux((prev) => ({ ...prev, alpRiverPulseActive: !prev.alpRiverPulseActive }))
          }
          onClose={() => setSoundscapeOpen(false)}
          onUpdateSettings={(patch) => setAudioSettings((prev) => ({ ...prev, ...patch }))}
          onUpdateStem={handleUpdateStem}
          onAuditionStage={async (st) => {
            await ensureAudioStarted();
            setAudioStage(st);
          }}
          onAuditionTime={async (tod) => {
            await ensureAudioStarted();
            setAccessibility((prev) => ({ ...prev, timeSyncMode: 'manual', manualTime: tod }));
          }}
          onToggleAudioRunning={handleToggleAudioRunning}
          audioRunning={audioRunning}
        />

        <DriveProjectVaultModal
          isOpen={driveVaultOpen}
          onClose={() => setDriveVaultOpen(false)}
          onGetSaveJson={buildSaveJsonString}
          onGetChronicleMarkdown={buildChronicleMarkdown}
          onImportSaveJson={handleImportSave}
        />
      </>
    );
  }

  if (screen === 'prologue') {
    return (
      <PrologueSequence
        reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
        onAdvanceAudioCue={handlePrologueAudioCue}
        onComplete={handleCompletePrologue}
      />
    );
  }

  return (
    <>
      <div
        ref={backgroundRef}
        aria-hidden={anyModalOpen || undefined}
        className="min-h-dvh flex flex-col theme-canvas"
      >
        {/* Persistent WCAG Skip Link */}
        <a
          href="#command-deck"
          onClick={(e) => {
            e.preventDefault();
            commandsHeadingRef.current?.focus();
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 px-4 py-3 rounded-lg theme-btn-primary"
        >
          Skip to Commands &amp; Landmark Menu
        </a>

        {/* Clean Wrap-Safe Top Bar (Zero horizontal scroll trap at 200% zoom) */}
        <header className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setScreen('title')}
              className="min-touch px-1 font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] text-left cursor-pointer"
            >
              MacFarlane&apos;s Lantern
            </button>

            <nav aria-label="Primary game sections" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <button
                type="button"
                onClick={() => setLoreOpen(true)}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
              >
                Lore &amp; Codex ({progress.unlockedLoreIds.length})
              </button>
              <button
                type="button"
                onClick={async () => {
                  await ensureAudioStarted();
                  setCraftingOpen(true);
                }}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
              >
                Waystation &amp; ANA
              </button>
              <button
                type="button"
                onClick={async () => {
                  await ensureAudioStarted();
                  setPropClosetOpen(true);
                }}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prop Closet</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPack((v) => !v)}
                aria-expanded={showPack}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
              >
                Pack ({inventory.length})
              </button>
              <button
                type="button"
                onClick={() => setA11yOpen(true)}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
              >
                Accessibility
              </button>
              <button
                type="button"
                onClick={() => setDriveVaultOpen(true)}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HardDrive className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Drive Vault</span>
              </button>
              <button
                type="button"
                onClick={handleToggleAudioPreview}
                aria-pressed={!audioSettings.muted && audioRunning}
                className="min-touch px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                {audioSettings.muted || !audioRunning ? (
                  <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{audioSettings.muted || !audioRunning ? 'Audio Off' : 'Audio On'}</span>
              </button>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await ensureAudioStarted();
                  setSoundscapeOpen(true);
                }}
                className="min-touch px-4 py-2 rounded-lg theme-btn-primary text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Soundscape</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Adaptive Multi-Pane Game Workspace */}
        <main
          id="main-content"
          className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* LEFT PANE */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {(progress.sliceComplete || adventure.convergenceReached) && screen === 'explore' && (
              <section
                aria-label="Grand Convergence complete"
                className="theme-surface-elevated rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 border-[var(--accent-primary)]"
              >
                <div>
                  <h2 className="font-display text-xl font-bold">
                    {adventure.convergenceReached
                      ? `Grand Convergence Complete · Cycle ${wakeMux.cycleNumber}`
                      : `Peel Tower Lookout Cleared · Cycle ${wakeMux.cycleNumber}`}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    {adventure.convergenceReached
                      ? 'Island I Vow unlocked, the Sovereign Pilot’s Clockwork Astrolabe lit the Peel Tower Watch-Beacon, and the May 2025 vigil holds steady. Keep roaming, loop into Dawn via Riverrun, or view the Art Chronicle.'
                      : 'The Border Redcap has yielded! Unlock Island I Vow’s Cranberry & Cloudberry Vault for the Sovereign Pilot’s Astrolabe to trigger the Grand Convergence Finale—or loop cleanly into Dawn.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleAdvanceOuroboros}
                    className="min-touch px-4 py-2.5 rounded-lg theme-btn-primary text-sm cursor-pointer"
                  >
                    Next Cycle (Riverrun)
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('title')}
                    className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm cursor-pointer"
                  >
                    Return to Title
                  </button>
                </div>
              </section>
            )}

          {screen === 'encounter' && encounter ? (
            <EncounterPanel
              encounter={encounter}
              party={party}
              progress={progress}
              activeWeirdling={activeWeirdling}
              onBrunaidhAction={handleBrunaidhAction}
              onRedcapAction={handleRedcapAction}
              onWeirdlingAssist={handleWeirdlingAssist}
              onFinishRedcap={handleFinishRedcap}
              onTriPathAction={handleTriPathAction}
              onFinishTriPath={handleFinishTriPath}
              onThunderwordDisengage={() =>
                handleTriggerThunderword('Disengaged safely from Highland encounter')
              }
            />
          ) : viewMode === 'shadowgate' ? (
            <div className="flex flex-col gap-4">
              <ShadowgateViewport
                adventure={adventure}
                progress={progress}
                party={party}
                inventory={inventory}
                activeChar={activeChar}
                timeOfDay={effectiveTime}
                reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
                onSelectChar={(id) => handleShiftFocalObserver(id)}
                onExecuteAction={handleExecuteShadowgateAction}
                onTravelExit={handleTravelAdventureExit}
                onRefillLanternWithFlask={handleRefillLanternWithFlask}
                onSwitchToIsometric={() => setViewMode('isometric')}
                onOpenReplayPrologue={() => setScreen('prologue')}
              />

              {/* Persistent Lantern Dial & Live Audio Captions directly beneath Shadowgate Viewport */}
              <section className="theme-surface rounded-xl p-4 flex flex-col gap-3">
                {audioSettings.captionsEnabled && (
                  <div
                    aria-live="polite"
                    className="theme-surface-elevated rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-mono-tabular text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>{liveCaption}</span>
                    <button
                      type="button"
                      onClick={() => engine.playSfx('malow_segue')}
                      className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary font-sans text-xs font-semibold cursor-pointer"
                    >
                      Play Segue
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
                    <SunMoon className="w-4 h-4" aria-hidden="true" />
                    MacFarlane&apos;s Lantern Dial{' '}
                    {progress.hasMoonGlassLens
                      ? '(Moon-Glass Lens Fitted — Shift to Dusk / Night / Full Moon to part North Ridge fog)'
                      : '(Accessibility Time-of-Day Shift)'}
                  </span>
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lantern Dial time of day">
                    {(['dawn', 'day', 'dusk', 'night', 'full_moon'] as TimeOfDay[]).map((tod) => (
                      <button
                        key={tod}
                        type="button"
                        onClick={async () => {
                          await ensureAudioStarted();
                          engine.playSfx('lantern_dial');
                          setAccessibility((prev) => ({
                            ...prev,
                            timeSyncMode: 'manual',
                            manualTime: tod,
                          }));
                          appendLog(
                            'Lantern Dial',
                            `MacFarlane’s Lantern shifts the Highlands to ${TIME_METADATA[tod].label}. ${
                              progress.hasMoonGlassLens &&
                              (tod === 'dusk' || tod === 'night' || tod === 'full_moon')
                                ? 'The Moon-Glass Lens parts the northern fog at Glen Sloy!'
                                : TIME_METADATA[tod].shortMood
                            }`,
                            'narration'
                          );
                        }}
                        aria-pressed={effectiveTime === tod}
                        className={`min-touch px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                          effectiveTime === tod ? 'theme-btn-primary' : 'theme-btn-secondary'
                        }`}
                      >
                        {tod === 'full_moon' ? (
                          <span className="inline-flex items-center gap-1">
                            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                            Full Moon
                          </span>
                        ) : (
                          TIME_METADATA[tod].label
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          ) : (
            <section aria-labelledby="glen-map-heading" className="theme-surface rounded-xl p-4 sm:p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h1 id="glen-map-heading" className="font-display text-2xl font-bold">
                    Glen Sloy · {STAGE_METADATA[audioStage].label}
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {TIME_METADATA[effectiveTime].label} · {bleedState.label} · Grid ({playerPos.x},{' '}
                    {playerPos.y})
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('shadowgate')}
                    className="min-touch px-3.5 py-2 rounded-lg theme-btn-primary text-xs cursor-pointer"
                  >
                    Shadowgate Room View
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAccessibility((prev) => ({ ...prev, collapseMap: !prev.collapseMap }))
                    }
                    aria-pressed={accessibility.collapseMap}
                    className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs cursor-pointer"
                  >
                    {accessibility.collapseMap ? 'Show Isometric Map' : 'Collapse Map (Text-First)'}
                  </button>
                </div>
              </div>

              {/* Focal Observer / Entity Shifter Strip (Governs Quantum Observer, Liquid Physics & Bleed) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Active Focal Observer">
                  <span className="text-xs font-semibold text-[var(--text-muted)] mr-1 inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Lead Sight:
                  </span>
                  {OBSERVER_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleShiftFocalObserver(opt.id)}
                      aria-pressed={progress.focalObserver === opt.id}
                      className={`min-touch px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        progress.focalObserver === opt.id
                          ? 'theme-btn-primary'
                          : 'theme-btn-secondary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {(progress.bothyRestored || progress.hasRowanSprig) && (
                  <button
                    type="button"
                    onClick={handleToggleSunflowerSanctuary}
                    aria-pressed={progress.sunflowerSanctuaryActive}
                    className={`min-touch px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      progress.sunflowerSanctuaryActive
                        ? 'theme-btn-primary'
                        : 'theme-btn-secondary'
                    }`}
                  >
                    <Flower2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {progress.sunflowerSanctuaryActive
                        ? 'Sunflower Sanctuary: On'
                        : 'Gladiator Fields Bloom'}
                    </span>
                  </button>
                )}
              </div>

              {!accessibility.collapseMap && (
                <IsometricGlenCanvas
                  playerPos={playerPos}
                  timeOfDay={effectiveTime}
                  progress={progress}
                  focalObserver={progress.focalObserver}
                  tonalGel={accessibility.tonalGel}
                  primeThrottled={accessibility.primeThrottled}
                  reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
                  activeWeirdling={activeWeirdling}
                  onTileTap={(pos) => tryMoveTo(pos)}
                />
              )}

              {/* Live Ambient Audio Captions Strip */}
              {audioSettings.captionsEnabled && (
                <div
                  aria-live="polite"
                  className="theme-surface-elevated rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-mono-tabular text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2"
                >
                  <span>{liveCaption}</span>
                  <button
                    type="button"
                    onClick={() => engine.playSfx('malow_segue')}
                    className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary font-sans text-xs font-semibold cursor-pointer"
                  >
                    Play Segue
                  </button>
                </div>
              )}

              {/* Contextual Landmark Action Bar */}
              {nearbyLandmark && (
                <div className="theme-surface-elevated rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">
                      Standing Beside Landmark
                    </p>
                    <h2 className="font-display text-lg font-bold">
                      {nearbyLandmark.id === 'bothy' && progress.bothyRestored
                        ? 'Restored Waystation Sanctuary'
                        : nearbyLandmark.id === 'ridge_gate' && isMoonReveal
                        ? 'Moonlit Fairy Road'
                        : nearbyLandmark.name}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {nearbyLandmark.id === 'cait_sith'
                        ? ritaState.caption
                        : isMoonReveal
                        ? nearbyLandmark.moonDescription
                        : nearbyLandmark.dayDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleInteractLandmark(nearbyLandmark)}
                      className="min-touch px-5 py-3 rounded-lg theme-btn-primary text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {nearbyLandmark.id === 'bothy' && progress.brunaidhOutcome === 'none'
                          ? 'Repair & Light Hearth'
                          : nearbyLandmark.id === 'bothy' && progress.bothyRestored
                          ? 'Rest & Save at Hearth'
                          : nearbyLandmark.id === 'rowan_tree' && !progress.hasRowanSprig
                          ? 'Cut Rowan Sprig'
                          : nearbyLandmark.id === 'standing_stone' && !progress.readStandingStone
                          ? 'Decipher Stone'
                          : nearbyLandmark.id === 'peel_tower' && progress.redcapOutcome === 'none'
                          ? 'Approach Peel Tower'
                          : `Inspect ${nearbyLandmark.name}`}
                      </span>
                    </button>
                    {nearbyLandmark.id === 'bothy' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await ensureAudioStarted();
                          setPropClosetOpen(true);
                        }}
                        className="min-touch px-4 py-3 rounded-lg theme-btn-secondary text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Prop Closet (v7.1)</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Single-Tap Movement D-Pad + Lantern Dial Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    Single-Tap Movement (or Arrow / WASD Keys)
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => tryMoveTo({ x: playerPos.x, y: playerPos.y - 1 })}
                      aria-label="Walk North"
                      className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" aria-hidden="true" />
                      North
                    </button>
                    <button
                      type="button"
                      onClick={() => tryMoveTo({ x: playerPos.x, y: playerPos.y + 1 })}
                      aria-label="Walk South"
                      className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                      South
                    </button>
                    <button
                      type="button"
                      onClick={() => tryMoveTo({ x: playerPos.x - 1, y: playerPos.y })}
                      aria-label="Walk West"
                      className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      West
                    </button>
                    <button
                      type="button"
                      onClick={() => tryMoveTo({ x: playerPos.x + 1, y: playerPos.y })}
                      aria-label="Walk East"
                      className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      East
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
                    <SunMoon className="w-4 h-4" aria-hidden="true" />
                    Lantern Dial{' '}
                    {progress.hasMoonGlassLens
                      ? '(Moon-Glass Lens Fitted)'
                      : '(Accessibility Time Shift)'}
                  </span>
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lantern Dial time of day">
                    {(['dawn', 'day', 'dusk', 'night', 'full_moon'] as TimeOfDay[]).map((tod) => (
                      <button
                        key={tod}
                        type="button"
                        onClick={async () => {
                          await ensureAudioStarted();
                          engine.playSfx('lantern_dial');
                          setAccessibility((prev) => ({
                            ...prev,
                            timeSyncMode: 'manual',
                            manualTime: tod,
                          }));
                          appendLog(
                            'Lantern Dial',
                            `MacFarlane’s Lantern shifts Glen Sloy to ${TIME_METADATA[tod].label}. ${
                              progress.hasMoonGlassLens &&
                              (tod === 'dusk' || tod === 'night' || tod === 'full_moon')
                                ? 'The unnatural fog parts, revealing the silver Fairy Road and Sentinel Rita perched dry-pawed on the mossy gatepost!'
                                : TIME_METADATA[tod].shortMood
                            }`,
                            'narration'
                          );
                        }}
                        aria-pressed={effectiveTime === tod}
                        className={`min-touch px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                          effectiveTime === tod ? 'theme-btn-primary' : 'theme-btn-secondary'
                        }`}
                      >
                        {tod === 'full_moon' ? (
                          <span className="inline-flex items-center gap-1">
                            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                            Full Moon
                          </span>
                        ) : (
                          TIME_METADATA[tod].label
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {showPack && (
            <section aria-labelledby="pack-heading" className="theme-surface rounded-xl p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 id="pack-heading" className="font-display text-lg font-bold">
                  Traveler&apos;s Pack &amp; Key Artifacts
                </h2>
                <button
                  type="button"
                  onClick={() => setShowPack(false)}
                  className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs cursor-pointer"
                >
                  Hide Pack
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {inventory.map((item) => (
                  <div key={item.id} className="theme-surface-elevated rounded-lg p-3">
                    <div className="flex justify-between text-sm font-bold">
                      <span>{item.name}</span>
                      <span className="font-mono-tabular">×{item.quantity}</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT PANE */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Uncle Entity Triad Party Cards */}
          <section aria-labelledby="party-heading" className="theme-surface rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 id="party-heading" className="font-display text-lg font-bold">
                Uncle Entity Triad
              </h2>
              <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                Level {party[0].level} · {party[0].xp} XP
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {party.map((member, idx) => {
                const isTurn =
                  (encounter?.type === 'redcap' || encounter?.type === 'tri_path') &&
                  !encounter.resolved &&
                  encounter.activeMemberIndex === idx;
                const isLead = progress.focalObserver === member.id;
                const memberStatus =
                  member.id === 'prime' && accessibility.primeThrottled
                    ? 'Throttled (Calm)'
                    : isTurn
                    ? 'Active Turn'
                    : isLead
                    ? 'Focal Lead'
                    : member.statusLabel;

                return (
                  <div
                    key={member.id}
                    className={`theme-surface-elevated rounded-lg p-2.5 flex items-center gap-3 ${
                      isTurn || isLead ? 'ring-2 ring-[var(--accent-primary)]' : ''
                    }`}
                  >
                    <img
                      src={member.portrait}
                      alt={`${member.name}, ${member.aspect}`}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-md object-cover border border-[var(--border-subtle)] shrink-0 pixel-art"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <span className="font-bold text-sm text-[var(--text-primary)]">
                          {member.name}{' '}
                          <span className="font-normal text-xs text-[var(--text-muted)]">
                            · {member.aspect}
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-[var(--text-secondary)]">
                          {memberStatus}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-3 text-xs font-mono-tabular">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                          HP {member.hp}/{member.maxHp}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                          Resolve {member.resolve}/{member.maxResolve}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Assigned WRDLNKDN v7.1 Travelling Luggage Companion Row */}
              <div className="theme-surface-elevated rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 border border-[var(--border-subtle)]">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[var(--text-muted)] inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Travelling Luggage (WRDLNKDN v7.1)</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {activeWeirdling ? activeWeirdling.name : 'No Briefcase Companion Assigned'}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeWeirdling
                      ? activeWeirdling.boon.title
                      : 'Open the Waystation Prop Closet to forge a retro voxel briefcase.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await ensureAudioStarted();
                    setPropClosetOpen(true);
                  }}
                  className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold shrink-0 cursor-pointer"
                >
                  {activeWeirdling ? 'Tune Loadout' : 'Open Closet'}
                </button>
              </div>
            </div>
          </section>

          {/* Visual Communication Protocol Field Log (04_rendering_rules + 06_interaction_rules) */}
          <section
            aria-labelledby="log-heading"
            className="theme-surface rounded-xl p-4 flex flex-col gap-2.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="log-heading" className="font-display text-lg font-bold">
                Field Log &amp; Transcript
              </h2>
              {saveNotice && (
                <span role="status" className="text-xs font-semibold text-[var(--text-primary)]">
                  {saveNotice}
                </span>
              )}
            </div>

            <div
              aria-live="polite"
              aria-atomic="false"
              className="max-h-[24rem] overflow-y-auto flex flex-col gap-2 pr-1"
            >
              {log.slice(0, 12).map((entry, idx) => {
                const olderEntry = log[idx + 1] || null;
                const style = evaluateDialogueInteraction(
                  entry.speaker,
                  olderEntry?.speaker ?? null,
                  accessibility.primeThrottled
                );

                return (
                  <div
                    key={entry.id}
                    className={`theme-surface-elevated px-3 py-2 text-xs sm:text-sm border-2 ${style.borderRadiusClass}`}
                    style={{
                      borderColor: style.auraHex,
                      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.45)',
                    }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-0.5">
                      <span className={`font-bold text-[var(--text-primary)] ${style.fontClass}`}>
                        {entry.speaker}
                      </span>
                      {style.interactionLabel && (
                        <span className="text-[11px] font-mono-tabular text-[var(--text-muted)]">
                          {style.interactionLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-[var(--text-secondary)]">{entry.text}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Dual Navigation: Accessible Landmark Compass + Clan MacFarlane Quest Ledger (Shadowgate) */}
          {screen === 'explore' && viewMode === 'shadowgate' && (
            <>
              <AccessibleLandmarkCompass
                headingRef={commandsHeadingRef}
                adventure={adventure}
                progress={progress}
                timeOfDay={effectiveTime}
                onTravelExit={handleTravelAdventureExit}
                onFastTravelRoom={handleFastTravelRoom}
                onOpenCrafting={() => setCraftingOpen(true)}
              />

              <section
                aria-labelledby="clan-quest-heading"
                className="theme-surface rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    id="clan-quest-heading"
                    className="font-display text-lg font-bold inline-flex items-center gap-2"
                  >
                    <Compass className="w-5 h-5" aria-hidden="true" />
                    Clan MacFarlane Quest Ledger
                  </h2>
                  <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                    Hoc Tuemur
                  </span>
                </div>

              <ul className="flex flex-col gap-2 text-xs sm:text-sm">
                {[
                  {
                    done: adventure.hasCranberryBadge,
                    label: 'Gather Wild Cranberry Badge (Muileag) at Inveruglas Shore',
                  },
                  {
                    done: adventure.hasCloudberryBadge,
                    label: 'Bridge Cloudberry Moor & gather Golden Cloudberry (Oighreag)',
                  },
                  {
                    done: adventure.ferryWinchRepairedByAdmin,
                    label: 'Repair Inveruglas Ferry Winch (Prime frees pin → Admin patches ratchet)',
                  },
                  {
                    done: adventure.hasSilverMoonKey,
                    label: 'Sail to Inveruglas Isle Castle & recover the Silver Moon-Key',
                  },
                  {
                    done: adventure.hasSovereignAstrolabe,
                    label: 'Unlock Island I Vow Double-Seal Vault for the Sovereign Pilot’s Astrolabe',
                  },
                  {
                    done: progress.hasMoonGlassLens,
                    label: 'Befriend the Brùnaidh in Stone Bothy for the Moon-Glass Lens',
                  },
                  {
                    done: adventure.convergenceReached,
                    label: 'Ward the Border Redcap & light the Peel Tower Convergence Beacon',
                  },
                ].map((step) => (
                  <li
                    key={step.label}
                    className={`theme-surface-elevated rounded-lg px-3 py-2 flex items-start gap-2.5 ${
                      step.done ? 'opacity-80' : ''
                    }`}
                  >
                    <span
                      className="font-mono-tabular font-bold shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    >
                      {step.done ? '[✓]' : '[ ]'}
                    </span>
                    <span className={step.done ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}>
                      <span className="sr-only">{step.done ? 'Completed: ' : 'Pending: '}</span>
                      {step.label}
                    </span>
                  </li>
                ))}
              </ul>
              </section>
            </>
          )}

          {screen === 'explore' && viewMode === 'isometric' && (
            <section
              id="command-deck"
              aria-labelledby="landmarks-heading"
              className="theme-surface rounded-xl p-4 flex flex-col gap-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="landmarks-heading"
                  ref={commandsHeadingRef}
                  tabIndex={-1}
                  className="font-display text-lg font-bold inline-flex items-center gap-2"
                >
                  <Compass className="w-5 h-5" aria-hidden="true" />
                  Area &amp; Landmark Menu
                </h2>
                <span className="text-xs text-[var(--text-muted)]">Single-tap travel</span>
              </div>

              <div className="flex flex-col gap-2">
                {GLEN_LANDMARKS.filter((lm) => lm.id !== 'cait_sith' || ritaVisible).map((lm) => {
                  const dist = manhattan(playerPos, lm.pos);
                  const isHere = dist <= 1;
                  const label =
                    lm.id === 'bothy' && progress.bothyRestored
                      ? 'Waystation Sanctuary (Bothy)'
                      : lm.id === 'ridge_gate' && isMoonReveal
                      ? 'Moonlit Fairy Road'
                      : lm.name;
                  const statusNote =
                    lm.id === 'rowan_tree' && progress.hasRowanSprig
                      ? 'Rowan Sprig gathered'
                      : lm.id === 'standing_stone' && progress.readStandingStone
                      ? 'Inscriptions recorded'
                      : lm.id === 'bothy' && progress.bothyRestored
                      ? 'Rest & Save available'
                      : lm.id === 'cait_sith'
                      ? `${ritaState.title} · Dry paws only`
                      : lm.id === 'peel_tower' && progress.redcapOutcome !== 'none'
                      ? 'Lookout clear'
                      : lm.id === 'peel_tower' && !isMoonReveal
                      ? 'Blocked by unnatural fog'
                      : lm.shortDirection;

                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => handleInteractLandmark(lm)}
                      className={`min-touch px-3.5 py-2.5 rounded-lg text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                        isHere ? 'theme-btn-primary' : 'theme-btn-secondary'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold inline-flex items-start gap-1.5">
                          {lm.id === 'bothy' && progress.bothyRestored ? (
                            <Flame className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                          ) : lm.id === 'standing_stone' ? (
                            <BookOpen className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{label}</span>
                        </div>
                        <p className={`text-xs ${isHere ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
                          {statusNote}
                        </p>
                      </div>
                      <span className="text-xs font-mono-tabular shrink-0">
                        {isHere ? 'Interact' : `${dist} paces`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>

      {/* Modals rendered outside background inert wrapper so TalkBack & keyboard focus stay cleanly inside open dialogs */}
      <SoundscapePanel
        isOpen={soundscapeOpen}
        engine={engine}
        settings={audioSettings}
        currentStage={audioStage}
        currentTime={effectiveTime}
        reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
        alpRiverPulseActive={wakeMux.alpRiverPulseActive}
        onToggleAlpRiverPulse={() =>
          setWakeMux((prev) => ({ ...prev, alpRiverPulseActive: !prev.alpRiverPulseActive }))
        }
        onClose={() => setSoundscapeOpen(false)}
        onUpdateSettings={(patch) => setAudioSettings((prev) => ({ ...prev, ...patch }))}
        onUpdateStem={handleUpdateStem}
        onAuditionStage={async (st) => {
          await ensureAudioStarted();
          setAudioStage(st);
        }}
        onAuditionTime={async (tod) => {
          await ensureAudioStarted();
          setAccessibility((prev) => ({ ...prev, timeSyncMode: 'manual', manualTime: tod }));
        }}
        onToggleAudioRunning={handleToggleAudioRunning}
        audioRunning={audioRunning}
      />

      <LoreLedgerModal
        isOpen={loreOpen}
        unlockedIds={progress.unlockedLoreIds}
        focalObserver={progress.focalObserver}
        cassieCoatPinkPct={progress.cassieCoatPinkPct}
        wakeMux={wakeMux}
        onToggleLoadShedding={handleToggleLoadShedding}
        onTriggerThunderword={handleTriggerThunderword}
        onAdvanceOuroboros={handleAdvanceOuroboros}
        onClose={() => setLoreOpen(false)}
      />

      <AccessibilityModal
        isOpen={a11yOpen}
        accessibility={accessibility}
        audioSettings={audioSettings}
        effectiveTime={effectiveTime}
        playerPos={playerPos}
        focalObserver={progress.focalObserver}
        onClose={() => setA11yOpen(false)}
        onUpdateAccessibility={(patch) =>
          setAccessibility((prev) => ({ ...prev, ...patch }))
        }
        onUpdateAudio={(patch) => setAudioSettings((prev) => ({ ...prev, ...patch }))}
        onExportSave={handleExportSave}
        onImportSave={handleImportSave}
        onResetSlice={handleResetSlice}
      />

      <WeirdlingFactoryModal
        isOpen={propClosetOpen}
        timeOfDay={effectiveTime}
        focalObserver={progress.focalObserver}
        reducedMotion={accessibility.reducedMotion || wakeMux.loadSheddingActive}
        activeWeirdling={activeWeirdling}
        collection={weirdlingCollection}
        hasSeenInit={weirdlingInitSeen}
        onMarkInitSeen={() => setWeirdlingInitSeen(true)}
        onFabricateComplete={handleFabricateWeirdling}
        onAssignWeirdling={handleAssignWeirdling}
        onSaveToShelf={handleSaveWeirdlingToShelf}
        onDeleteFromShelf={handleDeleteWeirdlingFromShelf}
        onClose={() => setPropClosetOpen(false)}
      />

      <WaystationCraftingModal
        isOpen={craftingOpen}
        adventure={adventure}
        progress={progress}
        onUpgradeWaystation={handleUpgradeWaystation}
        onCraftRecipe={handleCraftAnaRecipe}
        onClose={() => setCraftingOpen(false)}
      />

      <DriveProjectVaultModal
        isOpen={driveVaultOpen}
        onClose={() => setDriveVaultOpen(false)}
        onGetSaveJson={buildSaveJsonString}
        onGetChronicleMarkdown={buildChronicleMarkdown}
        onImportSaveJson={handleImportSave}
      />
    </>
  );
}
