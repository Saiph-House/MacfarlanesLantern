import React, { useRef, useState } from 'react';
import { X, Download, Upload, RotateCcw, SunMoon, ShieldCheck, Type } from 'lucide-react';
import { TIME_METADATA } from '../data/glenSloyData';
import {
  FocalObserverId,
  runNegativeSpaceDebugger,
  TonalGelId,
} from '../engine/clockworkRulesEngine';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { AccessibilitySettings, AudioSettings, FontScale, GridPos, ThemeId, TimeOfDay } from '../types/game';

interface AccessibilityModalProps {
  isOpen: boolean;
  accessibility: AccessibilitySettings;
  audioSettings: AudioSettings;
  effectiveTime: TimeOfDay;
  playerPos: GridPos;
  focalObserver: FocalObserverId;
  onClose: () => void;
  onUpdateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  onUpdateAudio: (patch: Partial<AudioSettings>) => void;
  onExportSave: () => void;
  onImportSave: (jsonText: string) => boolean;
  onResetSlice: () => void;
}

const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'classic-blue', label: 'Classic 16-Bit Blue' },
  { id: 'high-contrast-dark', label: 'High-Contrast Dark' },
  { id: 'high-contrast-light', label: 'High-Contrast Light' },
  { id: 'warm-amber', label: 'Warm Amber' },
];

const FONT_SCALES: { value: FontScale; label: string }[] = [
  { value: 100, label: '100% Standard' },
  { value: 125, label: '125% Large' },
  { value: 150, label: '150% Extra Large' },
  { value: 200, label: '200% Max Reflow' },
];

const TONAL_GELS: { id: TonalGelId; label: string; note: string }[] = [
  {
    id: 'highland_natural',
    label: 'Highland Natural',
    note: 'Pure Glen Sloy daylight & moonlight palette',
  },
  {
    id: 'woodstock_resonance',
    label: 'Woodstock Resonance',
    note: 'Warm golden-hour amber & stained-glass bloom',
  },
  {
    id: 'grunge_90s',
    label: '90s Grunge Spotlight',
    note: 'High-contrast bruised twilight & CRT cyan focus',
  },
];

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({
  isOpen,
  accessibility,
  audioSettings,
  effectiveTime,
  playerPos,
  focalObserver,
  onClose,
  onUpdateAccessibility,
  onUpdateAudio,
  onExportSave,
  onImportSave,
  onResetSlice,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<string>('');
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeRef);

  if (!isOpen) return null;

  const diagnostics = runNegativeSpaceDebugger({
    theme: accessibility.theme,
    playerPos,
    focalObserver,
    tonalGel: accessibility.tonalGel,
    primeThrottled: accessibility.primeThrottled,
    reducedMotion: accessibility.reducedMotion,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportSave(String(reader.result || ''));
      setImportStatus(
        ok
          ? 'Offline save restored successfully.'
          : 'Could not read save file. Please choose a valid MacFarlane’s Lantern JSON backup.'
      );
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-modal-title"
      aria-describedby="a11y-modal-desc"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="theme-surface rounded-xl w-full max-w-3xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6 flex flex-col gap-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="min-w-0 flex-1">
            <h2 id="a11y-modal-title" className="font-display text-2xl sm:text-3xl font-bold">
              Accessibility, Engine Rules &amp; Saves
            </h2>
            <p id="a11y-modal-desc" className="text-sm text-[var(--text-secondary)] mt-1">
              WCAG 2.2 AA &amp; Section 508 controls · Keyboard shortcuts: Arrows/WASD walk, M Soundscape, J Lore Ledger, T Settings
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close Accessibility Settings"
            className="min-touch px-4 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            Close
          </button>
        </div>

        {/* Text Magnification / 200% Reflow Scale (WCAG 1.4.4) */}
        <section aria-labelledby="font-scale-heading" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="font-scale-heading" className="font-display text-lg font-bold inline-flex items-center gap-2">
              <Type className="w-5 h-5 shrink-0" aria-hidden="true" />
              Text Size &amp; 200% Magnification Reflow
            </h3>
            <span role="status" aria-live="polite" className="text-xs font-mono-tabular text-[var(--text-secondary)]">
              Active Scale: {accessibility.fontScale}%
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Text magnification level">
            {FONT_SCALES.map((scale) => (
              <button
                key={scale.value}
                type="button"
                onClick={() => onUpdateAccessibility({ fontScale: scale.value })}
                aria-pressed={accessibility.fontScale === scale.value}
                className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold cursor-pointer ${
                  accessibility.fontScale === scale.value ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                {scale.label}
              </button>
            ))}
          </div>
        </section>

        {/* Visual Themes */}
        <section aria-labelledby="theme-select-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="theme-select-heading" className="font-display text-lg font-bold">
            Visual Contrast Theme
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onUpdateAccessibility({ theme: t.id })}
                aria-pressed={accessibility.theme === t.id}
                className={`min-touch px-4 py-3 rounded-lg text-left text-sm font-semibold cursor-pointer ${
                  accessibility.theme === t.id ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        {/* Tonal Gels & Prime State Shift (04_rendering_rules & 01_characters) */}
        <section aria-labelledby="gels-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="gels-heading" className="font-display text-lg font-bold">
            Visual Tonal Gel &amp; Prime State Shift
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {TONAL_GELS.map((gel) => (
              <button
                key={gel.id}
                type="button"
                onClick={() => onUpdateAccessibility({ tonalGel: gel.id })}
                aria-pressed={accessibility.tonalGel === gel.id}
                className={`min-touch p-3 rounded-lg text-left flex flex-col gap-0.5 cursor-pointer ${
                  accessibility.tonalGel === gel.id ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                <span className="text-sm font-bold">{gel.label}</span>
                <span className="text-xs opacity-85">{gel.note}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onUpdateAccessibility({ primeThrottled: !accessibility.primeThrottled })
            }
            aria-pressed={accessibility.primeThrottled}
            className={`min-touch px-4 py-3 rounded-lg text-sm font-semibold flex flex-wrap justify-between items-center gap-2 text-left cursor-pointer ${
              accessibility.primeThrottled ? 'theme-btn-primary' : 'theme-btn-secondary'
            }`}
          >
            <span>Prime State: The Ritalin Patch (Dim Sparks to Flat Grey Calm)</span>
            <span className="font-mono-tabular">{accessibility.primeThrottled ? 'Throttled' : 'Overclocked'}</span>
          </button>
        </section>

        {/* Lantern Dial */}
        <section aria-labelledby="dial-settings-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="dial-settings-heading" className="font-display text-lg font-bold inline-flex items-center gap-2">
              <SunMoon className="w-5 h-5" aria-hidden="true" />
              Lantern Dial &amp; Real-World Clock
            </h3>
            <span className="text-xs text-[var(--text-secondary)]">
              Active Time: <strong>{TIME_METADATA[effectiveTime].label}</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onUpdateAccessibility({ timeSyncMode: 'real_clock' })}
              aria-pressed={accessibility.timeSyncMode === 'real_clock'}
              className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                accessibility.timeSyncMode === 'real_clock'
                  ? 'theme-btn-primary'
                  : 'theme-btn-secondary'
              }`}
            >
              Sync to Device Clock
            </button>
            {(['dawn', 'day', 'dusk', 'night', 'full_moon'] as TimeOfDay[]).map((tod) => (
              <button
                key={tod}
                type="button"
                onClick={() =>
                  onUpdateAccessibility({ timeSyncMode: 'manual', manualTime: tod })
                }
                aria-pressed={
                  accessibility.timeSyncMode === 'manual' && accessibility.manualTime === tod
                }
                className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                  accessibility.timeSyncMode === 'manual' && accessibility.manualTime === tod
                    ? 'theme-btn-primary'
                    : 'theme-btn-secondary'
                }`}
              >
                {TIME_METADATA[tod].label}
              </button>
            ))}
          </div>
        </section>

        {/* Motion, Captions & Screen-Reader Comfort */}
        <section aria-labelledby="comfort-toggles-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="comfort-toggles-heading" className="font-display text-lg font-bold">
            Motion, Captions &amp; Screen-Reader Comfort
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({ reducedMotion: !accessibility.reducedMotion })
              }
              aria-pressed={accessibility.reducedMotion}
              className={`min-touch px-4 py-3 rounded-lg text-sm font-semibold flex justify-between items-center cursor-pointer ${
                accessibility.reducedMotion ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Reduced Motion</span>
              <span>{accessibility.reducedMotion ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({ collapseMap: !accessibility.collapseMap })
              }
              aria-pressed={accessibility.collapseMap}
              className={`min-touch px-4 py-3 rounded-lg text-sm font-semibold flex justify-between items-center cursor-pointer ${
                accessibility.collapseMap ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Collapse Visual Map (Text-First)</span>
              <span>{accessibility.collapseMap ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateAudio({ captionsEnabled: !audioSettings.captionsEnabled })
              }
              aria-pressed={audioSettings.captionsEnabled}
              className={`min-touch px-4 py-3 rounded-lg text-sm font-semibold flex justify-between items-center cursor-pointer ${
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
              className={`min-touch px-4 py-3 rounded-lg text-sm font-semibold flex justify-between items-center cursor-pointer ${
                audioSettings.speechNarration ? 'theme-btn-primary' : 'theme-btn-secondary'
              }`}
            >
              <span>Spoken Web Speech Narration</span>
              <span>{audioSettings.speechNarration ? 'On' : 'Off'}</span>
            </button>
          </div>
        </section>

        {/* Sentinel Rita's Negative Space Debugger (06_interaction_rules.xml) */}
        <section aria-labelledby="rita-debugger-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="rita-debugger-heading" className="font-display text-lg font-bold inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            Sentinel Rita&apos;s Negative Space Debugger
          </h3>
          <div className="flex flex-col gap-2">
            {diagnostics.map((d) => (
              <div key={d.id} className="theme-surface-elevated rounded-lg p-3 text-xs sm:text-sm">
                <div className="flex justify-between gap-2 font-bold">
                  <span>{d.protocol}</span>
                  <span className="font-mono-tabular">{d.status}</span>
                </div>
                <p className="text-[var(--text-primary)] mt-1">{d.somaticResponse}</p>
                <p className="text-[var(--text-muted)] text-xs mt-0.5">{d.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Offline Local Save Backup / Import */}
        <section aria-labelledby="saves-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="saves-heading" className="font-display text-lg font-bold">
            Offline Save File Backup (Zero Cloud Accounts)
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExportSave}
              className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Export Save (.json)
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              Import Save (.json)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Import saved game JSON file"
            />

            <button
              type="button"
              onClick={onResetSlice}
              className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Restart Vertical Slice 0.1
            </button>
          </div>
          {importStatus && (
            <p role="status" className="text-sm text-[var(--text-primary)]">
              {importStatus}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};
