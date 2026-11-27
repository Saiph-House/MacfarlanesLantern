import React from 'react';
import { Volume2, VolumeX, Compass, SunMoon, SlidersHorizontal, Play, HardDrive } from 'lucide-react';
import { ASSET_PATHS, TIME_METADATA } from '../data/glenSloyData';
import { AccessibilitySettings, AudioSettings, FontScale, ThemeId, TimeOfDay } from '../types/game';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleScreenProps {
  hasSavedGame: boolean;
  accessibility: AccessibilitySettings;
  audioSettings: AudioSettings;
  effectiveTime: TimeOfDay;
  audioActive: boolean;
  onStartNew: () => void;
  onContinue: () => void;
  onToggleAudioPreview: () => void;
  onOpenSoundscape: () => void;
  onOpenDriveVault: () => void;
  onUpdateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  onUpdateAudio: (patch: Partial<AudioSettings>) => void;
}

const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'classic-blue', label: 'Classic 16-Bit Blue' },
  { id: 'high-contrast-dark', label: 'High-Contrast Dark' },
  { id: 'high-contrast-light', label: 'High-Contrast Light' },
  { id: 'warm-amber', label: 'Warm Amber' },
];

const FONT_SCALES: { value: FontScale; label: string }[] = [
  { value: 100, label: '100%' },
  { value: 125, label: '125%' },
  { value: 150, label: '150%' },
  { value: 200, label: '200%' },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedGame,
  accessibility,
  audioSettings,
  effectiveTime,
  audioActive,
  onStartNew,
  onContinue,
  onToggleAudioPreview,
  onOpenSoundscape,
  onOpenDriveVault,
  onUpdateAccessibility,
  onUpdateAudio,
}) => {
  const timeMeta = TIME_METADATA[effectiveTime];

  return (
    <div className="min-h-dvh w-full flex flex-col justify-between theme-canvas">
      <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col gap-8">
        {/* Hero Stage: Moonlit Loch Sloy Pixel Art + Title & Primary Controls */}
        <section
          aria-labelledby="game-title"
          className="relative overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0b1426]"
        >
          <div className="relative min-h-[24rem] w-full overflow-hidden flex flex-col justify-end">
            <img
              src={ASSET_PATHS.titleLochSloy}
              alt="Moonlit 16-bit Scottish Highland view of Loch Sloy with a warm brass lantern hanging from a wooden post beside heather hills and a distant ruined stone tower."
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pixel-art"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#081020] via-[#081020]/75 to-[#081020]/35"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col justify-end p-5 sm:p-8 lg:p-10 text-white">
              <p className="text-sm font-medium text-[#f5d08a] mb-2">
                Loch Sloy · Inveruglas · Island I Vow · Shadowgate × Maniac Mansion Adventure RPG
              </p>
              <h1
                id="game-title"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl"
              >
                MacFarlane&apos;s Lantern
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#e3ecf9] max-w-2xl">
                May 2025: Three figures step from the shadows to protect a man in a silent hospital bed—and the Sovereign Pilot vanishes into the Clockwork Necronomicon. Awaken on Loch Lomond, switch between Prime, Admin, and Root, tend the lantern flame, and unlock Island I Vow.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {hasSavedGame ? (
                  <>
                    <button
                      type="button"
                      onClick={onContinue}
                      className="min-touch px-6 py-3 rounded-lg theme-btn-primary inline-flex items-center gap-2 text-base text-left cursor-pointer"
                    >
                      <Play className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Continue Adventure</span>
                    </button>
                    <button
                      type="button"
                      onClick={onStartNew}
                      className="min-touch px-5 py-3 rounded-lg bg-[#152442] text-white border border-[#7ea4df] hover:bg-[#1e3259] font-semibold inline-flex items-center gap-2 text-base text-left cursor-pointer"
                    >
                      <span>New Journey (May 2025 Prologue)</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={onStartNew}
                    className="min-touch px-6 py-3 rounded-lg theme-btn-primary inline-flex items-center gap-2 text-base text-left cursor-pointer"
                  >
                    <Play className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Begin Journey (May 2025 Prologue)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onToggleAudioPreview}
                  className="min-touch px-5 py-3 rounded-lg bg-[#152442]/95 text-white border border-[#7ea4df] hover:bg-[#1e3259] font-semibold inline-flex items-center gap-2 text-base text-left cursor-pointer"
                  aria-pressed={audioActive && !audioSettings.muted}
                >
                  {audioActive && !audioSettings.muted ? (
                    <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-5 h-5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {audioActive && !audioSettings.muted
                      ? 'Pause Soundscape'
                      : 'Listen to Soundscape'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenSoundscape}
                  className="min-touch px-5 py-3 rounded-lg bg-[#152442]/95 text-white border border-[#7ea4df] hover:bg-[#1e3259] font-semibold inline-flex items-center gap-2 text-base text-left cursor-pointer"
                >
                  <SlidersHorizontal className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Soundscape Studio</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenDriveVault}
                  className="min-touch px-5 py-3 rounded-lg bg-[#152442]/95 text-white border border-[#7ea4df] hover:bg-[#1e3259] font-semibold inline-flex items-center gap-2 text-base text-left cursor-pointer"
                >
                  <HardDrive className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Drive Project Vault</span>
                </button>

                <PWAInstallButton />
              </div>
            </div>
          </div>

          {/* Curated Canonical Lore Plate Strip (Real Uploaded Uncle Entity Art) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-[var(--border-subtle)] bg-[#081020]">
            <figure className="flex items-start gap-3 p-4 border-b md:border-b-0 md:border-r border-white/10">
              <img
                src="/assets/aistudio/UncleEntity_82148cfc.jpg"
                alt="Prime, Admin, and Root — the three figures stepping from shadow"
                className="w-16 h-16 rounded-md object-cover border border-[#f5d08a]/50 shrink-0"
              />
              <figcaption className="min-w-0 text-white">
                <div className="text-xs font-mono-tabular text-[#f5d08a]">MANIAC MANSION SWITCHING</div>
                <div className="text-sm font-bold">Prime · Admin · Root</div>
                <p className="text-xs text-[#cbd5e1] mt-0.5">
                  Switch guardians live to crack winches, bog crossings &amp; Gaelic law.
                </p>
              </figcaption>
            </figure>

            <figure className="flex items-start gap-3 p-4 border-b md:border-b-0 md:border-r border-white/10">
              <img
                src="/assets/aistudio/ue_base9_41905b04.png"
                alt="The Clockwork Necronomicon open brass grimoire"
                className="w-16 h-16 rounded-md object-cover border border-[#f5d08a]/50 shrink-0"
              />
              <figcaption className="min-w-0 text-white">
                <div className="text-xs font-mono-tabular text-[#f5d08a]">SHADOWGATE EXPLORATION</div>
                <div className="text-sm font-bold">8 Clan MacFarlane Rooms</div>
                <p className="text-xs text-[#cbd5e1] mt-0.5">
                  Inveruglas Isle, Island I Vow, Cranberry &amp; Cloudberry Vault Seals.
                </p>
              </figcaption>
            </figure>

            <figure className="flex items-start gap-3 p-4">
              <img
                src="/assets/aistudio/ShieldMaiden_1e06aae3.png"
                alt="Shield Maiden Em and the Green Dragon Grimoire"
                className="w-16 h-16 rounded-md object-cover border border-[#f5d08a]/50 shrink-0"
              />
              <figcaption className="min-w-0 text-white">
                <div className="text-xs font-mono-tabular text-[#f5d08a]">HOC TUEMUR · THIS I&apos;LL DEFEND</div>
                <div className="text-sm font-bold">Em, Rita &amp; Prop Closet v7.1</div>
                <p className="text-xs text-[#cbd5e1] mt-0.5">
                  Sanctuary brazier oil refills, Quantum Rita &amp; Voxel Briefcases.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Accessibility & Comfort Setup Right on Title Screen (Spec Scene 1) */}
        <section
          aria-labelledby="comfort-heading"
          className="theme-surface rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <h2 id="comfort-heading" className="font-display text-2xl font-bold">
              Accessibility &amp; Comfort Setup
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Current Glen Clock: <strong className="text-[var(--text-primary)]">{timeMeta.label}</strong> ·{' '}
              {timeMeta.shortMood}
            </p>
          </div>

          {/* Visual Theme & 200% Text Magnification Selector */}
          <div className="flex flex-col gap-4">
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-semibold text-[var(--text-secondary)] mb-1">
                Visual Theme (4.5:1+ Contrast)
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {THEMES.map((t) => {
                  const active = accessibility.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onUpdateAccessibility({ theme: t.id })}
                      aria-pressed={active}
                      className={`min-touch px-4 py-2.5 rounded-lg text-left text-sm font-semibold cursor-pointer ${
                        active ? 'theme-btn-primary' : 'theme-btn-secondary'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <legend className="text-sm font-semibold text-[var(--text-secondary)] mb-1">
                Text Size (WCAG 200% Reflow)
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                {FONT_SCALES.map((scale) => {
                  const active = (accessibility.fontScale || 100) === scale.value;
                  return (
                    <button
                      key={scale.value}
                      type="button"
                      onClick={() => onUpdateAccessibility({ fontScale: scale.value })}
                      aria-pressed={active}
                      aria-label={`Set text magnification to ${scale.label}`}
                      className={`min-touch px-3 py-2 rounded-lg text-sm font-mono-tabular font-semibold cursor-pointer ${
                        active ? 'theme-btn-primary' : 'theme-btn-secondary'
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Motion, Captions & Navigation */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[var(--text-secondary)] font-sans">
              Motion, Captions &amp; Navigation
            </h3>
            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({ reducedMotion: !accessibility.reducedMotion })
              }
              aria-pressed={accessibility.reducedMotion}
              className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer ${
                accessibility.reducedMotion ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Reduced Motion</span>
              <span>{accessibility.reducedMotion ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateAudio({ captionsEnabled: !audioSettings.captionsEnabled })
              }
              aria-pressed={audioSettings.captionsEnabled}
              className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer ${
                audioSettings.captionsEnabled ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Ambient Audio Captions</span>
              <span>{audioSettings.captionsEnabled ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateAudio({ speechNarration: !audioSettings.speechNarration })
              }
              aria-pressed={audioSettings.speechNarration}
              className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer ${
                audioSettings.speechNarration ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Spoken Log Narration</span>
              <span>{audioSettings.speechNarration ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({ collapseMap: !accessibility.collapseMap })
              }
              aria-pressed={accessibility.collapseMap}
              className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer ${
                accessibility.collapseMap ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                Text-First Mode (Collapse Map)
              </span>
              <span>{accessibility.collapseMap ? 'On' : 'Off'}</span>
            </button>
          </div>

          {/* Time Sync & Natural Soundscape Philosophy */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[var(--text-secondary)] font-sans">
              Real-World Clock &amp; Lantern Dial
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateAccessibility({ timeSyncMode: 'real_clock' })}
                aria-pressed={accessibility.timeSyncMode === 'real_clock'}
                className={`min-touch px-3 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                  accessibility.timeSyncMode === 'real_clock'
                    ? 'theme-btn-primary'
                    : 'theme-btn-secondary'
                }`}
              >
                Real Clock
              </button>
              <button
                type="button"
                onClick={() => onUpdateAccessibility({ timeSyncMode: 'manual' })}
                aria-pressed={accessibility.timeSyncMode === 'manual'}
                className={`min-touch px-3 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  accessibility.timeSyncMode === 'manual'
                    ? 'theme-btn-primary'
                    : 'theme-btn-secondary'
                }`}
              >
                <SunMoon className="w-4 h-4" aria-hidden="true" />
                Lantern Dial
              </button>
            </div>

            {accessibility.timeSyncMode === 'manual' && (
              <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="Select Time of Day">
                {(['dawn', 'day', 'dusk', 'night', 'full_moon'] as TimeOfDay[]).map((tod) => (
                  <button
                    key={tod}
                    type="button"
                    onClick={() => onUpdateAccessibility({ manualTime: tod })}
                    aria-pressed={accessibility.manualTime === tod}
                    className={`min-touch px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                      accessibility.manualTime === tod
                        ? 'theme-btn-primary'
                        : 'theme-btn-secondary'
                    }`}
                  >
                    {TIME_METADATA[tod].label}
                  </button>
                ))}
              </div>
            )}

            <p className="text-sm text-[var(--text-secondary)] pt-2">
              <strong className="text-[var(--text-primary)]">Natural-Audio Soundscape:</strong>{' '}
              16-bit pulse crunch warmed through analog tube grit, soft Highland harp &amp;
              smallpipe drones, outlaw acoustic boom-chick, Unseelie tritone riffs, Feynman
              bongo polyrhythms, and musical segue bridges—synthesized live offline.
            </p>
          </div>
        </section>
      </main>

      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex flex-wrap justify-between gap-2">
        <span>MacFarlane&apos;s Lantern · 100% Original &amp; Scottish Highland Folklore</span>
        <span>Offline Local Saves · Zero Ads · Keyboard &amp; Screen-Reader Ready</span>
      </footer>
    </div>
  );
};
