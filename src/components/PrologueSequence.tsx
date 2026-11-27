import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Flame, SkipForward } from 'lucide-react';
import { PROLOGUE_FRAMES } from '../data/macfarlaneWorld';

interface PrologueSequenceProps {
  reducedMotion: boolean;
  onAdvanceAudioCue: (frameIndex: number) => void;
  onComplete: () => void;
}

export const PrologueSequence: React.FC<PrologueSequenceProps> = ({
  reducedMotion,
  onAdvanceAudioCue,
  onComplete,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const frame = PROLOGUE_FRAMES[stepIndex];
  const isLast = stepIndex === PROLOGUE_FRAMES.length - 1;

  useEffect(() => {
    onAdvanceAudioCue(stepIndex);
  }, [stepIndex, onAdvanceAudioCue]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (isLast) {
          onComplete();
        } else {
          setStepIndex((i) => Math.min(PROLOGUE_FRAMES.length - 1, i + 1));
        }
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        e.preventDefault();
        setStepIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLast, stepIndex, onComplete]);

  return (
    <div className="min-h-dvh w-full theme-canvas flex flex-col justify-between">
      <header className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Flame className="w-5 h-5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
            <span className="font-display text-lg font-bold text-[var(--text-primary)]">
              MacFarlane&apos;s Lantern · Prologue
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono-tabular text-[var(--text-muted)]" role="status">
              Chapter 0 · Plate {stepIndex + 1} of {PROLOGUE_FRAMES.length}
            </span>
            <button
              type="button"
              onClick={onComplete}
              className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <SkipForward className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Skip to Inveruglas</span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-center gap-6"
      >
        <article className="theme-surface rounded-xl overflow-hidden border-2 border-[var(--border-strong)]">
          {/* Illustrated Shadowgate Plate */}
          <div className="relative aspect-[16/9] max-h-[400px] w-full bg-[#060a14] overflow-hidden">
            {frame.sceneVisual === 'hospital_ward' ? (
              <div className="relative w-full h-full flex items-center justify-center bg-[#060b14]">
                {/* Dim Ward 4B Atmospheric Layer with real lantern glow art blended quietly */}
                {frame.image && (
                  <img
                    src={frame.image}
                    alt={frame.imageAlt}
                    className="w-full h-full object-cover opacity-35"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#050912] via-[#070f1d]/75 to-[#050912]/80"
                  aria-hidden="true"
                />
                {/* Crisp Hospital Ward Monitor Silhouette & Unspoken Bedside Vignette */}
                <svg
                  viewBox="0 0 800 450"
                  className="absolute inset-0 w-full h-full"
                  role="img"
                  aria-label="Dim May 2025 hospital room with rain on the window, a quiet bedside silhouette, and a steady emerald ECG heartbeat line."
                >
                  {/* Rainy hospital window */}
                  <rect x="64" y="42" width="180" height="220" rx="4" fill="#0d1b30" stroke="#334f7a" strokeWidth="3" />
                  <line x1="154" y1="42" x2="154" y2="262" stroke="#334f7a" strokeWidth="2" />
                  <line x1="64" y1="152" x2="244" y2="152" stroke="#334f7a" strokeWidth="2" />
                  {/* Subtle moonlight on glass */}
                  <circle cx="195" cy="96" r="24" fill="#d8e7ff" opacity="0.24" />
                  {/* Hospital bed silhouette */}
                  <path d="M 270 335 L 555 335 L 568 380 L 258 380 Z" fill="#162238" stroke="#48638f" strokeWidth="2" />
                  <rect x="278" y="295" width="76" height="36" rx="12" fill="#233657" />
                  <path d="M 340 315 Q 440 288 545 316 L 545 338 L 340 338 Z" fill="#1e2f4d" />
                  {/* Three faint shadow silhouettes gathering at the edge */}
                  <ellipse cx="215" cy="360" rx="28" ry="86" fill="#0b3f66" opacity="0.28" />
                  <ellipse cx="420" cy="240" rx="34" ry="96" fill="#16573b" opacity="0.24" />
                  <ellipse cx="622" cy="340" rx="34" ry="92" fill="#46256e" opacity="0.28" />
                  {/* Bedside Heartbeat Monitor */}
                  <rect x="572" y="102" width="170" height="106" rx="8" fill="#071512" stroke="#22c55e" strokeWidth="2.5" />
                  <polyline
                    points="586,162 612,162 622,148 630,178 640,122 650,184 660,162 686,162 696,152 706,162 728,162"
                    fill="none"
                    stroke="#4ade80"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={reducedMotion ? '' : 'animate-pulse'}
                  />
                  <text x="588" y="124" fill="#86efac" fontSize="13" fontFamily="monospace">
                    WARD 4B · MAY 2025
                  </text>
                  <text x="588" y="196" fill="#4ade80" fontSize="11" fontFamily="monospace">
                    PULSE STEADY · SILENCE
                  </text>
                </svg>
              </div>
            ) : (
              <>
                {frame.image && (
                  <img
                    src={frame.image}
                    alt={frame.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#081020] via-[#081020]/30 to-transparent"
                  aria-hidden="true"
                />
              </>
            )}

            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#081020]/90 border border-[#7ea4df]/60 rounded-md px-3 py-1.5 text-xs font-mono-tabular text-[#f5d08a]">
              {frame.dateStamp}
            </div>
          </div>

          {/* Shadowgate Narrative Plate Copy */}
          <div className="p-5 sm:p-8 flex flex-col gap-4">
            <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {frame.title}
                </h1>
                <p className="text-sm font-semibold text-[var(--accent-primary)]">
                  {frame.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {frame.narration.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <blockquote className="theme-surface-elevated rounded-lg px-4 py-3 border-l-4 border-[var(--accent-primary)] text-sm italic text-[var(--text-primary)]">
                {frame.whisper}
              </blockquote>
            </div>

            {/* Controls */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Previous Plate</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Prologue Plates">
                {PROLOGUE_FRAMES.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    aria-label={`Jump to Prologue Plate ${idx + 1}: ${f.title}`}
                    aria-current={idx === stepIndex ? 'step' : undefined}
                    className="min-touch px-1.5 flex items-center justify-center rounded-md cursor-pointer hover:bg-white/5"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-8 h-2.5 rounded-sm transition-opacity ${
                        idx === stepIndex
                          ? 'bg-[var(--accent-primary)]'
                          : 'bg-[var(--border-subtle)] opacity-60'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    onComplete();
                  } else {
                    setStepIndex((i) => Math.min(PROLOGUE_FRAMES.length - 1, i + 1));
                  }
                }}
                className="min-touch px-6 py-2.5 rounded-lg theme-btn-primary text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                {frame.ctaLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
};
