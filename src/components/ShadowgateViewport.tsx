import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Droplets,
  Eye,
  Flame,
  Hand,
  KeyRound,
  Lock,
  Map as MapIcon,
  MessageSquare,
  Moon,
  Shield,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ADVENTURE_ROOMS,
  CANONICAL_ART,
  RoomExit,
  RoomHotspot,
} from '../data/macfarlaneWorld';
import { TIME_METADATA } from '../data/glenSloyData';
import {
  AdventureRoomId,
  AdventureState,
  InventoryItem,
  PartyMember,
  PartyMemberId,
  ShadowgateVerb,
  SliceProgress,
  TimeOfDay,
} from '../types/game';

interface ShadowgateViewportProps {
  adventure: AdventureState;
  progress: SliceProgress;
  party: PartyMember[];
  inventory: InventoryItem[];
  activeChar: PartyMemberId;
  timeOfDay: TimeOfDay;
  reducedMotion: boolean;
  onSelectChar: (id: PartyMemberId) => void;
  onExecuteAction: (verb: ShadowgateVerb, hotspotId: string, selectedItemId: string | null) => void;
  onTravelExit: (exit: RoomExit) => void;
  onRefillLanternWithFlask: () => void;
  onSwitchToIsometric: () => void;
  onOpenReplayPrologue: () => void;
}

const VERBS: { id: ShadowgateVerb; label: string; icon: React.ReactNode; hint: string }[] = [
  { id: 'look', label: 'Look', icon: <Eye className="w-4 h-4" aria-hidden="true" />, hint: 'Examine closely' },
  { id: 'take', label: 'Take', icon: <Hand className="w-4 h-4" aria-hidden="true" />, hint: 'Gather item or badge' },
  { id: 'use', label: 'Use', icon: <Wrench className="w-4 h-4" aria-hidden="true" />, hint: 'Interact or combine item' },
  { id: 'open', label: 'Open', icon: <KeyRound className="w-4 h-4" aria-hidden="true" />, hint: 'Unlock, lift, or open' },
  { id: 'speak', label: 'Speak', icon: <MessageSquare className="w-4 h-4" aria-hidden="true" />, hint: 'Parley or recite law' },
  { id: 'ward', label: 'Ward', icon: <Shield className="w-4 h-4" aria-hidden="true" />, hint: 'Shield, banish, or protect' },
];

const CHAR_TALENTS: Record<PartyMemberId, { shortRole: string; talent: string; accent: string }> = {
  prime: {
    shortRole: 'V1 · Glitch',
    talent: 'Tight crevices & static flick',
    accent: '#38bdf8',
  },
  admin: {
    shortRole: 'V2 · Patch',
    talent: 'Ironwork, winches & bog bridges',
    accent: '#4ade80',
  },
  sage: {
    shortRole: 'V3 · Root',
    talent: 'Gaelic lore, Old Law & Rita sight',
    accent: '#c084fc',
  },
};

function drawFirstPersonRoom(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  roomId: AdventureRoomId,
  timeOfDay: TimeOfDay,
  adventure: AdventureState,
  progress: SliceProgress,
  tick: number
) {
  const timeMeta = TIME_METADATA[timeOfDay];
  const isNightLike = timeOfDay === 'night' || timeOfDay === 'full_moon' || timeOfDay === 'dusk';
  const flicker = Math.sin(tick * 0.08) * 6;

  // 1. Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
  sky.addColorStop(0, timeMeta.skyTop);
  sky.addColorStop(1, timeMeta.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Full Moon / MacFarlane's Lantern in the sky for outdoor rooms
  const outdoorRooms: AdventureRoomId[] = [
    'inveruglas_shore',
    'glen_sloy_road',
    'cloudberry_moor',
    'inveruglas_isle',
    'peel_tower_lookout',
  ];
  if (outdoorRooms.includes(roomId)) {
    // Stars in night/full moon
    if (timeOfDay === 'night' || timeOfDay === 'full_moon') {
      ctx.fillStyle = 'rgba(235, 245, 255, 0.72)';
      for (let i = 0; i < 34; i++) {
        const sx = ((i * 97 + 43) % (w - 40)) + 20;
        const sy = ((i * 53 + 17) % Math.floor(h * 0.36)) + 14;
        ctx.fillRect(sx, sy, i % 3 === 0 ? 2 : 1.5, i % 3 === 0 ? 2 : 1.5);
      }
    }

    // Moon orb
    if (isNightLike) {
      const mx = roomId === 'inveruglas_shore' ? w * 0.78 : w * 0.22;
      const my = h * 0.2;
      const mr = timeOfDay === 'full_moon' ? 32 : 21;
      const halo = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.6);
      halo.addColorStop(0, 'rgba(232, 242, 255, 0.48)');
      halo.addColorStop(1, 'rgba(232, 242, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = timeOfDay === 'full_moon' ? '#f5f9ff' : '#dce8fa';
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant Highland Bens (Ben Vorlich / Arrochar Alps silhouette)
    ctx.fillStyle = isNightLike ? '#16233d' : '#3a4e6b';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.56);
    ctx.lineTo(w * 0.16, h * 0.34);
    ctx.lineTo(w * 0.33, h * 0.48);
    ctx.lineTo(w * 0.52, h * 0.28);
    ctx.lineTo(w * 0.74, h * 0.46);
    ctx.lineTo(w * 0.9, h * 0.33);
    ctx.lineTo(w, h * 0.48);
    ctx.lineTo(w, h * 0.65);
    ctx.lineTo(0, h * 0.65);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Room-specific architectural diorama
  if (roomId === 'inveruglas_shore') {
    // Loch Lomond water
    const water = ctx.createLinearGradient(0, h * 0.48, 0, h);
    water.addColorStop(0, isNightLike ? '#0e2444' : '#24527a');
    water.addColorStop(1, isNightLike ? '#09162b' : '#173859');
    ctx.fillStyle = water;
    ctx.fillRect(0, h * 0.48, w, h * 0.52);

    // Moon shimmer on Loch Lomond
    if (isNightLike) {
      ctx.fillStyle = 'rgba(218, 234, 255, 0.28)';
      for (let i = 0; i < 8; i++) {
        ctx.fillRect(w * 0.72 + Math.sin(tick * 0.05 + i) * 8, h * 0.52 + i * 16, 62 - i * 4, 3);
      }
    }

    // Distant Inveruglas Isle & Island I Vow silhouettes across the loch
    ctx.fillStyle = '#1b2638';
    ctx.beginPath();
    ctx.moveTo(w * 0.54, h * 0.5);
    ctx.quadraticCurveTo(w * 0.64, h * 0.41, w * 0.76, h * 0.5);
    ctx.fill();
    // Ruined keep silhouette on Inveruglas Isle
    ctx.fillStyle = '#293447';
    ctx.fillRect(w * 0.62, h * 0.4, 28, 24);
    ctx.fillRect(w * 0.65, h * 0.37, 14, 10);

    // Foreground granite pier & grassy heather bank
    ctx.fillStyle = isNightLike ? '#222b38' : '#4a5562';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.lineTo(w * 0.68, h * 0.66);
    ctx.lineTo(w * 0.62, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Clan MacFarlane stone marker (left-center)
    ctx.fillStyle = '#5a6675';
    ctx.fillRect(w * 0.31, h * 0.44, 48, 74);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(w * 0.32, h * 0.47, 34, 4);
    ctx.fillRect(w * 0.32, h * 0.52, 28, 3);

    // Wild Cranberry bush (bottom-left)
    ctx.fillStyle = '#1e4d33';
    ctx.beginPath();
    ctx.ellipse(w * 0.21, h * 0.79, 64, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!adventure.hasCranberryBadge) {
      ctx.fillStyle = '#ef4444';
      for (const [bx, by] of [
        [0.17, 0.76],
        [0.2, 0.8],
        [0.23, 0.75],
        [0.25, 0.81],
        [0.19, 0.74],
      ]) {
        ctx.beginPath();
        ctx.arc(w * bx, h * by, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Iron Ferry Winch (center)
    ctx.fillStyle = adventure.ferryWinchRepairedByAdmin ? '#475569' : '#573d32';
    ctx.fillRect(w * 0.49, h * 0.6, 36, 46);
    ctx.strokeStyle = adventure.ferryWinchRepairedByAdmin ? '#4ade80' : '#f59e0b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w * 0.51, h * 0.65, 16, 0, Math.PI * 2);
    ctx.stroke();

    // Loch Skiff (right)
    ctx.fillStyle = '#5c3c24';
    ctx.beginPath();
    ctx.moveTo(w * 0.72, h * 0.69);
    ctx.lineTo(w * 0.93, h * 0.69);
    ctx.lineTo(w * 0.88, h * 0.79);
    ctx.lineTo(w * 0.76, h * 0.79);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#92623a';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (roomId === 'glen_sloy_road') {
    // Heather moorland hills & sunken cobblestone drove road
    ctx.fillStyle = isNightLike ? '#241f3d' : '#57426b';
    ctx.fillRect(0, h * 0.5, w, h * 0.5);
    ctx.fillStyle = isNightLike ? '#2a3444' : '#646e78';
    ctx.beginPath();
    ctx.moveTo(w * 0.36, h);
    ctx.lineTo(w * 0.47, h * 0.5);
    ctx.lineTo(w * 0.56, h * 0.5);
    ctx.lineTo(w * 0.72, h);
    ctx.closePath();
    ctx.fill();

    // Wild Rowan Tree (left)
    ctx.strokeStyle = '#4a3222';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(w * 0.21, h * 0.76);
    ctx.quadraticCurveTo(w * 0.2, h * 0.56, w * 0.24, h * 0.42);
    ctx.stroke();
    ctx.fillStyle = isNightLike ? '#1d4530' : '#2e6b46';
    ctx.beginPath();
    ctx.arc(w * 0.22, h * 0.42, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e11d48';
    for (const [rx, ry] of [
      [0.19, 0.39],
      [0.24, 0.44],
      [0.21, 0.47],
      [0.26, 0.38],
    ]) {
      ctx.beginPath();
      ctx.arc(w * rx, h * ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mossy Standing Stone (center)
    ctx.fillStyle = '#5c6673';
    ctx.beginPath();
    ctx.moveTo(w * 0.46, h * 0.72);
    ctx.lineTo(w * 0.48, h * 0.36);
    ctx.lineTo(w * 0.55, h * 0.39);
    ctx.lineTo(w * 0.57, h * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.51, h * 0.45);
    ctx.lineTo(w * 0.51, h * 0.62);
    ctx.stroke();

    // North Fog Arch (top right)
    const isMoonReveal =
      progress.hasMoonGlassLens &&
      (timeOfDay === 'dusk' || timeOfDay === 'night' || timeOfDay === 'full_moon');
    ctx.fillStyle = isMoonReveal ? 'rgba(186, 230, 253, 0.36)' : 'rgba(203, 213, 225, 0.55)';
    ctx.beginPath();
    ctx.ellipse(w * 0.78, h * 0.38, 84, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hollow Heather Cairn (bottom right)
    ctx.fillStyle = '#4b5563';
    ctx.beginPath();
    ctx.arc(w * 0.81, h * 0.76, 36, Math.PI, 0);
    ctx.fill();
    if (!adventure.foundPeatOilCairn) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(w * 0.8, h * 0.7, 10, 12);
    }
  } else if (roomId === 'waystation_bothy') {
    // Interior stone bothy walls & rafters
    ctx.fillStyle = '#1d1c24';
    ctx.fillRect(0, 0, w, h);
    // Stone masonry bands
    ctx.fillStyle = '#2d2d38';
    ctx.fillRect(30, 40, w - 60, h - 100);
    ctx.fillStyle = '#3a2c24';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);

    // Hearth arch (center)
    ctx.fillStyle = '#15141a';
    ctx.beginPath();
    ctx.roundRect(w * 0.36, h * 0.44, w * 0.26, h * 0.34, [42, 42, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 8;
    ctx.stroke();

    // Fire glow if restored
    if (progress.bothyRestored) {
      const fireGrad = ctx.createRadialGradient(
        w * 0.49,
        h * 0.68,
        8,
        w * 0.49,
        h * 0.66,
        130 + flicker
      );
      fireGrad.addColorStop(0, 'rgba(255, 220, 120, 0.95)');
      fireGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.55)');
      fireGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = fireGrad;
      ctx.beginPath();
      ctx.arc(w * 0.49, h * 0.66, 130 + flicker, 0, Math.PI * 2);
      ctx.fill();
    }

    // Uncle Entity Prop Closet Door (right)
    ctx.fillStyle = '#4a3122';
    ctx.fillRect(w * 0.73, h * 0.31, w * 0.18, h * 0.45);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(w * 0.73, h * 0.31, w * 0.18, h * 0.45);
    // Glowing cyan keyhole
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(w * 0.76, h * 0.54, 6, 0, Math.PI * 2);
    ctx.fill();

    // Tallow Cask & Kettle (left)
    ctx.fillStyle = '#543b2a';
    ctx.fillRect(w * 0.14, h * 0.56, 74, 82);
  } else if (roomId === 'cloudberry_moor') {
    // High moorland & dark peat mire
    ctx.fillStyle = isNightLike ? '#232b24' : '#4a5c3d';
    ctx.fillRect(0, h * 0.48, w, h * 0.52);

    // Dark treacherous peat mire across center-left
    ctx.fillStyle = '#14191c';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.75, 190, 56, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Bog bridge planks/stones if bridged
    if (adventure.bogBridged) {
      ctx.fillStyle = '#92623a';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(w * 0.33 + i * 44, h * 0.71, 32, 18);
      }
    }

    // Golden Cloudberry patch (left bank)
    ctx.fillStyle = '#2d5736';
    ctx.beginPath();
    ctx.ellipse(w * 0.22, h * 0.64, 72, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!adventure.hasCloudberryBadge) {
      ctx.fillStyle = '#f59e0b';
      for (const [cx, cy] of [
        [0.18, 0.62],
        [0.22, 0.65],
        [0.26, 0.61],
        [0.21, 0.59],
        [0.24, 0.67],
      ]) {
        ctx.beginPath();
        ctx.arc(w * cx, h * cy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Dry Granite Gatepost for Sentinel Rita (right)
    ctx.fillStyle = '#64748b';
    ctx.fillRect(w * 0.74, h * 0.56, 76, 118);
  } else if (roomId === 'inveruglas_isle') {
    // Scorched 16th-century MacFarlane Island Castle
    ctx.fillStyle = '#1f242c';
    ctx.fillRect(0, h * 0.54, w, h * 0.46);
    // Blackened castle facade
    ctx.fillStyle = '#2a2e38';
    ctx.fillRect(w * 0.08, h * 0.2, w * 0.84, h * 0.56);
    // Scorch marks
    ctx.fillStyle = 'rgba(10, 10, 14, 0.52)';
    ctx.fillRect(w * 0.14, h * 0.28, w * 0.18, h * 0.38);

    // Portcullis Archway (center)
    ctx.fillStyle = '#090d14';
    ctx.beginPath();
    ctx.roundRect(w * 0.4, h * 0.3, w * 0.24, h * 0.46, [54, 54, 0, 0]);
    ctx.fill();
    // Iron bars (raised if opened)
    const barBottom = adventure.inveruglasPortcullisOpened ? h * 0.42 : h * 0.75;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const bx = w * 0.42 + i * 28;
      ctx.beginPath();
      ctx.moveTo(bx, h * 0.32);
      ctx.lineTo(bx, barBottom);
      ctx.stroke();
    }

    // Iron Coffer inside right ward
    ctx.fillStyle = adventure.hasSilverMoonKey ? '#334155' : '#78350f';
    ctx.fillRect(w * 0.74, h * 0.6, 86, 52);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(w * 0.74, h * 0.6, 86, 52);
  } else if (roomId === 'island_i_vow') {
    // Vaulted Stone Chamber of Island I Vow (Eilean a' Bhùth)
    ctx.fillStyle = '#121826';
    ctx.fillRect(0, 0, w, h);
    // Vaulted ceiling ribs
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.72, w * 0.48, Math.PI, 0);
    ctx.stroke();

    // Moon Embrasure window (left)
    ctx.fillStyle = isNightLike ? '#1d3557' : '#3b6ea5';
    ctx.beginPath();
    ctx.roundRect(w * 0.13, h * 0.28, w * 0.16, h * 0.34, [44, 44, 4, 4]);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(w * 0.21, h * 0.39, 18, 0, Math.PI * 2);
    ctx.fill();

    // Clan MacFarlane Double-Seal Vault Door (center)
    ctx.fillStyle = adventure.islandVaultUnlocked ? '#0b1929' : '#2c3648';
    ctx.beginPath();
    ctx.roundRect(w * 0.38, h * 0.24, w * 0.25, h * 0.54, [66, 66, 4, 4]);
    ctx.fill();
    ctx.strokeStyle = adventure.islandVaultUnlocked ? '#38bdf8' : '#d4a652';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Left Cranberry Seal Socket + Right Cloudberry Seal Socket
    ctx.fillStyle = adventure.cranberrySealPlaced ? '#ef4444' : '#1e293b';
    ctx.beginPath();
    ctx.arc(w * 0.45, h * 0.48, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = adventure.cloudberrySealPlaced ? '#f59e0b' : '#1e293b';
    ctx.beginPath();
    ctx.arc(w * 0.56, h * 0.48, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sovereign Pilot's Clockwork Astrolabe Pedestal (right)
    ctx.fillStyle = '#334155';
    ctx.fillRect(w * 0.75, h * 0.58, 72, 92);
    if (adventure.islandVaultUnlocked && !adventure.hasSovereignAstrolabe) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w * 0.79, h * 0.51, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (roomId === 'peel_tower_lookout') {
    // High moonlit battlement parapet
    ctx.fillStyle = '#252d3d';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    // Crenellations
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(i * 140 + 18, h * 0.54, 72, 34);
    }

    // Watch-Beacon Brazier (right)
    ctx.fillStyle = '#475569';
    ctx.fillRect(w * 0.75, h * 0.48, 48, 76);
    if (adventure.convergenceReached) {
      const beam = ctx.createRadialGradient(w * 0.78, h * 0.42, 10, w * 0.78, h * 0.42, 160 + flicker);
      beam.addColorStop(0, 'rgba(255, 240, 180, 0.95)');
      beam.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
      beam.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.arc(w * 0.78, h * 0.42, 160 + flicker, 0, Math.PI * 2);
      ctx.fill();
    }

    // Border Redcap silhouette if unresolved
    if (progress.redcapOutcome === 'none') {
      ctx.fillStyle = '#450a0a';
      ctx.beginPath();
      ctx.arc(w * 0.49, h * 0.5, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.arc(w * 0.49, h * 0.47, 20, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(w * 0.45, h * 0.53, 56, 74);
    }
  }

  // 3. Dynamic MacFarlane's Lantern Oil Vignette (Shadowgate Torch Atmosphere)
  const oilRatio = Math.max(0.12, adventure.lanternOil / 100);
  const lanternRadius = Math.max(w * 0.34, w * (0.45 + oilRatio * 0.42) + flicker);
  const vignette = ctx.createRadialGradient(w * 0.5, h * 0.56, lanternRadius * 0.25, w * 0.5, h * 0.56, lanternRadius);
  vignette.addColorStop(0, 'rgba(255, 212, 128, 0.08)');
  vignette.addColorStop(0.7, 'rgba(8, 12, 22, 0.18)');
  vignette.addColorStop(1, `rgba(4, 7, 15, ${(0.82 - oilRatio * 0.36).toFixed(2)})`);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}

export const ShadowgateViewport: React.FC<ShadowgateViewportProps> = ({
  adventure,
  progress,
  party,
  inventory,
  activeChar,
  timeOfDay,
  reducedMotion,
  onSelectChar,
  onExecuteAction,
  onTravelExit,
  onRefillLanternWithFlask,
  onSwitchToIsometric,
  onOpenReplayPrologue,
}) => {
  const room = ADVENTURE_ROOMS[adventure.currentRoomId];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedVerb, setSelectedVerb] = useState<ShadowgateVerb>('look');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const isMoonReveal =
    progress.hasMoonGlassLens &&
    (timeOfDay === 'dusk' || timeOfDay === 'night' || timeOfDay === 'full_moon');
  const peatFlask = inventory.find((i) => i.id === 'peat_oil_flask' && i.quantity > 0);
  const activeItemObj = inventory.find((i) => i.id === selectedItemId && i.quantity > 0) || null;

  // Reset selected item if consumed
  useEffect(() => {
    if (selectedItemId && !activeItemObj) {
      setSelectedItemId(null);
    }
  }, [selectedItemId, activeItemObj]);

  // Animate atmospheric Shadowgate room canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let tick = 0;
    const render = () => {
      tick += reducedMotion ? 0 : 1;
      drawFirstPersonRoom(
        ctx,
        canvas.width,
        canvas.height,
        adventure.currentRoomId,
        timeOfDay,
        adventure,
        progress,
        tick
      );
      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(render);
      }
    };
    render();
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [adventure, progress, timeOfDay, reducedMotion]);

  const oilStatusLabel =
    adventure.lanternOil >= 65
      ? 'Bright Flame'
      : adventure.lanternOil >= 30
      ? 'Steady Ember'
      : 'Low Wick — Refill Soon';

  const handleHotspotClick = (spot: RoomHotspot) => {
    onExecuteAction(selectedVerb, spot.id, selectedVerb === 'use' ? selectedItemId : null);
    if (selectedVerb === 'use' && selectedItemId) {
      setSelectedItemId(null);
    }
  };

  // Determine canonical overlay plate if room showcases uploaded art directly
  const canonicalBackdrop =
    adventure.currentRoomId === 'green_dragon_hollow'
      ? isMoonReveal
        ? CANONICAL_ART.shieldMaidenFirewall
        : CANONICAL_ART.shieldMaidenLodge
      : adventure.currentRoomId === 'island_i_vow' && adventure.islandVaultUnlocked
      ? CANONICAL_ART.sovereignCloudKeep
      : null;

  const usableKeyItems = inventory.filter((i) => i.quantity > 0);

  return (
    <section
      aria-labelledby="shadowgate-room-title"
      className="theme-surface rounded-xl p-4 sm:p-5 flex flex-col gap-4"
    >
      {/* Room Header + Lantern Oil Gauge + Isometric Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-mono-tabular text-[var(--accent-primary)] font-semibold">
            {room.gaelicName} · {room.regionLabel}
          </p>
          <h1 id="shadowgate-room-title" className="font-display text-2xl font-bold mt-0.5">
            {room.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSwitchToIsometric}
            className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Isometric Valley Map</span>
          </button>
          <button
            type="button"
            onClick={onOpenReplayPrologue}
            className="min-touch px-3 py-2 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
          >
            May 2025 Prologue
          </button>
        </div>
      </div>

      {/* MacFarlane's Lantern Flame & Oil Bar (Explicit text + numeric %, never color-only) */}
      <div className="theme-surface-elevated rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 border border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5 min-w-[200px] flex-1">
          <Flame
            className={`w-5 h-5 shrink-0 ${
              adventure.lanternOil < 30 ? 'text-amber-400' : 'text-[var(--accent-primary)]'
            }`}
            aria-hidden="true"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2 text-xs font-semibold">
              <span>MacFarlane&apos;s Lantern Flame</span>
              <span className="font-mono-tabular">
                Oil {adventure.lanternOil}% · {oilStatusLabel}
              </span>
            </div>
            <div
              className="mt-1.5 h-2.5 w-full rounded-sm bg-black/40 overflow-hidden border border-[var(--border-subtle)]"
              role="progressbar"
              aria-valuenow={adventure.lanternOil}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="MacFarlane's Lantern oil level"
            >
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${adventure.lanternOil}%`,
                  backgroundColor:
                    adventure.lanternOil >= 65
                      ? '#f59e0b'
                      : adventure.lanternOil >= 30
                      ? '#fb923c'
                      : '#ef4444',
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {peatFlask ? (
            <button
              type="button"
              onClick={onRefillLanternWithFlask}
              className="min-touch px-3.5 py-2 rounded-lg theme-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Droplets className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Refill Oil ({peatFlask.quantity} Flask{peatFlask.quantity > 1 ? 's' : ''})</span>
            </button>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">
              Rest at Bothy or Em&apos;s Hollow to refill
            </span>
          )}
        </div>
      </div>

      {/* FIRST-PERSON SHADOWGATE ILLUSTRATED VIEWPORT WITH CLICKABLE HOTSPOTS */}
      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border-2 border-[var(--border-strong)] bg-[#080d18]">
        {canonicalBackdrop ? (
          <>
            <img
              src={canonicalBackdrop}
              alt={`${room.name} illustrated scene`}
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 52%, transparent 32%, rgba(4,7,15,${(
                  0.72 -
                  (adventure.lanternOil / 100) * 0.34
                ).toFixed(2)}) 100%)`,
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <canvas
            ref={canvasRef}
            width={800}
            height={450}
            className="w-full h-full block"
            aria-label={`First-person view of ${room.name}`}
          />
        )}

        {/* Canonical Sentinel Rita portrait card perched cleanly on the Cloudberry Moor gatepost */}
        {adventure.currentRoomId === 'cloudberry_moor' && (
          <img
            src={CANONICAL_ART.sentinelRita}
            alt="Sentinel Rita perched dry-pawed on the granite gatepost"
            className="pointer-events-none absolute right-[7%] top-[34%] w-[20%] aspect-square object-cover rounded-lg border-2 border-[#f5d08a]/80 shadow-lg"
          />
        )}

        {/* Interactive Clickable Hotspot Regions inside Viewport */}
        {room.hotspots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => handleHotspotClick(spot)}
            title={`${selectedVerb.toUpperCase()} ${spot.label}`}
            aria-label={`${selectedVerb} ${spot.label}. ${spot.shortHint}`}
            style={{
              left: `${spot.xPct}%`,
              top: `${spot.yPct}%`,
              width: `${spot.wPct}%`,
              height: `${spot.hPct}%`,
            }}
            className="absolute group rounded-lg border-2 border-[#f5d08a]/45 hover:border-[#f5d08a] focus-visible:border-white bg-black/15 hover:bg-black/35 transition-colors flex items-end justify-center p-1.5 cursor-pointer"
          >
            <span className="px-2 py-0.5 rounded bg-[#081020]/90 text-[11px] sm:text-xs font-semibold text-[#f8fafc] border border-[#f5d08a]/50 leading-tight text-center shadow">
              {spot.label}
            </span>
          </button>
        ))}
      </div>

      {/* Clan MacFarlane Badge Progress Bar (Wrap-safe outside frame so 200% zoom never obscures room hotspots) */}
      <div
        role="status"
        aria-label="Clan MacFarlane vault seal status"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="px-2.5 py-1 rounded theme-surface-elevated border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-primary)]">
          Cranberry Badge: {adventure.hasCranberryBadge ? 'Held' : 'Not Held'}
        </span>
        <span className="px-2.5 py-1 rounded theme-surface-elevated border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-primary)]">
          Cloudberry Badge: {adventure.hasCloudberryBadge ? 'Held' : 'Not Held'}
        </span>
        <span className="px-2.5 py-1 rounded theme-surface-elevated border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-primary)]">
          Silver Moon-Key: {adventure.hasSilverMoonKey ? 'Held' : 'Not Held'}
        </span>
      </div>

      {/* Room Narrative + Active Character's Unique Maniac Mansion Insight */}
      <div aria-live="polite" className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-2">
        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
          {isMoonReveal ? room.moonAtmosphereLead : room.atmosphereLead}
        </p>
        <p
          className="text-xs sm:text-sm text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]"
          style={{ borderLeft: `3px solid ${CHAR_TALENTS[activeChar].accent}`, paddingLeft: '0.65rem' }}
        >
          {room.characterPerception[activeChar]}
        </p>
      </div>

      {/* MANIAC MANSION CHARACTER SWITCHER */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Switch Active Character (Maniac Mansion Party Control)
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            Each guardian solves different room puzzles
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label="Active adventure character">
          {party.map((member) => {
            const isSelected = activeChar === member.id;
            const meta = CHAR_TALENTS[member.id];
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onSelectChar(member.id)}
                aria-pressed={isSelected}
                className={`min-touch p-2.5 rounded-lg text-left flex items-start gap-2.5 cursor-pointer ${
                  isSelected ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                <img
                  src={member.portrait}
                  alt=""
                  aria-hidden="true"
                  className="w-10 h-10 rounded object-cover border border-white/30 shrink-0 pixel-art"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-snug">
                    {member.name} · {meta.shortRole}
                  </div>
                  <div className={`text-xs leading-snug ${isSelected ? 'opacity-90' : 'text-[var(--text-secondary)]'}`}>
                    {meta.talent}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SHADOWGATE 6-VERB COMMAND DECK + SENTENCE BAR */}
      <div className="theme-surface-elevated rounded-lg p-3.5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Shadowgate Command Deck
          </span>
          <span aria-live="polite" className="text-xs font-mono-tabular font-bold text-[var(--accent-primary)]">
            Action: {activeChar.toUpperCase()} → {selectedVerb.toUpperCase()}
            {selectedVerb === 'use' && activeItemObj ? ` [${activeItemObj.name}] ON ` : ' '}
            [Select Object Below]
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2" role="group" aria-label="Adventure verbs">
          {VERBS.map((v) => {
            const active = selectedVerb === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedVerb(v.id);
                  if (v.id !== 'use') setSelectedItemId(null);
                }}
                aria-pressed={active}
                title={v.hint}
                className={`min-touch px-2.5 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  active ? 'theme-btn-primary' : 'theme-btn-secondary'
                }`}
              >
                {v.icon}
                <span>{v.label}</span>
              </button>
            );
          })}
        </div>

        {/* Item Selector Bar when 'Use' is active (or quick-select any item to switch straight to Use) */}
        <div className="flex flex-col gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <span className="text-xs text-[var(--text-muted)]">
            Combine Pack Item (click an item, then click a room object):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {usableKeyItems.map((item) => {
              const chosen = selectedVerb === 'use' && selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (chosen) {
                      setSelectedItemId(null);
                    } else {
                      setSelectedVerb('use');
                      setSelectedItemId(item.id);
                    }
                  }}
                  aria-pressed={chosen}
                  className={`min-touch px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    chosen ? 'theme-btn-primary' : 'theme-btn-secondary'
                  }`}
                >
                  {item.name}
                  {item.quantity > 1 ? ` ×${item.quantity}` : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessible Single-Tap Room Objects Parity List */}
        <div className="flex flex-col gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Objects in {room.name}:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {room.hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleHotspotClick(spot)}
                aria-label={`${selectedVerb} ${spot.label}. ${spot.shortHint}`}
                className="min-touch px-3.5 py-2.5 rounded-lg theme-btn-secondary text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold inline-flex items-start gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                    <span>{spot.label}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">{spot.shortHint}</p>
                </div>
                <span className="text-xs font-mono-tabular uppercase shrink-0 text-[var(--accent-primary)]">
                  {selectedVerb}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SHADOWGATE COMPASS EXITS */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Compass Exits · Clan MacFarlane Lands ({adventure.visitedRooms.length}/8 Discovered)</span>
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            Travel uses a small amount of lantern oil
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {room.exits.map((ex) => {
            const locked =
              (ex.unlockRequirement === 'ferry' && !adventure.ferryWinchRepairedByAdmin) ||
              (ex.unlockRequirement === 'moon_lens' && !isMoonReveal);
            return (
              <button
                key={`${ex.direction}-${ex.targetRoomId}`}
                type="button"
                onClick={() => onTravelExit(ex)}
                className={`min-touch px-3.5 py-2.5 rounded-lg text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                  locked ? 'theme-btn-secondary opacity-85' : 'theme-btn-primary'
                }`}
              >
                <span className="text-sm font-semibold inline-flex items-start gap-2 min-w-0 flex-1">
                  {locked ? (
                    <Lock className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  ) : ex.unlockRequirement === 'moon_lens' ? (
                    <Moon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Compass className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{ex.label}</span>
                </span>
                <span className="text-xs font-mono-tabular shrink-0">
                  {locked ? 'Locked' : `-${ex.travelOilCost}% Oil`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
