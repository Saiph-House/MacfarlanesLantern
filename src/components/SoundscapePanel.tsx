import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X, Radio, Sparkles, Minus, Plus, Play, Pause, Waves } from 'lucide-react';
import { LanternAudioEngine, LiveAudioTelemetry } from '../audio/lanternAudioEngine';
import { STAGE_METADATA, TIME_METADATA } from '../data/glenSloyData';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { AudioSettings, AudioStage, AudioStemMix, TimeOfDay } from '../types/game';

interface SoundscapePanelProps {
  isOpen: boolean;
  engine: LanternAudioEngine;
  settings: AudioSettings;
  currentStage: AudioStage;
  currentTime: TimeOfDay;
  reducedMotion: boolean;
  alpRiverPulseActive: boolean;
  onToggleAlpRiverPulse: () => void;
  onClose: () => void;
  onUpdateSettings: (patch: Partial<AudioSettings>) => void;
  onUpdateStem: (key: keyof AudioStemMix, value: number) => void;
  onAuditionStage: (stage: AudioStage) => void;
  onAuditionTime: (time: TimeOfDay) => void;
  onToggleAudioRunning: () => void;
  audioRunning: boolean;
}

const STEM_META: { key: keyof AudioStemMix; title: string; subtitle: string }[] = [
  {
    key: 'celticSoft',
    title: 'Celtic Soft',
    subtitle: 'Clàrsach harp, breathing smallpipe fifths & Highland tin whistle',
  },
  {
    key: 'outlawFolk',
    title: 'Willie & Garth Outlaw Folk',
    subtitle: 'Swung campfire boom-chick bass, acoustic strums & crying pedal-steel swells',
  },
  {
    key: 'chipAnalogGrit',
    title: 'Chiptune & Analog Grit',
    subtitle: '16-bit 25%/12.5% pulse crunch warmed through analog tube & tape flutter',
  },
  {
    key: 'highlandThrash',
    title: 'Slayer Highland Thrash',
    subtitle: 'Palm-muted tritone gallop & double-kick tension for Unseelie encounters',
  },
  {
    key: 'feynmanMalow',
    title: 'Feynman Bongos & Malow Segues',
    subtitle: 'Curious 3:4 & 5:8 hand-drum polyrhythms and dry comedic musical bridges',
  },
];

const STAGES: AudioStage[] = [
  'title',
  'drove_road',
  'rowan_tree',
  'standing_stone',
  'bothy',
  'brunaidh_parley',
  'fairy_road',
  'redcap_battle',
  'lookout',
];

const TIMES: TimeOfDay[] = ['dawn', 'day', 'dusk', 'night', 'full_moon'];

export const SoundscapePanel: React.FC<SoundscapePanelProps> = ({
  isOpen,
  engine,
  settings,
  currentStage,
  currentTime,
  reducedMotion,
  alpRiverPulseActive,
  onToggleAlpRiverPulse,
  onClose,
  onUpdateSettings,
  onUpdateStem,
  onAuditionStage,
  onAuditionTime,
  onToggleAudioRunning,
  audioRunning,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeBtnRef);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [telemetry, setTelemetry] = useState<LiveAudioTelemetry>(() => engine.getLiveTelemetry());
  const [soloStem, setSoloStem] = useState<keyof AudioStemMix | null>(null);
  const [mutedStems, setMutedStems] = useState<Partial<Record<keyof AudioStemMix, boolean>>>({});

  useEffect(() => {
    engine.setStemIsolation(soloStem, mutedStems);
  }, [engine, soloStem, mutedStems]);

  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;
    const pollInterval = window.setInterval(() => {
      setTelemetry(engine.getLiveTelemetry());
    }, reducedMotion ? 450 : 90);

    const drawWave = () => {
      const canvas = waveCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const t = engine.getLiveTelemetry();
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#0c1526';
          ctx.fillRect(0, 0, w, h);

          ctx.strokeStyle = 'rgba(130, 165, 220, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
          ctx.stroke();

          ctx.strokeStyle = '#f5b942';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          t.waveform.forEach((sample, i) => {
            const x = (i / Math.max(1, t.waveform.length - 1)) * w;
            const y = h / 2 + sample * (h * 0.42);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
        }
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawWave);
      }
    };

    drawWave();
    return () => {
      clearInterval(pollInterval);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isOpen, engine, reducedMotion]);

  if (!isOpen) return null;

  const adjustVolume = (
    key: 'masterVolume' | 'musicVolume' | 'ambienceVolume' | 'sfxVolume' | 'narrationVolume',
    delta: number
  ) => {
    const next = Math.max(0, Math.min(100, settings[key] + delta));
    onUpdateSettings({ [key]: next });
  };

  const adjustStem = (key: keyof AudioStemMix, delta: number) => {
    const next = Math.max(0, Math.min(100, settings.stems[key] + delta));
    onUpdateStem(key, next);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="soundscape-title"
      aria-describedby="soundscape-subtitle"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="theme-surface rounded-xl w-full max-w-4xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6 flex flex-col gap-6"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
          <div className="min-w-0 flex-1">
            <h2 id="soundscape-title" className="font-display text-2xl sm:text-3xl font-bold">
              Natural-Audio Soundscape Studio
            </h2>
            <p id="soundscape-subtitle" className="text-sm text-[var(--text-secondary)] mt-1">
              Wake-Mux Multi-Track DAW · {STAGE_METADATA[currentStage].label} ·{' '}
              {TIME_METADATA[currentTime].label} ({TIME_METADATA[currentTime].musicScale}) ·{' '}
              <span className="font-mono-tabular">{telemetry.bpm} BPM</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleAudioRunning}
              className="min-touch px-4 py-2 rounded-lg theme-btn-primary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              {audioRunning ? (
                <>
                  <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Pause Synth
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Start Synth
                </>
              )}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close Soundscape Studio"
              className="min-touch px-4 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              Close
            </button>
          </div>
        </div>

        {/* Live Output & Caption Readout */}
        <section aria-label="Live soundscape output" className="theme-surface-elevated rounded-lg p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold min-w-0">
              <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{STAGE_METADATA[currentStage].tagline}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleAlpRiverPulse}
                aria-pressed={alpRiverPulseActive}
                className={`min-touch px-3 py-2 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${
                  alpRiverPulseActive ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                <Waves className="w-4 h-4 shrink-0" aria-hidden="true" />
                ALP 40Hz Carrier: {alpRiverPulseActive ? 'On' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => engine.playSfx('malow_segue')}
                className="min-touch px-3 py-2 rounded-lg theme-btn-secondary text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                Audition Malow Segue
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ muted: !settings.muted })}
                aria-pressed={settings.muted}
                className={`min-touch px-3 py-2 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${
                  settings.muted ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                {settings.muted ? (
                  <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                {settings.muted ? 'Muted' : 'Audio On'}
              </button>
            </div>
          </div>

          {!reducedMotion ? (
            <canvas
              ref={waveCanvasRef}
              width={760}
              height={76}
              aria-hidden="true"
              className="w-full h-18 rounded border border-[var(--border-subtle)] bg-[#0c1526]"
            />
          ) : (
            <p className="text-xs text-[var(--text-secondary)] py-2">
              Waveform animation paused for Reduced Motion comfort. Live audio synthesis remains active.
            </p>
          )}

          <p className="text-sm font-mono-tabular text-[var(--text-secondary)]">
            Live Caption: <strong className="text-[var(--text-primary)]">{telemetry.activeCaption}</strong>
          </p>
        </section>

        {/* Stage & Time Audition Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section aria-labelledby="audition-stage-heading" className="flex flex-col gap-3">
            <h3 id="audition-stage-heading" className="font-display text-lg font-bold">
              Audition Setting &amp; Stage Mood
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Tap any Glen Sloy location or encounter to hear a Brian Malow segue pivot the ensemble and natural ambience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STAGES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onAuditionStage(st)}
                  aria-pressed={currentStage === st}
                  className={`min-touch px-3 py-2 rounded-lg text-left text-xs font-semibold cursor-pointer ${
                    currentStage === st ? 'theme-btn-primary' : 'theme-btn-secondary'
                  }`}
                >
                  {STAGE_METADATA[st].label}
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="audition-time-heading" className="flex flex-col gap-3">
            <h3 id="audition-time-heading" className="font-display text-lg font-bold">
              Day, Night &amp; Lunar Shift
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Shifts modal scales (Mixolydian, Dorian, Aeolian, Lydian), tempo, wind filter, owl calls, and moonlight chimes.
            </p>
            <div className="flex flex-wrap gap-2">
              {TIMES.map((tod) => (
                <button
                  key={tod}
                  type="button"
                  onClick={() => onAuditionTime(tod)}
                  aria-pressed={currentTime === tod}
                  className={`min-touch px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    currentTime === tod ? 'theme-btn-primary' : 'theme-btn-secondary'
                  }`}
                >
                  {TIME_METADATA[tod].label}
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onUpdateSettings({ autoStageBlend: !settings.autoStageBlend })}
                aria-pressed={settings.autoStageBlend}
                className={`min-touch px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                  settings.autoStageBlend ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                <span>Auto-Morph Stems by Location &amp; Time</span>
                <span>{settings.autoStageBlend ? 'On' : 'Manual Mix'}</span>
              </button>
              <p className="text-xs text-[var(--text-muted)]">
                Use Solo or Mute on any guide track below (Vocal-Sketch DAW Protocol) to isolate individual instruments live.
              </p>
            </div>
          </section>
        </div>

        {/* 5 Signature Musical Stems with Solo/Mute Vocal-Sketch Isolation */}
        <section aria-labelledby="stems-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="stems-heading" className="font-display text-lg font-bold">
              Five-Personality Multi-Track Blend (Solo / Mute Isolation)
            </h3>
            {(soloStem || Object.values(mutedStems).some(Boolean)) && (
              <button
                type="button"
                onClick={() => {
                  setSoloStem(null);
                  setMutedStems({});
                }}
                className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs cursor-pointer"
              >
                Clear All Solo / Mute
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3">
            {STEM_META.map((stem) => {
              const val = settings.stems[stem.key];
              const live = Math.round(telemetry.stemActivity[stem.key]);
              const isSolo = soloStem === stem.key;
              const isMuted = Boolean(mutedStems[stem.key]);
              return (
                <div
                  key={stem.key}
                  className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label
                        htmlFor={`stem-${stem.key}`}
                        className="text-sm font-bold text-[var(--text-primary)]"
                      >
                        {stem.title}
                      </label>
                      <p className="text-xs text-[var(--text-secondary)]">{stem.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[var(--text-primary)]">
                        Mix {val}% · Signal {live}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setSoloStem(isSolo ? null : stem.key)}
                        aria-pressed={isSolo}
                        aria-label={`Solo ${stem.title}`}
                        className={`min-touch px-3 rounded-lg text-xs font-bold cursor-pointer ${
                          isSolo ? 'theme-btn-primary' : 'theme-btn-secondary'
                        }`}
                      >
                        Solo
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMutedStems((prev) => ({ ...prev, [stem.key]: !prev[stem.key] }))
                        }
                        aria-pressed={isMuted}
                        aria-label={`Mute ${stem.title}`}
                        className={`min-touch px-3 rounded-lg text-xs font-bold cursor-pointer ${
                          isMuted ? 'theme-btn-primary' : 'theme-btn-secondary'
                        }`}
                      >
                        Mute
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustStem(stem.key, -10)}
                      aria-label={`Decrease ${stem.title} by 10 percent`}
                      className="min-touch px-3 rounded-lg theme-btn-secondary inline-flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <input
                      id={`stem-${stem.key}`}
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={val}
                      onChange={(e) => onUpdateStem(stem.key, Number(e.target.value))}
                      className="lantern-range flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => adjustStem(stem.key, 10)}
                      aria-label={`Increase ${stem.title} by 10 percent`}
                      className="min-touch px-3 rounded-lg theme-btn-secondary inline-flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Channel Volume Sliders */}
        <section aria-labelledby="channels-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <h3 id="channels-heading" className="font-display text-lg font-bold">
            Accessible Channel Volumes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              [
                ['masterVolume', 'Master Output'],
                ['musicVolume', 'Music Ensemble'],
                ['ambienceVolume', 'Natural Highland Ambience'],
                ['sfxVolume', 'Sound Effects & Segues'],
                ['narrationVolume', 'Spoken Narration Volume'],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="theme-surface-elevated rounded-lg p-3 flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor={`vol-${key}`}>{label}</label>
                  <span className="font-mono-tabular">{settings[key]}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustVolume(key, -10)}
                    aria-label={`Decrease ${label} by 10 percent`}
                    className="min-touch px-2.5 rounded-lg theme-btn-secondary inline-flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <input
                    id={`vol-${key}`}
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={settings[key]}
                    onChange={(e) => onUpdateSettings({ [key]: Number(e.target.value) })}
                    className="lantern-range flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => adjustVolume(key, 10)}
                    aria-label={`Increase ${label} by 10 percent`}
                    className="min-touch px-2.5 rounded-lg theme-btn-secondary inline-flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
