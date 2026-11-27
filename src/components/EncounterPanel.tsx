import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Eye,
  Heart,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import { ASSET_PATHS } from '../data/glenSloyData';
import {
  TRI_PATH_CREATURES,
  TriPathActionId,
} from '../engine/encounterStateMachine';
import { WeirdlingSpec } from '../engine/wrdlnkdnEngine';
import {
  ActiveEncounter,
  PartyMember,
  SliceProgress,
} from '../types/game';

interface EncounterPanelProps {
  encounter: NonNullable<ActiveEncounter>;
  party: PartyMember[];
  progress: SliceProgress;
  activeWeirdling?: WeirdlingSpec | null;
  onBrunaidhAction: (action: 'prime_inspect' | 'admin_hearth' | 'offer_coin' | 'offer_oatcake' | 'finish') => void;
  onRedcapAction: (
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
  ) => void;
  onWeirdlingAssist?: () => void;
  onFinishRedcap: () => void;
  onTriPathAction?: (memberId: 'prime' | 'admin' | 'sage', action: TriPathActionId) => void;
  onFinishTriPath?: () => void;
  onThunderwordDisengage: () => void;
}

export const EncounterPanel: React.FC<EncounterPanelProps> = ({
  encounter,
  party,
  progress,
  activeWeirdling,
  onBrunaidhAction,
  onRedcapAction,
  onWeirdlingAssist,
  onFinishRedcap,
  onTriPathAction,
  onFinishTriPath,
  onThunderwordDisengage,
}) => {
  if (encounter.type === 'brunaidh') {
    return (
      <section
        aria-labelledby="encounter-heading"
        className="theme-surface rounded-xl p-5 sm:p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 rounded-lg overflow-hidden border-2 border-[var(--border-strong)] bg-[#1b140e]">
            <img
              src={ASSET_PATHS.brunaidh}
              alt="A shy weathered Scottish Brunaidh hearth spirit wearing rough brown wool and clutching a birch-twig broom beside warm peat embers."
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pixel-art"
            />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              Seelie Hearth Encounter · Turn-Based Parley · Zero Time Pressure
            </p>
            <h2 id="encounter-heading" className="font-display text-2xl sm:text-3xl font-bold mt-1">
              The Brùnaidh at the Hearth
            </h2>
            <p aria-live="polite" className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              {encounter.step === 'intro'
                ? 'A shy, weathered hearth spirit steps halfway out of the shadows, clutching a birch broom. It eyes your boots and your pack, waiting to see if you know your Highland manners.'
                : encounter.outcome === 'befriended'
                ? 'The Brùnaidh relaxes, nods once in quiet dignity, and sweeps the whole bothy spotless in a blink. A warm Moon-Glass Lens now rests on the hearthstone.'
                : 'The Brùnaidh bristles at the sight of wages and vanishes into the peat smoke, leaving only a faint chalk mark pointing toward the standing stone.'}
            </p>
            <div className="mt-3 text-xs font-mono-tabular text-[var(--text-muted)] flex flex-wrap gap-3">
              <span>Court: Seelie (Hospitality Bound)</span>
              <span aria-hidden="true">·</span>
              <span>
                Posture: {encounter.step === 'resolved' ? 'Resolved' : 'Watchful & Polite'}
              </span>
            </div>
          </div>
        </div>

        {encounter.step === 'intro' ? (
          <div className="flex flex-col gap-4 pt-3 border-t border-[var(--border-subtle)]">
            <h3 className="text-base font-bold font-sans">Choose Party Actions</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={encounter.inspectedByPrime}
                onClick={() => onBrunaidhAction('prime_inspect')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 disabled:opacity-55 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-2">
                  <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Prime · Inspect Hearth Clues {encounter.inspectedByPrime ? '(Done)' : ''}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Read the broom marks and check for folk hospitality cues.
                </span>
              </button>

              <button
                type="button"
                disabled={encounter.hearthSteadiedByAdmin}
                onClick={() => onBrunaidhAction('admin_hearth')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 disabled:opacity-55 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-2">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Admin · Stow Cold Iron &amp; Tend Fire {encounter.hearthSteadiedByAdmin ? '(Done)' : ''}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Keep iron politely tucked away and steady the warm peat embers.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onBrunaidhAction('offer_oatcake')}
                className="min-touch p-4 rounded-lg theme-btn-primary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-2">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Sage · Parley: Leave Oatcake &amp; Bowl of Cream
                </span>
                <span className="text-xs opacity-90">
                  Set down a quiet hospitality offering beside the hearth without asking for a favor.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onBrunaidhAction('offer_coin')}
                className="min-touch p-4 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Sage · Parley: Offer Silver Sixpence &amp; Spare Shirt
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Try paying the spirit directly with coin and fresh clothing for its work.
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              +45 Exploration &amp; Parley XP awarded to the triad.
            </p>
            <button
              type="button"
              onClick={() => onBrunaidhAction('finish')}
              className="min-touch px-6 py-3 rounded-lg theme-btn-primary inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Return to Glen Sloy
            </button>
          </div>
        )}
      </section>
    );
  }

  // TRI-PATH ZERO-REFLEX ENCOUNTER (Parley / Ward / Battle with Strictly Equal XP)
  if (encounter.type === 'tri_path') {
    const def = TRI_PATH_CREATURES[encounter.creatureId];
    const activeMember = party[encounter.activeMemberIndex] || party[0];
    const hpPct = Math.max(0, Math.round((encounter.enemyHp / encounter.enemyMaxHp) * 100));
    const parleyPct = Math.min(100, Math.max(0, Math.round(encounter.parleyTrust)));
    const wardPct = Math.min(100, Math.max(0, Math.round(encounter.wardSeal)));

    const actionMeta: Record<
      'prime' | 'admin' | 'sage',
      {
        parleyTitle: string;
        parleyDesc: string;
        wardTitle: string;
        wardDesc: string;
        battleTitle: string;
        battleDesc: string;
      }
    > = {
      prime: {
        parleyTitle: 'Parley · Read Spirit Rhythm (0 Resolve)',
        parleyDesc: 'Lower the Unky-Board politely, scan weaknesses, and build Parley Trust.',
        wardTitle: 'Ward · Glitch-Scan Glamour Break (0 Resolve)',
        wardDesc: 'Expose deceptive mist/mimicry and advance the Ward Seal cleanly.',
        battleTitle: 'Battle · Static Flick Burst (0 Resolve)',
        battleDesc: 'Deliver a crisp turn-based kinetic strike (boosted after Glitch-Scan).',
      },
      admin: {
        parleyTitle: 'Parley · Stow Cold Iron & Hold Calm (0 Resolve)',
        parleyDesc: 'Button the iron pouch shut in Highland courtesy while protecting the triad.',
        wardTitle: `Ward · ${progress.hasRowanSprig ? 'Rowan & Salt Ring' : 'Iron & Salt Line'} (0 Resolve)`,
        wardDesc: 'Halves incoming strain for 3 turns and surges Ward Seal progress.',
        battleTitle: 'Battle · Cold Iron Counter-Strike (4 Resolve)',
        battleDesc: 'Heavy tactical counter-blow while drawing pressure onto Admin.',
      },
      sage: {
        parleyTitle: 'Parley · Spoken Old Law & Courtesy (0 Resolve)',
        parleyDesc: 'Recite authentic Highland covenants and hospitality etiquette for major Trust.',
        wardTitle: 'Ward · Anchor Boundary Law (0 Resolve)',
        wardDesc: 'Seal the spirit’s threshold with Gaelic boundary oaths (boosted with Rowan Ward).',
        battleTitle: 'Battle · Staff of D20s Probability Wave (6 Resolve)',
        battleDesc: 'Spin the Staff of D20s for turn-based tactical damage.',
      },
    };

    const currentMeta = actionMeta[activeMember.id];

    return (
      <section
        aria-labelledby="tripath-heading"
        className="theme-surface rounded-xl p-5 sm:p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                {def.court} Court · {def.locationLabel} · Turn {encounter.turn} · Zero-Reflex State Machine
              </p>
              <h2 id="tripath-heading" className="font-display text-2xl sm:text-3xl font-bold mt-0.5">
                {def.name}
              </h2>
              <p className="text-xs font-mono-tabular text-[var(--text-secondary)] mt-0.5">
                {def.gaelicTitle}
              </p>
            </div>

            <div className="theme-surface-elevated rounded-lg px-3.5 py-2 text-xs text-[var(--text-primary)] border border-[var(--border-strong)]">
              <strong>Equal Progression Parity:</strong> Parley, Ward, or Battle all grant{' '}
              <span className="font-mono-tabular font-bold">+{def.equalXpReward} XP</span> &amp;{' '}
              <span className="font-semibold">{def.equalRewardItem.name}</span>.
            </div>
          </div>

          {/* 3 Equal-Track Progress Gauges (Non-color-only, full ARIA progressbars) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="theme-surface-elevated rounded-lg p-3">
              <div className="flex flex-wrap justify-between gap-1 text-xs font-bold mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Parley Trust
                </span>
                <span className="font-mono-tabular">{parleyPct} / 100</span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden"
                role="progressbar"
                aria-label="Parley Trust progress toward peaceful resolution"
                aria-valuenow={parleyPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[#4ade80] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${parleyPct / 100})` }}
                />
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">{def.parleyHint}</p>
            </div>

            <div className="theme-surface-elevated rounded-lg p-3">
              <div className="flex flex-wrap justify-between gap-1 text-xs font-bold mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Ward Seal
                </span>
                <span className="font-mono-tabular">{wardPct} / 100</span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden"
                role="progressbar"
                aria-label="Ward Seal progress toward boundary resolution"
                aria-valuenow={wardPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[#68b5ff] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${wardPct / 100})` }}
                />
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">{def.wardHint}</p>
            </div>

            <div className="theme-surface-elevated rounded-lg p-3">
              <div className="flex flex-wrap justify-between gap-1 text-xs font-bold mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Battle HP
                </span>
                <span className="font-mono-tabular">
                  {encounter.enemyHp} / {encounter.enemyMaxHp} ({hpPct}%)
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden"
                role="progressbar"
                aria-label={`${def.name} Battle HP remaining`}
                aria-valuenow={encounter.enemyHp}
                aria-valuemin={0}
                aria-valuemax={encounter.enemyMaxHp}
              >
                <div
                  className="h-full bg-[#e05263] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${hpPct / 100})` }}
                />
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">{def.battleHint}</p>
            </div>
          </div>

          {/* Live Screen-Reader Narrative & Conditions */}
          <div
            aria-live="polite"
            className="theme-surface-elevated rounded-lg p-3.5 text-xs sm:text-sm text-[var(--text-secondary)] flex flex-col gap-1.5"
          >
            <p className="text-[var(--text-primary)] leading-relaxed">{encounter.lastTurnSummary}</p>
            <p>
              <strong className="text-[var(--text-primary)]">Spirit Posture:</strong>{' '}
              {encounter.enemyTelegraph}
            </p>
            <p>
              <strong className="text-[var(--text-primary)]">Active Conditions:</strong>{' '}
              {encounter.wardShieldTurns > 0
                ? `Rowan/Salt Boundary Active (${encounter.wardShieldTurns} turns left — strain halved)`
                : 'No Boundary Shield'}
              {' · '}
              {encounter.holdingLine ? 'Admin Holding Perimeter' : 'Balanced Triad Stance'}
              {' · '}
              {encounter.scanned ? 'Glitch-Scan Logged' : 'Unscanned'}
            </p>
            {encounter.scanned && (
              <p className="text-[var(--text-primary)]">
                <strong>Glitch-Scan Telemetry:</strong> {def.scanReadout}
              </p>
            )}
          </div>
        </div>

        {!encounter.resolved ? (
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold">
                Active Turn: {activeMember.name} ({activeMember.aspect})
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono-tabular text-[var(--text-secondary)]">
                  Resolve: {activeMember.resolve} / {activeMember.maxResolve}
                </span>
                <button
                  type="button"
                  onClick={onThunderwordDisengage}
                  className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
                >
                  Osgood-Rupert Air-Gap (Retreat Safely)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onTriPathAction?.(activeMember.id, 'parley_action')}
                className="min-touch p-3.5 rounded-lg theme-btn-primary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {currentMeta.parleyTitle}
                </span>
                <span className="text-xs opacity-90">{currentMeta.parleyDesc}</span>
              </button>

              <button
                type="button"
                onClick={() => onTriPathAction?.(activeMember.id, 'ward_action')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {currentMeta.wardTitle}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{currentMeta.wardDesc}</span>
              </button>

              <button
                type="button"
                onClick={() => onTriPathAction?.(activeMember.id, 'battle_action')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Swords className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {currentMeta.battleTitle}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{currentMeta.battleDesc}</span>
              </button>

              <button
                type="button"
                onClick={() => onTriPathAction?.(activeMember.id, 'support_heal')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ANA Hearth Support (6 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Share warm Highland nourishment to restore HP across Prime, Admin, and Sage.
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-xl font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                Resolved via{' '}
                {encounter.victoryPath === 'parley'
                  ? 'Diplomatic Parley'
                  : encounter.victoryPath === 'ward'
                  ? 'Boundary Ward'
                  : 'Turn-Based Battle'}
                !
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Equal reward granted: +{def.equalXpReward} XP to the triad &amp;{' '}
                <strong>{def.equalRewardItem.name}</strong> added to your pack.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onFinishTriPath?.()}
              className="min-touch px-6 py-3 rounded-lg theme-btn-primary text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Return to Highlands</span>
            </button>
          </div>
        )}
      </section>
    );
  }

  // REDCAP ENCOUNTER (Scene 5)
  const activeMember = party[encounter.activeMemberIndex] || party[0];
  const hpPct = Math.max(0, Math.round((encounter.redcapHp / encounter.redcapMaxHp) * 100));
  const resolvePct = Math.max(
    0,
    Math.round((encounter.redcapResolve / encounter.redcapMaxResolve) * 100)
  );

  return (
    <section
      aria-labelledby="redcap-heading"
      className="theme-surface rounded-xl p-5 sm:p-6 flex flex-col gap-5"
    >
      {/* Enemy Header */}
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-lg overflow-hidden border-2 border-[var(--danger-border)] bg-[#0f1622]">
          <img
            src={ASSET_PATHS.redcap}
            alt="A hunched Border Redcap goblin in a tattered dark crimson wool cap gripping an iron-headed pike outside the moonlit ruined peel tower."
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_64%] scale-105 pixel-art"
          />
        </div>

        <div className="flex-1 w-full flex flex-col gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              Unseelie Turn-Based Encounter · Turn {encounter.turn} · Enemy Waits Politely
            </p>
            <h2 id="redcap-heading" className="font-display text-2xl sm:text-3xl font-bold mt-0.5">
              Border Redcap of the Peel Tower
            </h2>
          </div>

          {/* Non-color-only Dual Gauges (Battle HP + Ward/Parley Resolve) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="theme-surface-elevated rounded-lg p-3">
              <div className="flex flex-wrap justify-between gap-1 text-xs font-bold mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Battle HP
                </span>
                <span className="font-mono-tabular">
                  {encounter.redcapHp} / {encounter.redcapMaxHp} ({hpPct}%)
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden"
                role="progressbar"
                aria-label="Border Redcap HP"
                aria-valuenow={encounter.redcapHp}
                aria-valuemin={0}
                aria-valuemax={encounter.redcapMaxHp}
              >
                <div
                  className="h-full bg-[#e05263] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${hpPct / 100})` }}
                />
              </div>
            </div>

            <div className="theme-surface-elevated rounded-lg p-3">
              <div className="flex flex-wrap justify-between gap-1 text-xs font-bold mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Ward Resolve (Drive Back)
                </span>
                <span className="font-mono-tabular">
                  {encounter.redcapResolve} / {encounter.redcapMaxResolve} ({resolvePct}%)
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden"
                role="progressbar"
                aria-label="Border Redcap Resolve"
                aria-valuenow={encounter.redcapResolve}
                aria-valuemin={0}
                aria-valuemax={encounter.redcapMaxResolve}
              >
                <div
                  className="h-full bg-[#68b5ff] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${resolvePct / 100})` }}
                />
              </div>
            </div>
          </div>

          {/* Explicit text states (WCAG 1.4.1 non-color-only) */}
          <div aria-live="polite" className="text-xs sm:text-sm text-[var(--text-secondary)] flex flex-col gap-1">
            <p>
              <strong className="text-[var(--text-primary)]">Active Conditions:</strong>{' '}
              {encounter.rowanWardTurns > 0
                ? `Rowan Ward Active (${encounter.rowanWardTurns} turns left — enemy damage halved & Old Law boosted)`
                : 'No Rowan Ward'}
              {' · '}
              {encounter.holdingLine ? 'Admin Holding the Line' : 'Standard Formation'}
              {' · '}
              {encounter.glamourActive ? 'Tower Shadow Glamour Active' : 'Glamour Broken'}
            </p>
            {encounter.scanned && (
              <p className="text-[var(--text-primary)]">
                <strong>Glitch-Scan Readout:</strong> Heavy iron boots make him slow. Vulnerable to
                Cold Iron, Rowan Wards, and Spoken Highland Law.
              </p>
            )}
            <p>
              <strong className="text-[var(--text-primary)]">Redcap Posture:</strong>{' '}
              {encounter.redcapTelegraph}
            </p>
          </div>
        </div>
      </div>

      {/* Turn-Based Party Command Menu */}
      {!encounter.resolved ? (
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold">
              Active Turn: {activeMember.name} ({activeMember.aspect})
            </h3>
            <span className="text-xs font-mono-tabular text-[var(--text-secondary)]">
              Resolve available: {activeMember.resolve} / {activeMember.maxResolve}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {activeWeirdling && onWeirdlingAssist ? (
              <button
                type="button"
                disabled={Boolean(encounter.weirdlingAssistUsed)}
                onClick={onWeirdlingAssist}
                className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-55 cursor-pointer"
              >
                <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                {encounter.weirdlingAssistUsed
                  ? `${activeWeirdling.name} Assist Used`
                  : `Luggage Assist: ${activeWeirdling.boon.title} (${activeWeirdling.name})`}
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onThunderwordDisengage}
              className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
            >
              Osgood-Rupert Air-Gap (Retreat to Hearth Safely)
            </button>
          </div>

          {activeMember.id === 'prime' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onRedcapAction('prime', 'glitch_scan')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Glitch-Scan (0 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Post Redcap folklore weaknesses &amp; boost party accuracy.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('prime', 'static_flick')}
                className="min-touch p-3.5 rounded-lg theme-btn-primary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Swords className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Static Flick (0 Resolve)
                </span>
                <span className="text-xs opacity-90">
                  Quick burst strike off the hovering Unky-Board.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('prime', 'break_glamour')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Break Glamour (6 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Strip misleading tower shadows and shake Redcap Resolve.
                </span>
              </button>
            </div>
          )}

          {activeMember.id === 'admin' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onRedcapAction('admin', 'rowan_ward')}
                className="min-touch p-3.5 rounded-lg theme-btn-primary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Rowan Ward ({progress.hasRowanSprig ? 'Rowan Sprig Ready' : 'Field Charm'})
                </span>
                <span className="text-xs opacity-90">
                  Halve Redcap damage for 3 turns &amp; amplify Sage&apos;s Old Law.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('admin', 'hold_line')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Hold the Line (0 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Draw the Redcap&apos;s pike onto Admin&apos;s fortified guard.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('admin', 'cold_iron')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Swords className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Cold Iron Strike (4 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Heavy counter-blow with a cold iron spike from the bandolier.
                </span>
              </button>
            </div>
          )}

          {activeMember.id === 'sage' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onRedcapAction('sage', 'old_law')}
                className="min-touch p-3.5 rounded-lg theme-btn-primary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Speak the Old Law (Ward Path)
                </span>
                <span className="text-xs opacity-90">
                  Recite the Highland boundary oath to drive the Redcap back peacefully.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('sage', 'hearth_mend')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Hearth Mend (8 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Restore HP across Prime, Admin, and Sage with herbal warmth.
                </span>
              </button>

              <button
                type="button"
                onClick={() => onRedcapAction('sage', 'd20_cast')}
                className="min-touch p-3.5 rounded-lg theme-btn-secondary text-left flex flex-col gap-1 cursor-pointer"
              >
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  D20 Cast (6 Resolve)
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Roll the Staff of D20s for probability damage &amp; high-roll crits.
                </span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              {encounter.victoryPath === 'warded'
                ? 'Redcap Driven Back by Ward & Old Law!'
                : 'Border Redcap Defeated in Turn-Based Battle!'}
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Equal reward granted (+90 XP to all three party members). The Peel Tower Lookout is now clear.
            </p>
          </div>
          <button
            type="button"
            onClick={onFinishRedcap}
            className="min-touch px-6 py-3 rounded-lg theme-btn-primary text-sm cursor-pointer"
          >
            Climb to Peel Tower Lookout
          </button>
        </div>
      )}
    </section>
  );
};
