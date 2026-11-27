import React, { useEffect, useRef } from 'react';
import { GLEN_LANDMARKS, GRID_SIZE, TIME_METADATA } from '../data/glenSloyData';
import {
  FocalObserverId,
  getEnvironmentalBleed,
  resolveQuantumObserverRita,
  TonalGelId,
} from '../engine/clockworkRulesEngine';
import { CHASSIS_FINISH_META, WeirdlingSpec } from '../engine/wrdlnkdnEngine';
import { GridPos, SliceProgress, TimeOfDay } from '../types/game';

interface IsometricGlenCanvasProps {
  playerPos: GridPos;
  timeOfDay: TimeOfDay;
  progress: SliceProgress;
  focalObserver: FocalObserverId;
  tonalGel: TonalGelId;
  primeThrottled: boolean;
  reducedMotion: boolean;
  activeWeirdling?: WeirdlingSpec | null;
  onTileTap: (pos: GridPos) => void;
}

const TILE_W = 54;
const TILE_H = 27;

export function isLochTile(x: number, y: number): boolean {
  return (x <= 1 && y >= 7) || (x <= 3 && y >= 10) || (x === 0 && y >= 6);
}

export function isPeatBogTile(x: number, y: number): boolean {
  return (x === 3 && y === 8) || (x === 2 && y === 8) || (x === 3 && y === 9);
}

function isDroveRoadTile(x: number, y: number): boolean {
  return (x === 5 && y >= 4 && y <= 8) || (y === 6 && x >= 2 && x <= 9);
}

function isFairyRoadTile(x: number, y: number): boolean {
  return x === 5 && y >= 1 && y <= 4;
}

function isRidgeTile(x: number, y: number): boolean {
  return y <= 2 && x >= 3 && x <= 7;
}

export const IsometricGlenCanvas: React.FC<IsometricGlenCanvasProps> = ({
  playerPos,
  timeOfDay,
  progress,
  focalObserver,
  tonalGel,
  primeThrottled,
  reducedMotion,
  activeWeirdling,
  onTileTap,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isMoonReveal =
    progress.hasMoonGlassLens &&
    (timeOfDay === 'dusk' || timeOfDay === 'night' || timeOfDay === 'full_moon');

  // Rita is visible whenever the Fairy Road opens OR when Em's Sight pierces the veil
  const ritaVisible = isMoonReveal || focalObserver === 'em_sight';

  const toScreen = (x: number, y: number, width: number, originY: number) => {
    const sx = width / 2 + (x - y) * (TILE_W / 2);
    const sy = originY + (x + y) * (TILE_H / 2);
    return { sx, sy };
  };

  const handlePointerClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;
    const originY = 76;

    const dx = px - canvas.width / 2;
    const dy = py - originY;
    const gx = Math.floor((dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2);
    const gy = Math.floor((dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2);

    if (gx >= 0 && gx < GRID_SIZE && gy >= 0 && gy < GRID_SIZE) {
      onTileTap({ x: gx, y: gy });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const ritaRender = resolveQuantumObserverRita(focalObserver);
    const bleed = getEnvironmentalBleed(focalObserver, primeThrottled);

    const draw = (nowMs: number) => {
      const t = reducedMotion ? 0 : nowMs / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const originY = 76;
      const meta = TIME_METADATA[timeOfDay];

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, meta.skyTop);
      skyGrad.addColorStop(0.55, meta.skyBottom);
      skyGrad.addColorStop(1, '#101b29');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Stars
      if (timeOfDay === 'night' || timeOfDay === 'full_moon' || timeOfDay === 'dusk') {
        ctx.fillStyle = 'rgba(244, 248, 255, 0.72)';
        const stars = [
          [70, 32], [140, 20], [220, 44], [310, 18], [460, 28],
          [540, 46], [610, 22], [680, 38], [115, 62], [585, 64],
        ];
        stars.forEach(([sx, sy], i) => {
          const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(t * 2 + i);
          ctx.globalAlpha = twinkle;
          ctx.fillRect(sx, sy, 2, 2);
        });
        ctx.globalAlpha = 1;
      }

      // Moon or Sun
      if (timeOfDay === 'full_moon' || timeOfDay === 'night') {
        const moonX = w - 98;
        const moonY = 52;
        const radius = timeOfDay === 'full_moon' ? 24 : 15;
        if (timeOfDay === 'full_moon') {
          const halo = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 74);
          halo.addColorStop(0, 'rgba(235, 245, 255, 0.55)');
          halo.addColorStop(1, 'rgba(235, 245, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(moonX, moonY, 74, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = timeOfDay === 'full_moon' ? '#f5f8ff' : '#c6d4ea';
        ctx.beginPath();
        ctx.arc(moonX, moonY, radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (timeOfDay === 'dawn' || timeOfDay === 'dusk') {
        const sunX = timeOfDay === 'dawn' ? 110 : w - 110;
        const sunY = 64;
        ctx.fillStyle = timeOfDay === 'dawn' ? '#ffd38a' : '#f28b50';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant Highland Ben Silhouettes
      ctx.fillStyle = timeOfDay === 'day' ? '#4a647a' : '#18243a';
      ctx.beginPath();
      ctx.moveTo(0, 128);
      ctx.lineTo(120, 74);
      ctx.lineTo(240, 108);
      ctx.lineTo(390, 58);
      ctx.lineTo(540, 96);
      ctx.lineTo(660, 68);
      ctx.lineTo(w, 122);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Isometric Tiles back-to-front
      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          const { sx, sy } = toScreen(x, y, w, originY);
          const isWater = isLochTile(x, y);
          const isBog = isPeatBogTile(x, y);
          const isRoad = isDroveRoadTile(x, y);
          const isFairy = isFairyRoadTile(x, y);
          const isRidge = isRidgeTile(x, y);
          const elevation = isRidge ? -9 : isWater ? 5 : isBog ? 2 : 0;

          let topColor = '#3f6247';
          let sideColor = '#284030';
          if (isWater) {
            const shimmer = Math.sin(t * 2.2 + x * 0.9 + y * 0.7) * 8;
            topColor =
              timeOfDay === 'full_moon'
                ? `rgb(${38 + shimmer}, ${76 + shimmer}, ${126 + shimmer})`
                : timeOfDay === 'night'
                ? `rgb(${18 + shimmer * 0.5}, ${38 + shimmer * 0.5}, ${74 + shimmer * 0.5})`
                : `rgb(${36 + shimmer * 0.6}, ${88 + shimmer * 0.6}, ${128 + shimmer * 0.6})`;
            sideColor = '#142a44';
          } else if (isBog) {
            topColor = '#2e453b';
            sideColor = '#1e2c26';
          } else if (isFairy && isMoonReveal) {
            const pulse = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.8 - y);
            topColor = `rgba(${162 + pulse * 40}, ${196 + pulse * 30}, 242, 0.92)`;
            sideColor = '#4f6d96';
          } else if (isRoad) {
            topColor = '#7d786a';
            sideColor = '#544f45';
          } else if (isRidge) {
            topColor = '#5d656f';
            sideColor = '#3a4149';
          } else {
            const isHeather = (x * 7 + y * 13) % 5 === 0;
            topColor = isHeather ? '#5c4b6e' : (x + y) % 2 === 0 ? '#3f6146' : '#37563e';
            sideColor = '#243a2b';
          }

          // Top diamond
          ctx.beginPath();
          ctx.moveTo(sx, sy + elevation);
          ctx.lineTo(sx + TILE_W / 2, sy + TILE_H / 2 + elevation);
          ctx.lineTo(sx, sy + TILE_H + elevation);
          ctx.lineTo(sx - TILE_W / 2, sy + TILE_H / 2 + elevation);
          ctx.closePath();
          ctx.fillStyle = topColor;
          ctx.fill();
          ctx.strokeStyle = 'rgba(10, 18, 28, 0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Glossy bog puddle glint for Liquid Physics readability
          if (isBog) {
            ctx.fillStyle = 'rgba(116, 178, 198, 0.42)';
            ctx.beginPath();
            ctx.ellipse(sx, sy + TILE_H / 2 + elevation, 12, 5, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          // Gladiator Fields (Sunflower Sanctuary) Pocket Overlay blooms on dry heather!
          if (
            progress.sunflowerSanctuaryActive &&
            !isWater &&
            !isBog &&
            !isRoad &&
            !isRidge &&
            (x + y * 3) % 3 === 0
          ) {
            ctx.fillStyle = '#3c7a3e';
            ctx.fillRect(sx - 1, sy + 2, 2, 9);
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(sx, sy + 1, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#5c3419';
            ctx.fillRect(sx - 1.5, sy - 0.5, 3, 3);
          }

          if (!isWater) {
            const thickness = isRidge ? 13 : 6;
            ctx.fillStyle = sideColor;
            ctx.beginPath();
            ctx.moveTo(sx - TILE_W / 2, sy + TILE_H / 2 + elevation);
            ctx.lineTo(sx, sy + TILE_H + elevation);
            ctx.lineTo(sx, sy + TILE_H + elevation + thickness);
            ctx.lineTo(sx - TILE_W / 2, sy + TILE_H / 2 + elevation + thickness);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.moveTo(sx + TILE_W / 2, sy + TILE_H / 2 + elevation);
            ctx.lineTo(sx, sy + TILE_H + elevation);
            ctx.lineTo(sx, sy + TILE_H + elevation + thickness);
            ctx.lineTo(sx + TILE_W / 2, sy + TILE_H / 2 + elevation + thickness);
            ctx.closePath();
            ctx.fill();
          }

          // Active player tile highlight in focal aura color
          if (x === playerPos.x && y === playerPos.y) {
            ctx.strokeStyle = bleed.primaryLightHex;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(sx, sy + elevation + 2);
            ctx.lineTo(sx + TILE_W / 2 - 3, sy + TILE_H / 2 + elevation);
            ctx.lineTo(sx, sy + TILE_H + elevation - 2);
            ctx.lineTo(sx - TILE_W / 2 + 3, sy + TILE_H / 2 + elevation);
            ctx.closePath();
            ctx.stroke();
          }

          // Landmarks
          if (x === 2 && y === 6) {
            const sway = reducedMotion ? 0 : Math.sin(t * 2) * 1.5;
            ctx.fillStyle = '#5a3b28';
            ctx.fillRect(sx - 3, sy - 16, 6, 24);
            ctx.fillStyle = '#2d5c37';
            ctx.beginPath();
            ctx.arc(sx + sway, sy - 20, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#d93829';
            [[-6, -24], [5, -18], [-2, -13], [7, -25], [-8, -16]].forEach(([bx, by]) => {
              ctx.fillRect(sx + bx + sway, sy + by, 3, 3);
            });
          }

          if (x === 5 && y === 9) {
            ctx.fillStyle = '#7b848f';
            ctx.fillRect(sx - 7, sy - 22, 14, 30);
            ctx.fillStyle = '#506e50';
            ctx.fillRect(sx - 7, sy - 22, 14, 6);
            if (progress.readStandingStone || isMoonReveal) {
              ctx.fillStyle = '#8fd3ff';
              ctx.fillRect(sx - 2, sy - 13, 4, 2);
              ctx.fillRect(sx - 3, sy - 8, 6, 2);
              ctx.fillRect(sx - 1, sy - 3, 2, 4);
            }
          }

          if (x === 9 && y === 6) {
            ctx.fillStyle = '#6c6862';
            ctx.fillRect(sx - 18, sy - 16, 36, 24);
            ctx.fillStyle = progress.bothyRestored ? '#7c4c2f' : '#4a4640';
            ctx.beginPath();
            ctx.moveTo(sx - 21, sy - 15);
            ctx.lineTo(sx, sy - 30);
            ctx.lineTo(sx + 21, sy - 15);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = progress.bothyRestored ? '#ffbd4a' : '#262320';
            ctx.fillRect(sx - 5, sy - 8, 10, 10);
            if (progress.bothyRestored) {
              const smokeOff = reducedMotion ? 0 : (t * 14) % 16;
              ctx.fillStyle = 'rgba(235, 240, 248, 0.55)';
              ctx.beginPath();
              ctx.arc(sx + 10, sy - 28 - smokeOff, 4, 0, Math.PI * 2);
              ctx.arc(sx + 13, sy - 36 - smokeOff * 0.8, 3, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          if (x === 5 && y === 1) {
            ctx.fillStyle = '#5c626d';
            ctx.fillRect(sx - 15, sy - 42, 30, 38);
            ctx.fillRect(sx - 15, sy - 48, 7, 7);
            ctx.fillRect(sx - 3, sy - 48, 7, 7);
            ctx.fillRect(sx + 8, sy - 45, 7, 4);
            ctx.fillStyle =
              progress.redcapOutcome !== 'none'
                ? '#ffd166'
                : isMoonReveal
                ? '#c43e3e'
                : '#1c2028';
            ctx.fillRect(sx - 5, sy - 18, 10, 14);
          }

          // V5_RITA (The Cait Sith) — Quantum Observer Effect + Dry-Stone Spatial Nullification!
          if (x === 7 && y === 3 && ritaVisible) {
            // Dry stone gatepost (zero water contact!)
            ctx.fillStyle = '#6b727a';
            ctx.fillRect(sx - 7, sy - 10, 14, 16);

            // Em's Un-Flattened Truth: casts a 2D cartoon shadow behind her
            if (ritaRender.mode === 'unflattened_truth') {
              ctx.fillStyle = 'rgba(12, 16, 28, 0.72)';
              ctx.fillRect(sx + 5, sy - 17, 9, 10);
              ctx.fillRect(sx + 5, sy - 20, 2, 3);
              ctx.fillRect(sx + 12, sy - 20, 2, 3);
            }

            // Sage Network Node or Em's Sight: glowing violet-gold geometric lattice aura
            if (ritaRender.mode === 'network_node' || ritaRender.mode === 'unflattened_truth') {
              const rot = reducedMotion ? 0 : t * 1.4;
              ctx.strokeStyle = '#c084fc';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              for (let i = 0; i < 4; i++) {
                const ang = rot + (i * Math.PI) / 2;
                const px = sx + Math.cos(ang) * 14;
                const py = sy - 14 + Math.sin(ang) * 10;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.stroke();
            }

            // Admin Tactical Panther: CRT-green perimeter scanline bracket
            if (ritaRender.mode === 'tactical_panther') {
              ctx.strokeStyle = '#4ade80';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(sx - 12, sy - 25, 24, 18);
            }

            // Prime Flat 2D Cartoon outline: high-contrast bright rim breaking 3D depth
            if (ritaRender.mode === 'cartoon_2d') {
              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = 2;
              ctx.strokeRect(sx - 6, sy - 20, 12, 11);
            }

            // Rita's Core Invariants: Jet-black body, white chest star, notched left ear, white-tipped back toes!
            ctx.fillStyle = '#090b10';
            ctx.fillRect(sx - 5, sy - 19, 10, 10);
            // Right ear (intact), Left ear (visibly notched!)
            ctx.fillRect(sx + 2, sy - 23, 3, 4);
            ctx.fillRect(sx - 5, sy - 22, 2, 3); // notched shorter left ear
            // White chest star
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(sx - 1, sy - 14, 2, 2);
            // White-tipped back toes only (front paws stay tactical black)
            ctx.fillRect(sx + 3, sy - 10, 2, 1.5);
            // Golden/yellow-green eyes
            ctx.fillStyle = '#d9f99d';
            ctx.fillRect(sx - 3, sy - 17, 2, 2);
            ctx.fillRect(sx + 1, sy - 17, 2, 2);
          }

          // Unnatural Fog over North Ridge if not yet parted
          if (!isMoonReveal && y <= 3 && x >= 3 && x <= 7) {
            const drift = reducedMotion ? 0 : Math.sin(t * 0.9 + x) * 6;
            ctx.fillStyle = 'rgba(182, 198, 218, 0.42)';
            ctx.beginPath();
            ctx.arc(sx + drift, sy - 6, 24, 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw Uncle Entity Triad + Environmental Bleed & Co-Presence Lighting Boundary
          if (x === playerPos.x && y === playerPos.y) {
            const bob = reducedMotion ? 0 : Math.sin(t * 5) * 1.2;
            const py = sy + elevation;

            // Environmental Bleed + Co-Presence Lighting Boundary (05_environmental_physics.xml)
            if (bleed.coPresenceBoundary) {
              // Left half: Prime electric-blue (or flat grey if throttled)
              const primeGlow = ctx.createRadialGradient(sx - 18, py - 2, 2, sx - 18, py - 2, 46);
              primeGlow.addColorStop(
                0,
                primeThrottled ? 'rgba(148, 163, 184, 0.3)' : 'rgba(56, 189, 248, 0.46)'
              );
              primeGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.fillStyle = primeGlow;
              ctx.beginPath();
              ctx.arc(sx - 18, py - 2, 46, 0, Math.PI * 2);
              ctx.fill();

              // Right half: Admin CRT-green
              const adminGlow = ctx.createRadialGradient(sx + 18, py - 2, 2, sx + 18, py - 2, 46);
              adminGlow.addColorStop(0, 'rgba(74, 222, 128, 0.42)');
              adminGlow.addColorStop(1, 'rgba(74, 222, 128, 0)');
              ctx.fillStyle = adminGlow;
              ctx.beginPath();
              ctx.arc(sx + 18, py - 2, 46, 0, Math.PI * 2);
              ctx.fill();

              // Crisp floor Lighting Boundary line where Prime blue & Admin green meet
              ctx.strokeStyle = 'rgba(248, 250, 252, 0.65)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(sx + 2, py - 4);
              ctx.lineTo(sx + 2, py + 24);
              ctx.stroke();
            } else {
              // Sage purple-gold nebulae OR Em silver-moss glow
              const auraGrad = ctx.createRadialGradient(sx, py - 2, 4, sx, py - 2, 62);
              auraGrad.addColorStop(
                0,
                focalObserver === 'sage'
                  ? 'rgba(192, 132, 252, 0.48)'
                  : 'rgba(134, 239, 172, 0.46)'
              );
              auraGrad.addColorStop(1, 'rgba(192, 132, 252, 0)');
              ctx.fillStyle = auraGrad;
              ctx.beginPath();
              ctx.arc(sx, py - 2, 62, 0, Math.PI * 2);
              ctx.fill();
            }

            // Warm MacFarlane's Lantern glow
            if (meta.lanternGlow > 0.1) {
              const rad = ctx.createRadialGradient(sx, py - 4, 4, sx, py - 4, 70);
              rad.addColorStop(0, `rgba(255, 200, 96, ${0.38 * meta.lanternGlow})`);
              rad.addColorStop(1, 'rgba(255, 200, 96, 0)');
              ctx.fillStyle = rad;
              ctx.beginPath();
              ctx.arc(sx, py - 4, 70, 0, Math.PI * 2);
              ctx.fill();
            }

            // Sage (back-left, royal purple robes + white hair + violet orb)
            ctx.fillStyle = '#5c2d91';
            ctx.fillRect(sx - 14, py - 11 + bob, 7, 12);
            ctx.fillStyle = '#f2f4f8';
            ctx.fillRect(sx - 13, py - 16 + bob, 5, 5);
            ctx.fillStyle = '#c58fff';
            ctx.fillRect(sx - 17, py - 14 + bob, 3, 3);

            // Admin (back-right, leather duster + matte-black cyber arm)
            ctx.fillStyle = '#6f4528';
            ctx.fillRect(sx + 7, py - 12 - bob * 0.5, 8, 13);
            ctx.fillStyle = '#9aa0a8';
            ctx.fillRect(sx + 8, py - 17 - bob * 0.5, 6, 5);
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(sx + 14, py - 9 - bob * 0.5, 2, 3);

            // Prime (front center — flat grey aura when Throttled, electric blue sparks when Overclocked)
            const inBogHoverFail =
              isBog &&
              focalObserver === 'prime' &&
              !(timeOfDay === 'full_moon' && !primeThrottled);
            const primeYOff = inBogHoverFail ? 3 : 0;

            ctx.fillStyle = primeThrottled ? '#64748b' : '#2563eb';
            ctx.fillRect(sx - 3, py - 14 - bob + primeYOff, 7, 12);
            ctx.fillStyle = primeThrottled ? '#94a3b8' : '#dc2626';
            ctx.fillRect(sx - 1, py - 12 - bob + primeYOff, 3, 7);
            ctx.fillStyle = primeThrottled ? '#cbd5e1' : '#38bdf8';
            ctx.fillRect(sx - 4, py - 20 - bob + primeYOff, 9, 5);
            if (!inBogHoverFail) {
              ctx.fillStyle = primeThrottled
                ? 'rgba(148, 163, 184, 0.65)'
                : 'rgba(56, 189, 248, 0.85)';
              ctx.fillRect(sx - 7, py - 1 - bob, 14, 3);
            }

            // Active WRDLNKDN v7.1 Travelling Luggage Briefcase Companion trotting behind the triad!
            if (activeWeirdling) {
              const wPal = CHASSIS_FINISH_META[activeWeirdling.chassisFinish];
              const wx = sx + 17;
              const wy = py + 2 + (reducedMotion ? 0 : Math.abs(Math.sin(t * 6)) * -1.5);
              // 1px vibration fringe halo
              ctx.fillStyle = wPal.fringeHex;
              ctx.fillRect(wx - 1, wy - 7, 14, 8);
              // Strictly 2:1 horizontal briefcase body
              ctx.fillStyle = wPal.frontHex;
              ctx.fillRect(wx, wy - 6, 12, 6);
              // Flap shadow & square black eyes
              ctx.fillStyle = '#000000';
              ctx.fillRect(wx, wy - 4, 12, 1);
              ctx.fillRect(wx + 3, wy - 6, 2, 2);
              ctx.fillRect(wx + 8, wy - 6, 2, 2);
              // Source Brown (#5D4037) handle
              ctx.fillStyle = '#5D4037';
              ctx.fillRect(wx + 4, wy - 8, 4, 2);
              // Oversized platform stompers (grounded!)
              ctx.fillStyle = wPal.stomperHex;
              ctx.fillRect(wx + 1, wy, 4, 3);
              ctx.fillRect(wx + 7, wy, 4, 3);
              // Twin vertical antennae + glowing cubes (highest points!)
              ctx.fillStyle = '#cbd5e1';
              ctx.fillRect(wx + 2, wy - 11, 1, 5);
              ctx.fillRect(wx + 9, wy - 11, 1, 5);
              ctx.fillStyle = wPal.antennaHex;
              ctx.fillRect(wx + 1, wy - 13, 3, 2);
              ctx.fillRect(wx + 8, wy - 13, 3, 2);
            }
          }
        }
      }

      // Base Time-of-Day lighting glaze
      ctx.fillStyle = meta.tintOverlay;
      ctx.fillRect(0, 0, w, h);

      // Optional Clockwork Tonal Gels (04_rendering_rules.xml)
      if (tonalGel === 'woodstock_resonance' || progress.sunflowerSanctuaryActive) {
        const woodGrad = ctx.createLinearGradient(0, 0, w, h);
        woodGrad.addColorStop(0, 'rgba(245, 166, 35, 0.16)');
        woodGrad.addColorStop(1, 'rgba(196, 85, 168, 0.14)');
        ctx.fillStyle = woodGrad;
        ctx.fillRect(0, 0, w, h);
      } else if (tonalGel === 'grunge_90s') {
        const spot = ctx.createRadialGradient(w / 2, h / 2, 95, w / 2, h / 2, w * 0.62);
        spot.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
        spot.addColorStop(1, 'rgba(8, 11, 20, 0.48)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, w, h);
      }

      // Crisp Landmark Labels
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      GLEN_LANDMARKS.forEach((lm) => {
        if (lm.id === 'cait_sith' && !ritaVisible) return;
        const { sx, sy } = toScreen(lm.pos.x, lm.pos.y, w, originY);
        const labelY = lm.id === 'peel_tower' ? sy - 56 : sy - 28;
        const label =
          lm.id === 'bothy' && progress.bothyRestored
            ? 'Waystation Hearth'
            : lm.id === 'ridge_gate' && isMoonReveal
            ? 'Fairy Road'
            : lm.id === 'cait_sith'
            ? `Rita (${
                ritaRender.mode === 'cartoon_2d'
                  ? '2D Cat'
                  : ritaRender.mode === 'tactical_panther'
                  ? 'Panther'
                  : ritaRender.mode === 'network_node'
                  ? 'Node'
                  : 'True Sight'
              })`
            : lm.name;
        const metrics = ctx.measureText(label);
        const padX = 6;
        ctx.fillStyle = 'rgba(9, 16, 30, 0.84)';
        ctx.fillRect(sx - metrics.width / 2 - padX, labelY - 12, metrics.width + padX * 2, 16);
        ctx.fillStyle = '#f5f8ff';
        ctx.fillText(label, sx, labelY);
      });

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [
    playerPos,
    timeOfDay,
    progress,
    focalObserver,
    tonalGel,
    primeThrottled,
    reducedMotion,
    isMoonReveal,
    ritaVisible,
    activeWeirdling,
  ]);

  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#0b1324]">
      <canvas
        ref={canvasRef}
        width={740}
        height={420}
        onClick={handlePointerClick}
        aria-hidden="true"
        className="block w-full h-auto cursor-pointer pixel-art"
      />
    </div>
  );
};
