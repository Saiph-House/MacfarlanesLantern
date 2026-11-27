import React from 'react';
import {
  Compass,
  Flame,
  Lock,
  MapPin,
  Moon,
  Navigation,
  Wrench,
} from 'lucide-react';
import { ADVENTURE_ROOMS, RoomExit } from '../data/macfarlaneWorld';
import { TIME_METADATA } from '../data/glenSloyData';
import {
  AdventureRoomId,
  AdventureState,
  SliceProgress,
  TimeOfDay,
} from '../types/game';

interface AccessibleLandmarkCompassProps {
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  adventure: AdventureState;
  progress: SliceProgress;
  timeOfDay: TimeOfDay;
  onTravelExit: (exit: RoomExit) => void;
  onFastTravelRoom: (roomId: AdventureRoomId) => void;
  onOpenCrafting: () => void;
}

const DIRECTION_ORDER: Record<RoomExit['direction'], string> = {
  north: 'North',
  south: 'South',
  east: 'East',
  west: 'West',
  special: 'Crossing',
};

export const AccessibleLandmarkCompass: React.FC<AccessibleLandmarkCompassProps> = ({
  headingRef,
  adventure,
  progress,
  timeOfDay,
  onTravelExit,
  onFastTravelRoom,
  onOpenCrafting,
}) => {
  const currentRoom = ADVENTURE_ROOMS[adventure.currentRoomId];
  const timeMeta = TIME_METADATA[timeOfDay];
  const isMoonReveal =
    progress.hasMoonGlassLens &&
    (timeOfDay === 'dusk' || timeOfDay === 'night' || timeOfDay === 'full_moon');

  const visitedRoomDefs = adventure.visitedRooms
    .filter((id) => id !== adventure.currentRoomId)
    .map((id) => ADVENTURE_ROOMS[id]);

  return (
    <section
      id="command-deck"
      aria-labelledby="landmark-compass-heading"
      className="theme-surface rounded-xl p-4 flex flex-col gap-3.5"
    >
      {/* Plain-Text Orientation Header (TalkBack / Screen-Reader Parity) */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
        <h2
          id="landmark-compass-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-lg font-bold inline-flex items-center gap-2"
        >
          <Compass className="w-5 h-5 shrink-0" aria-hidden="true" />
          Accessible Landmark Compass
        </h2>
        <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
          48dp Single-Tap · TalkBack Ready
        </span>
      </div>

      {/* Live Spoken Orientation Readout */}
      <div
        aria-live="polite"
        className="theme-surface-elevated rounded-lg p-3 text-xs sm:text-sm flex flex-col gap-1.5"
      >
        <p className="font-bold text-[var(--text-primary)]">
          Current Bearing: {currentRoom.name} ({currentRoom.gaelicName})
        </p>
        <p className="text-[var(--text-secondary)]">
          Sky: {timeMeta.label} · Lantern Flame: {adventure.lanternOil}% · Waystation Tier:{' '}
          {adventure.waystationTier}/3 · Discovered Regions: {adventure.visitedRooms.length}/8
        </p>
        <p className="text-[var(--text-secondary)]">
          {currentRoom.exits.length} direct route{currentRoom.exits.length === 1 ? '' : 's'} available
          from this bearing.
        </p>
      </div>

      {/* Direct Cardinal Exits */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Direct Compass Bearings
        </h3>
        <div className="flex flex-col gap-2">
          {currentRoom.exits.map((exit) => {
            const locked =
              (exit.unlockRequirement === 'ferry' && !adventure.ferryWinchRepairedByAdmin) ||
              (exit.unlockRequirement === 'moon_lens' && !isMoonReveal);
            const effectiveCost =
              adventure.waystationTier >= 3
                ? Math.max(2, Math.ceil(exit.travelOilCost * 0.5))
                : exit.travelOilCost;

            return (
              <button
                key={`${exit.direction}-${exit.targetRoomId}`}
                type="button"
                onClick={() => onTravelExit(exit)}
                aria-label={`${DIRECTION_ORDER[exit.direction]} to ${ADVENTURE_ROOMS[exit.targetRoomId].name}. ${
                  locked ? 'Locked route, tap for guidance' : `Costs ${effectiveCost} percent lantern oil`
                }`}
                className={`min-touch px-3.5 py-3 rounded-lg text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                  locked ? 'theme-btn-secondary opacity-85' : 'theme-btn-primary'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold inline-flex items-start gap-2">
                    {locked ? (
                      <Lock className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    ) : exit.unlockRequirement === 'moon_lens' ? (
                      <Moon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Navigation className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {DIRECTION_ORDER[exit.direction]}: {ADVENTURE_ROOMS[exit.targetRoomId].name}
                    </span>
                  </div>
                  <p className={`text-xs mt-0.5 ${locked ? 'text-[var(--text-secondary)]' : 'opacity-90'}`}>
                    {locked
                      ? 'Route currently blocked — tap for plain-text guidance'
                      : `${ADVENTURE_ROOMS[exit.targetRoomId].regionLabel}`}
                  </p>
                </div>
                <span className="text-xs font-mono-tabular shrink-0">
                  {locked ? 'Locked' : `-${effectiveCost}% Oil`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Waystation Craft Quick Access */}
      <button
        type="button"
        onClick={onOpenCrafting}
        className="min-touch px-3.5 py-2.5 rounded-lg theme-btn-secondary text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer"
      >
        <span className="text-sm font-bold inline-flex items-start gap-2 min-w-0 flex-1">
          <Wrench className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Waystation Craft &amp; ANA Rations (Tier {adventure.waystationTier}/3)</span>
        </span>
        <span className="text-xs font-mono-tabular text-[var(--accent-primary)] shrink-0">Open</span>
      </button>

      {/* Discovered Landmarks Fast-Travel List (Zero-Gesture Accessibility Parity) */}
      {visitedRoomDefs.length > 0 && (
        <div className="flex flex-col gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Return to Discovered Landmarks ({visitedRoomDefs.length})
          </h3>
          <div className="flex flex-col gap-1.5">
            {visitedRoomDefs.map((rm) => (
              <button
                key={rm.id}
                type="button"
                onClick={() => onFastTravelRoom(rm.id)}
                aria-label={`Return directly to ${rm.name}`}
                className="min-touch px-3.5 py-2.5 rounded-lg theme-btn-secondary text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-semibold inline-flex items-start gap-2 min-w-0 flex-1">
                  {rm.id === 'waystation_bothy' || rm.id === 'green_dragon_hollow' ? (
                    <Flame className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  ) : (
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{rm.name}</span>
                </span>
                <span className="text-xs font-mono-tabular text-[var(--text-muted)] shrink-0">
                  Go
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
