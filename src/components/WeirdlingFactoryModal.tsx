import React, { useRef, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Download,
  Hammer,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { FocalObserverId } from '../engine/clockworkRulesEngine';
import {
  BODY_SLOT_OPTIONS,
  BodySlotId,
  CHASSIS_FINISH_META,
  ChassisFinishId,
  deriveWeirdlingBoon,
  fabricateWeirdlingFromPrompt,
  HAND_ITEM_OPTIONS,
  HandItemId,
  HEAD_SLOT_OPTIONS,
  HeadSlotId,
  HIGHLAND_STARTER_VIBES,
  UNCLE_ENTITY_INIT_GREETING,
  WeirdlingSpec,
  WRDLNKDN_BOOT_LINES,
} from '../engine/wrdlnkdnEngine';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { TimeOfDay } from '../types/game';
import { WeirdlingVoxelCanvas } from './WeirdlingVoxelCanvas';

interface WeirdlingFactoryModalProps {
  isOpen: boolean;
  timeOfDay: TimeOfDay;
  focalObserver: FocalObserverId;
  reducedMotion: boolean;
  activeWeirdling: WeirdlingSpec | null;
  collection: WeirdlingSpec[];
  hasSeenInit: boolean;
  onMarkInitSeen: () => void;
  onFabricateComplete: (spec: WeirdlingSpec) => void;
  onAssignWeirdling: (spec: WeirdlingSpec | null) => void;
  onSaveToShelf: (spec: WeirdlingSpec) => void;
  onDeleteFromShelf: (id: string) => void;
  onClose: () => void;
}

export const WeirdlingFactoryModal: React.FC<WeirdlingFactoryModalProps> = ({
  isOpen,
  timeOfDay,
  focalObserver,
  reducedMotion,
  activeWeirdling,
  collection,
  hasSeenInit,
  onMarkInitSeen,
  onFabricateComplete,
  onAssignWeirdling,
  onSaveToShelf,
  onDeleteFromShelf,
  onClose,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeRef);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [promptInput, setPromptInput] = useState(
    activeWeirdling?.prompt || HIGHLAND_STARTER_VIBES[0].prompt
  );
  const [currentSpec, setCurrentSpec] = useState<WeirdlingSpec>(
    () =>
      activeWeirdling ||
      fabricateWeirdlingFromPrompt(HIGHLAND_STARTER_VIBES[0].prompt, {
        timeOfDay,
        focalObserver,
      })
  );
  const [showBootSequence, setShowBootSequence] = useState(!hasSeenInit);
  const [ignitionNotice, setIgnitionNotice] = useState<string>(currentSpec.statusLine);
  const [exportNotice, setExportNotice] = useState('');

  if (!isOpen) return null;

  const handleFabricate = (overridePrompt?: string) => {
    const nextPrompt = (overridePrompt ?? promptInput).trim();
    if (overridePrompt !== undefined) {
      setPromptInput(overridePrompt);
    }
    const forged = fabricateWeirdlingFromPrompt(nextPrompt, {
      timeOfDay,
      focalObserver,
    });
    setCurrentSpec(forged);
    setIgnitionNotice(forged.statusLine);
    if (showBootSequence) {
      setShowBootSequence(false);
      onMarkInitSeen();
    }
    onFabricateComplete(forged);
  };

  const handleUpdateLoadout = (
    patch: Partial<{
      chassisFinish: ChassisFinishId;
      headSlot: HeadSlotId;
      bodySlot: BodySlotId;
      leftHand: HandItemId;
      rightHand: HandItemId;
    }>
  ) => {
    setCurrentSpec((prev) => {
      const nextFinish = patch.chassisFinish ?? prev.chassisFinish;
      const nextLeft = patch.leftHand ?? prev.leftHand;
      const nextRight = patch.rightHand ?? prev.rightHand;
      const finishMeta = CHASSIS_FINISH_META[nextFinish];
      const updated: WeirdlingSpec = {
        ...prev,
        ...patch,
        antennaGlowHex: finishMeta.antennaHex,
        vibrationFringeHex: finishMeta.fringeHex,
        boon: deriveWeirdlingBoon(nextLeft, nextRight, prev.whimsyTier),
      };
      setIgnitionNotice('Loadout slot locked · Surface Lock Stage Right intact.');
      return updated;
    });
  };

  const handleExportPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentSpec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-v7-1.png`;
    a.click();
    setExportNotice('Exported crisp retro voxel PNG offline.');
    window.setTimeout(() => setExportNotice(''), 3500);
  };

  const isAssigned = activeWeirdling?.id === currentSpec.id;
  const isSavedOnShelf = collection.some((w) => w.id === currentSpec.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wrdlnkdn-title"
      aria-describedby="wrdlnkdn-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-6 overflow-y-auto"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="theme-surface w-full max-w-5xl rounded-xl p-4 sm:p-6 flex flex-col gap-5 max-h-[92dvh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="min-w-0 flex-1">
            <h2
              id="wrdlnkdn-title"
              className="font-display text-2xl sm:text-3xl font-bold inline-flex items-center gap-2.5"
            >
              <Briefcase className="w-6 h-6 shrink-0" aria-hidden="true" />
              Waystation Prop Closet · WRDLNKDN Architect v7.1
            </h2>
            <p id="wrdlnkdn-desc" className="text-sm text-[var(--text-secondary)] mt-1">
              Uncle Entity&apos;s Highland Weirdling Factory (The Loadout Patch) — forge offline Retro Voxel Briefcase companions that walk Glen Sloy alongside the triad.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close Waystation Prop Closet"
            className="min-touch px-3.5 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5 shrink-0" aria-hidden="true" />
            Close
          </button>
        </div>

        {/* Init-Handshake Sequence (First Turn / Replayable) */}
        {showBootSequence && (
          <section
            aria-label="WRDLNKDN Architect v7.1 System Boot"
            className="theme-surface-elevated rounded-lg p-4 border border-[var(--accent-primary)] flex flex-col gap-2"
          >
            <div className="font-mono-tabular text-xs text-[var(--text-muted)] space-y-0.5">
              {WRDLNKDN_BOOT_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed mt-1">
              <strong>UNCLE ENTITY:</strong> &ldquo;{UNCLE_ENTITY_INIT_GREETING}&rdquo;
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowBootSequence(false);
                  onMarkInitSeen();
                }}
                className="min-touch px-4 py-2 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
              >
                Acknowledge Prop Closet Handshake
              </button>
            </div>
          </section>
        )}

        {/* Two-Column Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Live Retro 3D Voxel Stage & Companion Actions */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold">{currentSpec.name}</h3>
              <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                2:1 Chassis · Stage Right · Solo Void
              </span>
            </div>

            <WeirdlingVoxelCanvas
              spec={currentSpec}
              reducedMotion={reducedMotion}
              canvasRef={canvasRef}
            />

            {/* Verified Execution Status & Uncle Entity Persona Commentary */}
            <div
              aria-live="polite"
              className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-2 text-xs sm:text-sm"
            >
              <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
                STATUS: {ignitionNotice}
              </p>
              <p className="text-[var(--text-primary)] leading-relaxed">
                <strong>Uncle Entity (Junkyard Wizard):</strong> {currentSpec.uncleEntityLine}
              </p>

              {currentSpec.speciesOverrideNote && (
                <p className="text-xs text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
                  {currentSpec.speciesOverrideNote}
                </p>
              )}

              {currentSpec.whimsyNotes.map((note) => (
                <p
                  key={note}
                  className="text-xs font-semibold text-[var(--text-primary)] inline-flex items-start gap-1.5 pt-1 border-t border-[var(--border-subtle)]"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{note}</span>
                </p>
              ))}
            </div>

            {/* Highland Travelling Luggage Boon */}
            <div className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                Travelling Luggage Encounter Boon (1× per Peel Tower Battle)
              </span>
              <span className="font-bold text-sm text-[var(--text-primary)]">
                {currentSpec.boon.title}
              </span>
              <p className="text-xs text-[var(--text-secondary)]">
                {currentSpec.boon.effectText}
              </p>
            </div>

            {/* Single-Tap Party & Export Actions */}
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onAssignWeirdling(isAssigned ? null : currentSpec)}
                className="min-touch flex-1 px-4 py-2.5 rounded-lg theme-btn-primary text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                {isAssigned ? 'Unassign from Party' : 'Assign as Travelling Luggage'}
              </button>

              <button
                type="button"
                disabled={isSavedOnShelf}
                onClick={() => onSaveToShelf(currentSpec)}
                className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm disabled:opacity-55 cursor-pointer"
              >
                {isSavedOnShelf ? 'On Prop Shelf' : 'Save to Shelf'}
              </button>

              <button
                type="button"
                onClick={handleExportPng}
                className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                PNG
              </button>
            </div>

            {exportNotice && (
              <p role="status" className="text-xs font-semibold text-[var(--text-primary)]">
                {exportNotice}
              </p>
            )}
          </div>

          {/* RIGHT COLUMN: Prompt Fabricator + Munchkin Loadout Slots + Saved Shelf */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Prompt Fabricator */}
            <section
              aria-labelledby="fabricator-heading"
              className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id="fabricator-heading" className="font-display text-lg font-bold">
                  1. Bring a Vibe, Trade, or Character
                </h3>
                {!showBootSequence && (
                  <button
                    type="button"
                    onClick={() => setShowBootSequence(true)}
                    className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
                  >
                    Replay Boot
                  </button>
                )}
              </div>

              <label htmlFor="weirdling-vibe-input" className="sr-only">
                Describe a Highland vibe, trade, or character to translate into a retro voxel briefcase
              </label>
              <textarea
                id="weirdling-vibe-input"
                rows={2}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="e.g., A cheerful Highland peat-keeper piper carrying a storm lantern and oatcake tin..."
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
              />

              <button
                type="button"
                onClick={() => handleFabricate()}
                className="min-touch px-5 py-2.5 rounded-lg theme-btn-primary text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Hammer className="w-4 h-4 shrink-0" aria-hidden="true" />
                Fabricate Retro Voxel Briefcase
              </button>

              <div className="pt-1 flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  Single-Tap Highland Prop Closet Presets (Test Species Override &amp; Osgood-Rupert)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {HIGHLAND_STARTER_VIBES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleFabricate(preset.prompt)}
                      className="min-touch px-3 py-2 rounded-lg theme-btn-secondary text-left text-xs font-semibold cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Munchkin Loadout Slots */}
            <section
              aria-labelledby="loadout-slots-heading"
              className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-3"
            >
              <h3 id="loadout-slots-heading" className="font-display text-lg font-bold">
                2. Munchkin Loadout Slots (v7.1 Hardware Lock)
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Source Brown (#5D4037) handle, oversized stompers, and twin glowing antennae (poking through hats) remain permanently locked.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <span>Chassis Finish</span>
                  <select
                    value={currentSpec.chassisFinish}
                    onChange={(e) =>
                      handleUpdateLoadout({ chassisFinish: e.target.value as ChassisFinishId })
                    }
                    className="min-touch rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    {(Object.keys(CHASSIS_FINISH_META) as ChassisFinishId[]).map((id) => (
                      <option key={id} value={id}>
                        {CHASSIS_FINISH_META[id].label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <span>Head Slot (Antennae Poke Through)</span>
                  <select
                    value={currentSpec.headSlot}
                    onChange={(e) =>
                      handleUpdateLoadout({ headSlot: e.target.value as HeadSlotId })
                    }
                    className="min-touch rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    {HEAD_SLOT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <span>Body Slot (Chassis Surface)</span>
                  <select
                    value={currentSpec.bodySlot}
                    onChange={(e) =>
                      handleUpdateLoadout({ bodySlot: e.target.value as BodySlotId })
                    }
                    className="min-touch rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    {BODY_SLOT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <span>Back Hand Stub (Left Slot)</span>
                  <select
                    value={currentSpec.leftHand}
                    onChange={(e) =>
                      handleUpdateLoadout({ leftHand: e.target.value as HandItemId })
                    }
                    className="min-touch rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    {HAND_ITEM_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-secondary)] sm:col-span-2">
                  <span>Forward Hand Stub (Right Slot · Stage Right)</span>
                  <select
                    value={currentSpec.rightHand}
                    onChange={(e) =>
                      handleUpdateLoadout({ rightHand: e.target.value as HandItemId })
                    }
                    className="min-touch rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    {HAND_ITEM_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </section>

            {/* Offline Prop Closet Shelf */}
            <section
              aria-labelledby="shelf-heading"
              className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 id="shelf-heading" className="font-display text-base font-bold inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Prop Closet Shelf ({collection.length} / 6 Offline)
                </h3>
              </div>

              {collection.length === 0 ? (
                <p className="text-xs text-[var(--text-secondary)]">
                  Save your favorite fabricated Weirdlings here so they persist offline across Glen Sloy cycles.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {collection.map((item) => {
                    const selected = activeWeirdling?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentSpec(item);
                            setPromptInput(item.prompt);
                            setIgnitionNotice(`Loaded ${item.name} from Prop Closet Shelf.`);
                          }}
                          className="min-touch flex-1 text-left cursor-pointer"
                        >
                          <div className="text-sm font-bold text-[var(--text-primary)]">
                            {item.name} {selected ? '· Travelling with Triad' : ''}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {CHASSIS_FINISH_META[item.chassisFinish].label} · {item.boon.title}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteFromShelf(item.id)}
                          aria-label={`Remove ${item.name} from Prop Closet Shelf`}
                          className="min-touch px-2.5 rounded-lg theme-btn-secondary cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
