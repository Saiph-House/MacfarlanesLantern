import React, { useRef, useState } from 'react';
import { X, Search, Lock, Zap, Cpu, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { LORE_ENTRIES } from '../data/glenSloyData';
import { CANONICAL_CHRONICLE_PLATES, ChroniclePlate } from '../data/macfarlaneWorld';
import {
  CHARACTER_MODULES,
  ENGINE_PATCH_HIGHLIGHTS,
  FocalObserverId,
  resolveQuantumObserverRita,
} from '../engine/clockworkRulesEngine';
import {
  HIGHLAND_THUNDERWORD_100,
  WakeMuxState,
  WakeTrackId,
} from '../engine/wakeMuxEngine';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';

interface LoreLedgerModalProps {
  isOpen: boolean;
  unlockedIds: string[];
  focalObserver: FocalObserverId;
  cassieCoatPinkPct: number;
  wakeMux: WakeMuxState;
  onToggleLoadShedding: () => void;
  onTriggerThunderword: (reason: string) => void;
  onAdvanceOuroboros: () => void;
  onClose: () => void;
}

const TRACK_ORDER: WakeTrackId[] = ['ALP', 'HCE', 'SHEM', 'SHAUN'];

export const LoreLedgerModal: React.FC<LoreLedgerModalProps> = ({
  isOpen,
  unlockedIds,
  focalObserver,
  cassieCoatPinkPct,
  wakeMux,
  onToggleLoadShedding,
  onTriggerThunderword,
  onAdvanceOuroboros,
  onClose,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'folklore' | 'chronicle' | 'clockwork' | 'wakemux'>('folklore');
  const [focusedPlate, setFocusedPlate] = useState<ChroniclePlate | null>(null);
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeRef);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const filteredLore = LORE_ENTRIES.filter((entry) => {
    if (!q) return true;
    const isUnlocked = unlockedIds.includes(entry.id);
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q) ||
      (isUnlocked &&
        (entry.body.toLowerCase().includes(q) || entry.fieldNote.toLowerCase().includes(q)))
    );
  });

  const filteredModules = CHARACTER_MODULES.filter((mod) => {
    if (!q) return true;
    return (
      mod.name.toLowerCase().includes(q) ||
      mod.alias.toLowerCase().includes(q) ||
      mod.role.toLowerCase().includes(q) ||
      mod.philosophy.toLowerCase().includes(q) ||
      mod.artifacts.some((a) => a.toLowerCase().includes(q))
    );
  });

  const filteredPlates = CANONICAL_CHRONICLE_PLATES.filter((plate) => {
    if (!q) return true;
    return (
      plate.title.toLowerCase().includes(q) ||
      plate.era.toLowerCase().includes(q) ||
      plate.category.toLowerCase().includes(q) ||
      plate.caption.toLowerCase().includes(q) ||
      plate.loreNote.toLowerCase().includes(q)
    );
  });

  const ritaState = resolveQuantumObserverRita(focalObserver);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lore-ledger-title"
      aria-describedby="lore-ledger-subtitle"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="theme-surface rounded-xl w-full max-w-4xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6 flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="min-w-0 flex-1">
            <h2 id="lore-ledger-title" className="font-display text-2xl sm:text-3xl font-bold">
              Sage&apos;s Lore Ledger &amp; Engine Codex
            </h2>
            <p id="lore-ledger-subtitle" className="text-sm text-[var(--text-secondary)] mt-1">
              {unlockedIds.length} of {LORE_ENTRIES.length} Highland entries · Ouroboros Cycle{' '}
              {wakeMux.cycleNumber} ({wakeMux.vicoEpoch}) · Custody G=1
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close Lore Ledger"
            className="min-touch px-4 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            Close
          </button>
        </div>

        {/* Clean Segmented Tabs (200% wrap-safe) */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Ledger sections">
          <button
            id="tab-folklore"
            type="button"
            role="tab"
            aria-selected={activeTab === 'folklore'}
            aria-controls="panel-folklore"
            onClick={() => setActiveTab('folklore')}
            className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold text-left cursor-pointer ${
              activeTab === 'folklore' ? 'theme-btn-primary' : 'theme-btn-secondary'
            }`}
          >
            Clan &amp; Folklore ({unlockedIds.length}/{LORE_ENTRIES.length})
          </button>
          <button
            id="tab-chronicle"
            type="button"
            role="tab"
            aria-selected={activeTab === 'chronicle'}
            aria-controls="panel-chronicle"
            onClick={() => setActiveTab('chronicle')}
            className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold text-left inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'chronicle' ? 'theme-btn-primary' : 'theme-btn-secondary'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            Art Chronicle ({CANONICAL_CHRONICLE_PLATES.length})
          </button>
          <button
            id="tab-clockwork"
            type="button"
            role="tab"
            aria-selected={activeTab === 'clockwork'}
            aria-controls="panel-clockwork"
            onClick={() => setActiveTab('clockwork')}
            className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold text-left cursor-pointer ${
              activeTab === 'clockwork' ? 'theme-btn-primary' : 'theme-btn-secondary'
            }`}
          >
            Clockwork Entities (V1–V9)
          </button>
          <button
            id="tab-wakemux"
            type="button"
            role="tab"
            aria-selected={activeTab === 'wakemux'}
            aria-controls="panel-wakemux"
            onClick={() => setActiveTab('wakemux')}
            className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold text-left cursor-pointer ${
              activeTab === 'wakemux' ? 'theme-btn-primary' : 'theme-btn-secondary'
            }`}
          >
            Wake-Mux Quad-Lane
          </button>
        </div>

        {activeTab !== 'wakemux' && (
          <div className="relative">
            <label htmlFor="lore-search" className="sr-only">
              Search Lore Ledger and Clockwork Codex
            </label>
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="lore-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Highland folklore, entities, artifacts, or engine laws..."
              className="w-full min-touch pl-10 pr-4 py-2.5 rounded-lg theme-surface-elevated text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>
        )}

        {activeTab === 'folklore' && (
          <div id="panel-folklore" role="tabpanel" aria-labelledby="tab-folklore" className="flex flex-col gap-4">
            {filteredLore.map((entry) => {
              const unlocked = unlockedIds.includes(entry.id);
              return (
                <article
                  key={entry.id}
                  className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">
                      {unlocked ? entry.title : 'Undiscovered Highland Record'}
                    </h3>
                    <span className="text-xs text-[var(--text-muted)]">
                      {entry.category} · {unlocked ? 'Recorded' : 'Explore Glen Sloy to unlock'}
                    </span>
                  </div>

                  {unlocked ? (
                    <>
                      <p className="text-sm text-[var(--text-secondary)]">{entry.body}</p>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] pt-2 border-t border-[var(--border-subtle)]">
                        {entry.fieldNote}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-[var(--text-muted)] inline-flex items-center gap-2">
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Inspect landmarks, parley with the Good Neighbours, or scan spirits in Glen Sloy to fill this page.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {activeTab === 'chronicle' && (
          <div id="panel-chronicle" role="tabpanel" aria-labelledby="tab-chronicle" className="flex flex-col gap-4">
            {focusedPlate && (
              <section className="theme-surface-elevated rounded-xl overflow-hidden border-2 border-[var(--accent-primary)]">
                <div className="relative bg-black flex items-center justify-center max-h-[380px] overflow-hidden">
                  <img
                    src={focusedPlate.image}
                    alt={focusedPlate.alt}
                    className="w-full max-h-[380px] object-contain"
                  />
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">{focusedPlate.title}</h3>
                    <button
                      type="button"
                      onClick={() => setFocusedPlate(null)}
                      className="min-touch px-3 py-1 rounded-lg theme-btn-secondary text-xs cursor-pointer"
                    >
                      Close Plate View
                    </button>
                  </div>
                  <p className="text-xs font-mono-tabular text-[var(--accent-primary)]">
                    {focusedPlate.category} · {focusedPlate.era}
                  </p>
                  <p className="text-sm text-[var(--text-primary)]">{focusedPlate.caption}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{focusedPlate.loreNote}</p>
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredPlates.map((plate) => (
                <article
                  key={plate.id}
                  className="theme-surface-elevated rounded-xl overflow-hidden border border-[var(--border-subtle)] flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setFocusedPlate(plate)}
                    className="relative aspect-[16/10] w-full bg-[#070b14] overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={plate.image}
                      alt={plate.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                    />
                  </button>
                  <div className="p-3.5 flex flex-col gap-1.5 flex-1">
                    <span className="text-[11px] font-mono-tabular text-[var(--accent-primary)]">
                      {plate.category} · {plate.era}
                    </span>
                    <h3 className="font-display text-base font-bold leading-snug">{plate.title}</h3>
                    <p className="text-xs text-[var(--text-primary)]">{plate.caption}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-auto pt-1.5 border-t border-[var(--border-subtle)]">
                      {plate.loreNote}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'clockwork' && (
          <div id="panel-clockwork" role="tabpanel" aria-labelledby="tab-clockwork" className="flex flex-col gap-5">
            <section className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-2">
              <h3 className="font-display text-lg font-bold">Active Governing Laws in Glen Sloy</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Quantum Observer Effect (Rita):</strong>{' '}
                {ritaState.title} — {ritaState.caption}
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Liquid Physics &amp; Spatial Nullification:</strong>{' '}
                Prime&apos;s Unky-Board triggers hover failure over wet peat bog or Loch Sloy unless Full Moon Ascension is active; Rita&apos;s paws never touch water or mud.
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Cassie&apos;s Coat Protocol (V7):</strong>{' '}
                Current archival observation shows {cassieCoatPinkPct}% pixel-gradient shift from yellow to pink across Glen Sloy logs.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="font-display text-lg font-bold">Registered Entity Modules (V1–V9)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredModules.map((mod) => (
                  <article
                    key={mod.id}
                    className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-2"
                    style={{ borderColor: mod.auraHex }}
                  >
                    <h4 className="font-display text-base font-bold">
                      {mod.id} · {mod.name} ({mod.alias})
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">{mod.role}</p>
                    <p className="text-xs italic text-[var(--text-primary)]">
                      &ldquo;{mod.philosophy}&rdquo;
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{mod.kernelSpecs}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Artifacts:</strong>{' '}
                      {mod.artifacts.join(' · ')}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{mod.borderDescription}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <h3 className="font-display text-lg font-bold">Engine Architecture Lineage</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ENGINE_PATCH_HIGHLIGHTS.map((note) => (
                  <div key={note.version} className="theme-surface-elevated rounded-lg p-3">
                    <p className="text-xs font-mono-tabular font-bold text-[var(--text-primary)]">
                      {note.version} · {note.title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{note.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'wakemux' && (
          <div id="panel-wakemux" role="tabpanel" aria-labelledby="tab-wakemux" className="flex flex-col gap-5">
            {/* Ouroboros Infinite State Machine Summary */}
            <section className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold">
                  Ouroboros Data Drum · Cycle {wakeMux.cycleNumber}
                </h3>
                <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                  {wakeMux.vicoEpoch} · Dispatches #{wakeMux.lastDispatchSeq} · Human Custody G=1
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                Modeled on Vico&apos;s cyclic history and the non-terminating river loop (&ldquo;A way a lone a last a loved a long the… riverrun&rdquo;), Glen Sloy never hits a dead-end termination. Every action runs in parallel across four air-gapped tracks while carrying your folklore sediment forward.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onToggleLoadShedding}
                  aria-pressed={wakeMux.loadSheddingActive}
                  className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
                    wakeMux.loadSheddingActive ? 'theme-btn-primary' : 'theme-btn-secondary'
                  }`}
                >
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  HCE Load Shedding (Calm Hearth): {wakeMux.loadSheddingActive ? 'On' : 'Off'}
                </button>

                <button
                  type="button"
                  onClick={onAdvanceOuroboros}
                  className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  Loop Ouroboros to Dawn (Riverrun)
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onTriggerThunderword('Manual Osgood-Rupert Air-Gap test from Wake-Mux Bench')
                  }
                  className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  Trip Thunderword Failsafe (Return to Hearth)
                </button>
              </div>
            </section>

            {/* Qualith 4-Track Parallel Matrix */}
            <section aria-labelledby="quad-lane-heading" className="flex flex-col gap-2.5">
              <h3 id="quad-lane-heading" className="font-display text-lg font-bold">
                Qualith 4-Track Parallel Execution Matrix
              </h3>
              <div className="flex flex-col gap-2.5">
                {TRACK_ORDER.map((id) => {
                  const track = wakeMux.tracks[id];
                  return (
                    <div
                      key={id}
                      className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-1"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {track.code} · {track.archetype}
                        </span>
                        <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                          {track.role} · State: {track.status}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {track.lastAction}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Thunderword Circuit Breaker & Dead-Letter Queue (DLQ) */}
            <section aria-labelledby="dlq-heading" className="flex flex-col gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <h3 id="dlq-heading" className="font-display text-lg font-bold">
                Thunderword Circuit Breaker &amp; Dead-Letter Queue ({wakeMux.dlq.length})
              </h3>
              <p className="text-xs font-mono-tabular text-[var(--text-muted)] break-all">
                Active 100-Letter Highland Seal: {HIGHLAND_THUNDERWORD_100}
              </p>
              {wakeMux.dlq.length === 0 ? (
                <p className="text-sm text-[var(--text-secondary)]">
                  Dead-Letter Queue is clean. Zero contradictions or glamour stalls flushed this session.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {wakeMux.dlq.map((entry) => (
                    <div key={entry.id} className="theme-surface-elevated rounded-lg p-3 text-xs">
                      <p className="font-bold text-[var(--text-primary)] font-mono-tabular">
                        {entry.timestamp} · Flushed to DLQ · Recovered to {entry.recoveryTarget}
                      </p>
                      <p className="text-[var(--text-secondary)] mt-0.5">{entry.reason}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
