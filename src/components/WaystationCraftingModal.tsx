import React, { useRef } from 'react';
import { CheckCircle2, Flame, Shield, Sparkles, Utensils, Wrench, X } from 'lucide-react';
import {
  ANA_CRAFTING_RECIPES,
  AnaCraftingRecipe,
  SOMATIC_CALIBRATION_GLOSSARY,
  WAYSTATION_RESTORATION_TIERS,
  WaystationTierId,
} from '../data/anaCraftingData';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { AdventureState, SliceProgress } from '../types/game';

interface WaystationCraftingModalProps {
  isOpen: boolean;
  adventure: AdventureState;
  progress: SliceProgress;
  onUpgradeWaystation: (tierId: WaystationTierId) => void;
  onCraftRecipe: (recipe: AnaCraftingRecipe) => void;
  onClose: () => void;
}

export const WaystationCraftingModal: React.FC<WaystationCraftingModalProps> = ({
  isOpen,
  adventure,
  progress,
  onUpgradeWaystation,
  onCraftRecipe,
  onClose,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeRef);

  if (!isOpen) return null;

  const currentTier = Math.max(adventure.waystationTier, progress.bothyRestored ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waystation-craft-title"
      aria-describedby="waystation-craft-desc"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="theme-surface rounded-xl w-full max-w-4xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6 flex flex-col gap-6"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="min-w-0 flex-1">
            <h2 id="waystation-craft-title" className="font-display text-2xl sm:text-3xl font-bold">
              Admin&apos;s Waystation Matrix &amp; ANA Hearth Craft
            </h2>
            <p id="waystation-craft-desc" className="text-sm text-[var(--text-secondary)] mt-1">
              Waystation Restoration Tier {currentTier} of 3 · Agnostic Nutrient Architecture (ANA Tiers 1–14) · 100% Offline
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close Waystation Crafting"
            className="min-touch px-4 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-2 text-sm shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            Close
          </button>
        </div>

        {/* SECTION 1: Admin's 3-Tier Waystation Restoration Ladder */}
        <section aria-labelledby="restoration-ladder-heading" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="restoration-ladder-heading" className="font-display text-xl font-bold inline-flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              Waystation Shelter Restoration (Hearth Core → Rowan Perimeter → Lantern Beacon)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {WAYSTATION_RESTORATION_TIERS.map((tier) => {
              const built = currentTier >= tier.tierNumber;
              const prereqMet =
                tier.tierNumber === 1
                  ? true
                  : tier.tierNumber === 2
                  ? currentTier >= 1 && progress.hasRowanSprig
                  : currentTier >= 2 && progress.hasMoonGlassLens;

              return (
                <article
                  key={tier.id}
                  className={`theme-surface-elevated rounded-xl p-4 flex flex-col justify-between gap-3 border ${
                    built ? 'border-[var(--accent-primary)]' : 'border-[var(--border-subtle)]'
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tabular font-bold text-[var(--accent-primary)]">
                        {built ? 'BUILT' : prereqMet ? 'READY TO BUILD' : 'LOCKED'}
                      </span>
                      {built ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      ) : tier.tierNumber === 2 ? (
                        <Shield className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                      ) : (
                        <Flame className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                      )}
                    </div>
                    <h4 className="font-display text-base font-bold">{tier.name}</h4>
                    <p className="text-xs text-[var(--text-muted)]">{tier.requirementLabel}</p>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] mt-1">
                      {tier.effectSummary}
                    </p>
                    <p className="text-xs italic text-[var(--text-secondary)]">
                      {tier.folkloreNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={built || !prereqMet}
                    onClick={() => onUpgradeWaystation(tier.id)}
                    className={`min-touch px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-55 ${
                      built ? 'theme-btn-secondary' : 'theme-btn-primary'
                    }`}
                  >
                    {built
                      ? 'Restoration Complete'
                      : prereqMet
                      ? `Build ${tier.name}`
                      : 'Requirements Needed'}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: Agnostic Nutrient Architecture (ANA) Field Crafting */}
        <section aria-labelledby="ana-recipes-heading" className="flex flex-col gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div>
            <h3 id="ana-recipes-heading" className="font-display text-xl font-bold inline-flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              Agnostic Nutrient Architecture (ANA) · Hearth Rations &amp; Poultices
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Deterministic highland fuel &amp; hospitality provisions stabilizing the party without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ANA_CRAFTING_RECIPES.map((recipe) => {
              const unlocked =
                !recipe.requiresFlag ||
                (recipe.requiresFlag === 'cranberry' && adventure.hasCranberryBadge) ||
                (recipe.requiresFlag === 'cloudberry' && adventure.hasCloudberryBadge) ||
                (recipe.requiresFlag === 'rowan' && progress.hasRowanSprig);

              return (
                <article
                  key={recipe.id}
                  className="theme-surface-elevated rounded-xl p-4 flex flex-col justify-between gap-3 border border-[var(--border-subtle)]"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-mono-tabular font-semibold text-[var(--accent-primary)]">
                      {recipe.anaTier} · {recipe.anaPriority}
                    </span>
                    <h4 className="font-display text-base font-bold">{recipe.name}</h4>
                    <p className="text-xs text-[var(--text-secondary)]">{recipe.description}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      <strong className="text-[var(--text-primary)]">Somatic Calibration:</strong>{' '}
                      {recipe.somaticMeasure}
                    </p>
                    <p className="text-xs text-[var(--text-primary)] font-semibold">
                      {recipe.effectLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onCraftRecipe(recipe)}
                    className={`min-touch px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 ${
                      unlocked ? 'theme-btn-primary' : 'theme-btn-secondary'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {unlocked ? `Craft ${recipe.name}` : recipe.ingredientsLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Somatic Calibration Reference */}
        <section aria-labelledby="somatic-ref-heading" className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-2">
          <h3 id="somatic-ref-heading" className="font-display text-base font-bold">
            ANA Somatic Calibration Reference
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            {SOMATIC_CALIBRATION_GLOSSARY.map((item) => (
              <div key={item.name} className="p-2 rounded bg-black/20 border border-[var(--border-subtle)]">
                <span className="font-bold text-[var(--text-primary)]">{item.name}: </span>
                <span className="text-[var(--text-secondary)]">{item.detail}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
