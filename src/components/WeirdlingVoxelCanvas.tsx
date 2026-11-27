import React, { useEffect, useRef } from 'react';
import {
  BodySlotId,
  CHASSIS_FINISH_META,
  HandItemId,
  HeadSlotId,
  WeirdlingSpec,
} from '../engine/wrdlnkdnEngine';

interface WeirdlingVoxelCanvasProps {
  spec: WeirdlingSpec;
  reducedMotion: boolean;
  canvasRef?: React.RefObject<HTMLCanvasElement | null>;
}

const LOGICAL_W = 104;
const LOGICAL_H = 78;
const DISPLAY_W = 520;
const DISPLAY_H = 390;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function drawVoxelRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawObliqueFace(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  depth: number,
  height: number,
  color: string
) {
  // Draws pixel-stepped left-side 3D oblique panel receding up-left so subject faces Stage Right
  ctx.fillStyle = color;
  for (let d = 0; d < depth; d++) {
    const px = Math.round(x0 - d);
    const py = Math.round(y0 - Math.floor(d * 0.5));
    ctx.fillRect(px, py, 1, Math.round(height));
  }
}

function drawObliqueTop(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  width: number,
  depth: number,
  color: string
) {
  ctx.fillStyle = color;
  for (let d = 0; d < depth; d++) {
    const px = Math.round(x0 - d);
    const py = Math.round(y0 - Math.floor(d * 0.5));
    ctx.fillRect(px, py, Math.round(width), 1);
  }
}

function drawHeldItem(
  ctx: CanvasRenderingContext2D,
  item: HandItemId,
  x: number,
  y: number,
  facingRight: boolean
) {
  if (item === 'none') return;
  const dir = facingRight ? 1 : -1;

  switch (item) {
    case 'storm_lantern': {
      // Brass cap + glowing warm lantern glass + base
      drawVoxelRect(ctx, x - 2, y - 5, 5, 2, '#b07b38');
      drawVoxelRect(ctx, x - 1, y - 7, 3, 2, '#d4a14c');
      drawVoxelRect(ctx, x - 2, y - 3, 5, 5, '#ffd166');
      drawVoxelRect(ctx, x - 1, y - 2, 3, 3, '#fff7cc');
      drawVoxelRect(ctx, x - 2, y + 2, 5, 2, '#8a5a24');
      break;
    }
    case 'rowan_crook': {
      // Tall wooden crook staff + red rowan berries
      drawVoxelRect(ctx, x, y - 10, 2, 17, '#6d4c3d');
      drawVoxelRect(ctx, x + dir * 2, y - 11, 3, 2, '#6d4c3d');
      drawVoxelRect(ctx, x + dir * 4, y - 9, 2, 3, '#6d4c3d');
      drawVoxelRect(ctx, x - 1, y - 8, 2, 2, '#2d6a4f');
      drawVoxelRect(ctx, x + dir, y - 7, 2, 2, '#e63946');
      drawVoxelRect(ctx, x + dir * 2, y - 5, 2, 2, '#e63946');
      break;
    }
    case 'oatcake_tin': {
      // Cozy tin box with tartan stripe & warm golden oatcake peeking out
      drawVoxelRect(ctx, x - 3, y - 2, 7, 5, '#8d99ae');
      drawVoxelRect(ctx, x - 3, y - 3, 7, 2, '#edf2f4');
      drawVoxelRect(ctx, x - 2, y, 5, 2, '#c1121f');
      drawVoxelRect(ctx, x - 1, y - 4, 3, 2, '#e9c46a');
      break;
    }
    case 'clarsach_key': {
      // Ornate brass harp tuning key
      drawVoxelRect(ctx, x - 2, y - 6, 6, 2, '#e9c46a');
      drawVoxelRect(ctx, x, y - 4, 2, 7, '#d4a373');
      drawVoxelRect(ctx, x - 1, y + 2, 4, 2, '#f4a261');
      break;
    }
    case 'pocket_bellows': {
      // Highland peat-fire wooden bellows + brass nozzle
      drawVoxelRect(ctx, x - 3, y - 3, 6, 5, '#8c5a3c');
      drawVoxelRect(ctx, x - 2, y - 2, 4, 3, '#b5835a');
      drawVoxelRect(ctx, x + dir * 3, y - 1, 4, 2, '#e9c46a');
      break;
    }
    case 'friendship_scepter': {
      // Osgood-Rupert Tier 1 Plastic Toy Friendship Scepter!
      drawVoxelRect(ctx, x, y - 6, 2, 11, '#4cc9f0');
      drawVoxelRect(ctx, x - 2, y - 10, 6, 5, '#ff4d94');
      drawVoxelRect(ctx, x - 1, y - 11, 4, 7, '#ff4d94');
      drawVoxelRect(ctx, x, y - 9, 2, 3, '#ffe66d');
      break;
    }
    case 'foam_claymore': {
      // Osgood-Rupert Tier 1 Squeaky Plastic Foam Claymore
      drawVoxelRect(ctx, x, y - 12, 3, 12, '#90e0ef');
      drawVoxelRect(ctx, x + 1, y - 11, 1, 10, '#ffffff');
      drawVoxelRect(ctx, x - 2, y, 7, 2, '#ffbe0b');
      drawVoxelRect(ctx, x, y + 2, 3, 3, '#fb5607');
      break;
    }
    case 'marshmallow_skull': {
      // Osgood-Rupert Tier 2 Cozy/Absurd Toasted Marshmallow Skull!
      drawVoxelRect(ctx, x - 3, y - 5, 7, 6, '#fff8f0');
      drawVoxelRect(ctx, x - 3, y - 5, 7, 2, '#deb887'); // toasted golden top
      drawVoxelRect(ctx, x - 2, y - 2, 2, 2, '#3d2b1f');
      drawVoxelRect(ctx, x + 1, y - 2, 2, 2, '#3d2b1f');
      drawVoxelRect(ctx, x - 1, y + 1, 3, 1, '#c9a684');
      break;
    }
    case 'sparkle_teacup': {
      // Osgood-Rupert Tier 3 Hyper-Whimsy Frosting Sparkle Teacup!
      drawVoxelRect(ctx, x - 3, y - 3, 6, 5, '#ffafcc');
      drawVoxelRect(ctx, x + 3, y - 2, 2, 3, '#ffafcc');
      drawVoxelRect(ctx, x - 2, y - 4, 4, 2, '#ffffff');
      drawVoxelRect(ctx, x - 1, y - 6, 2, 2, '#72efdd');
      drawVoxelRect(ctx, x - 4, y + 2, 8, 1, '#cdb4db');
      break;
    }
  }
}

function drawHeadAccessory(
  ctx: CanvasRenderingContext2D,
  headSlot: HeadSlotId,
  frontX: number,
  topY: number,
  frontW: number
) {
  if (headSlot === 'none') return;
  const cx = frontX + Math.floor(frontW / 2) - 4;

  switch (headSlot) {
    case 'tam_o_shanter': {
      // Classic Scottish flat blue/green woollen Tam o' Shanter with red toorie bobble
      drawVoxelRect(ctx, cx - 15, topY - 4, 30, 3, '#1d3557');
      drawVoxelRect(ctx, cx - 17, topY - 7, 34, 4, '#2a4d7a');
      drawVoxelRect(ctx, cx - 13, topY - 9, 26, 3, '#3b6ca8');
      drawVoxelRect(ctx, cx - 2, topY - 11, 4, 3, '#e63946'); // red toorie
      // Tartan band
      for (let bx = cx - 14; bx < cx + 14; bx += 4) {
        drawVoxelRect(ctx, bx, topY - 4, 2, 2, '#d62828');
      }
      break;
    }
    case 'moss_wizard_hat': {
      // Junkyard Wizard (Radagast/McCoy) weathered peat-moss pointed hat
      drawVoxelRect(ctx, cx - 18, topY - 4, 36, 3, '#3a5a40');
      drawVoxelRect(ctx, cx - 12, topY - 8, 24, 4, '#4f772d');
      drawVoxelRect(ctx, cx - 8, topY - 12, 16, 4, '#588157');
      drawVoxelRect(ctx, cx - 4, topY - 16, 10, 4, '#3a5a40');
      drawVoxelRect(ctx, cx + 1, topY - 19, 6, 3, '#6a994e'); // bent tip toward Stage Right
      // Warm heather sprig tucked in brim
      drawVoxelRect(ctx, cx + 8, topY - 6, 3, 2, '#c77dff');
      break;
    }
    case 'brass_lantern_helm': {
      // Riveted brass Highland tinker helm with warm visor rim
      drawVoxelRect(ctx, cx - 15, topY - 5, 30, 4, '#9c6644');
      drawVoxelRect(ctx, cx - 13, topY - 9, 26, 4, '#c98a4b');
      drawVoxelRect(ctx, cx - 9, topY - 12, 18, 3, '#e6b87d');
      drawVoxelRect(ctx, cx + 6, topY - 8, 5, 3, '#ffd166'); // brass lamp lens facing right
      break;
    }
    case 'rowan_crown': {
      // Woven Highland rowan branch & red berries garland
      drawVoxelRect(ctx, cx - 15, topY - 5, 30, 3, '#2d6a4f');
      drawVoxelRect(ctx, cx - 12, topY - 7, 24, 2, '#40916c');
      [-10, -4, 3, 9].forEach((ox) => {
        drawVoxelRect(ctx, cx + ox, topY - 6, 2, 2, '#e63946');
      });
      drawVoxelRect(ctx, cx - 1, topY - 8, 3, 3, '#9d4edd'); // Scottish thistle crest
      break;
    }
    case 'frosting_crown': {
      // Hyper-Whimsy swirl frosting cap with rainbow sprinkles
      drawVoxelRect(ctx, cx - 16, topY - 5, 32, 4, '#ffffff');
      drawVoxelRect(ctx, cx - 13, topY - 9, 26, 4, '#ffcad4');
      drawVoxelRect(ctx, cx - 8, topY - 12, 16, 3, '#ffffff');
      drawVoxelRect(ctx, cx - 9, topY - 7, 2, 2, '#00f5d4');
      drawVoxelRect(ctx, cx - 2, topY - 10, 2, 2, '#fee440');
      drawVoxelRect(ctx, cx + 6, topY - 7, 2, 2, '#f15bb5');
      break;
    }
  }
}

function drawBodyAccessory(
  ctx: CanvasRenderingContext2D,
  bodySlot: BodySlotId,
  frontX: number,
  frontY: number,
  frontW: number,
  frontH: number
) {
  switch (bodySlot) {
    case 'tartan_sash': {
      // Diagonal MacFarlane Clan Tartan sash across lower front chassis (keeps eyes & smile clear!)
      for (let i = 0; i < frontH - 6; i++) {
        const sx = frontX + 4 + i * 2;
        const sy = frontY + 7 + i;
        if (sx < frontX + frontW - 6 && sy < frontY + frontH - 1) {
          drawVoxelRect(ctx, sx, sy, 5, 2, i % 3 === 0 ? '#b22222' : '#1b4332');
          drawVoxelRect(ctx, sx + 2, sy, 1, 2, '#ffd166');
        }
      }
      break;
    }
    case 'bog_iron_belt': {
      // Sturdy dark iron belt + brass latches on lower chassis perimeter
      const beltY = frontY + frontH - 5;
      drawVoxelRect(ctx, frontX, beltY, frontW, 3, '#2b2d42');
      drawVoxelRect(ctx, frontX + 7, beltY - 1, 4, 5, '#d4a373');
      drawVoxelRect(ctx, frontX + frontW - 11, beltY - 1, 4, 5, '#d4a373');
      break;
    }
    case 'compass_plate': {
      // Brass Highland compass badge bolted on the right corner of the lower chassis
      const bx = frontX + frontW - 11;
      const by = frontY + frontH - 10;
      drawVoxelRect(ctx, bx, by, 8, 8, '#c98a4b');
      drawVoxelRect(ctx, bx + 1, by + 1, 6, 6, '#1d3557');
      drawVoxelRect(ctx, bx + 3, by + 2, 2, 4, '#ffd166');
      drawVoxelRect(ctx, bx + 2, by + 3, 4, 2, '#e63946');
      break;
    }
    case 'peat_hearth_decal': {
      // Glowing warm peat-ember hearth badge on lower-left corner
      const bx = frontX + 4;
      const by = frontY + frontH - 10;
      drawVoxelRect(ctx, bx, by, 7, 7, '#3d2c2e');
      drawVoxelRect(ctx, bx + 1, by + 2, 5, 4, '#f77f00');
      drawVoxelRect(ctx, bx + 2, by + 1, 3, 3, '#fcbf49');
      break;
    }
    case 'marshmallow_badge': {
      // Cute toasted marshmallow emblem on lower corner
      const bx = frontX + frontW - 11;
      const by = frontY + frontH - 9;
      drawVoxelRect(ctx, bx, by, 7, 6, '#fff8f0');
      drawVoxelRect(ctx, bx, by, 7, 2, '#deb887');
      drawVoxelRect(ctx, bx + 1, by + 3, 1, 1, '#3d2b1f');
      drawVoxelRect(ctx, bx + 5, by + 3, 1, 1, '#3d2b1f');
      break;
    }
    case 'sprinkle_piping': {
      // Hyper-Whimsy frosting trim & kitten ear decal on lower edge
      drawVoxelRect(ctx, frontX, frontY + frontH - 3, frontW, 3, '#ffffff');
      for (let sx = frontX + 3; sx < frontX + frontW - 3; sx += 6) {
        drawVoxelRect(ctx, sx, frontY + frontH - 2, 2, 1, sx % 12 === 0 ? '#00f5d4' : '#fee440');
      }
      break;
    }
  }
}

export const WeirdlingVoxelCanvas: React.FC<WeirdlingVoxelCanvasProps> = ({
  spec,
  reducedMotion,
  canvasRef,
}) => {
  const internalRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = canvasRef || internalRef;

  useEffect(() => {
    const outCanvas = activeRef.current;
    if (!outCanvas) return;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) return;

    // Offscreen low-res voxel buffer for true stair-stepped aliased retro 3D edges
    const buf = document.createElement('canvas');
    buf.width = LOGICAL_W;
    buf.height = LOGICAL_H;
    const ctx = buf.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const palette = CHASSIS_FINISH_META[spec.chassisFinish];
    const [fringeR, fringeG, fringeB] = hexToRgb(spec.vibrationFringeHex || palette.fringeHex);
    let animId = 0;

    const renderFrame = (nowMs: number) => {
      const t = reducedMotion ? 0 : nowMs / 1000;
      const stepPhase = reducedMotion ? 0 : Math.floor(t * 3) % 4;

      // Clear buffer transparent so we can compute exact 1px silhouette Color Vibration Fringe!
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.imageSmoothingEnabled = false;

      // Strictly 2:1 HORIZONTAL RECTANGLE CHASSIS facing STAGE RIGHT (Front Face + Left Side Panel)
      const frontW = 46; // 2:1 ratio -> 46w x 23h
      const frontH = 23;
      const depth = 11;
      const frontX = 34;
      const frontY = 33;
      const flapH = 8; // Top 1/3 Flap

      // 1. GRAVITY ANCHOR: Mandatory Oversized Platform Stompers (ZERO hovering, angled Stage Right!)
      const leftFootX = frontX - 2;
      const rightFootX = frontX + 25;
      const footY = frontY + frontH;
      // Back-left stomper
      drawVoxelRect(ctx, leftFootX - 3, footY, 15, 7, palette.stomperHex);
      drawVoxelRect(ctx, leftFootX - 3, footY + 7, 17, 4, '#1b1817'); // thick platform sole
      drawVoxelRect(ctx, leftFootX - 2, footY, 13, 1, palette.rimHex); // rim light on toe
      // Front-right stomper (extended Stage Right)
      drawVoxelRect(ctx, rightFootX - 1, footY, 16, 7, palette.stomperHex);
      drawVoxelRect(ctx, rightFootX - 1, footY + 7, 18, 4, '#1b1817'); // oversized platform sole
      drawVoxelRect(ctx, rightFootX, footY, 14, 1, palette.rimHex); // crisp rim lighting

      // 2. BACK VOXEL ARM STUB (Left Hand Slot — extending from Left Side Panel)
      const backArmX = frontX - depth - 5;
      const backArmY = frontY + 7;
      drawVoxelRect(ctx, backArmX, backArmY, 7, 5, palette.sideHex);
      drawVoxelRect(ctx, backArmX, backArmY, 7, 1, palette.rimHex);
      drawHeldItem(ctx, spec.leftHand, backArmX - 1, backArmY + 1, false);

      // 3. LEFT SIDE PANEL & TOP SURFACE (Surface Lock -> Front + Left Side Panel visible)
      drawObliqueFace(ctx, frontX - 1, frontY, depth, frontH, palette.sideHex);
      drawObliqueTop(ctx, frontX, frontY - 1, frontW, depth, palette.topHex);

      // Subsurface Scattering (SSS) internal light bounce on Left Side Panel
      drawVoxelRect(ctx, frontX - depth + 2, frontY + 2, 3, frontH - 8, palette.sssHex);

      // 4. FRONT FACE CHASSIS (Strictly Horizontal 2:1 Rectangle facing Stage Right)
      drawVoxelRect(ctx, frontX, frontY, frontW, frontH, palette.frontHex);

      // Subsurface Scattering (SSS) warm inner voxel luminance band
      ctx.globalAlpha = 0.28;
      drawVoxelRect(ctx, frontX + 4, frontY + flapH + 2, frontW - 8, frontH - flapH - 6, palette.sssHex);
      ctx.globalAlpha = 1;

      // Tartan weave pattern if MacFarlane Tartan chassis
      if (spec.chassisFinish === 'macfarlane_tartan') {
        for (let tx = frontX + 4; tx < frontX + frontW; tx += 8) {
          drawVoxelRect(ctx, tx, frontY, 2, frontH, '#1e3f30');
        }
        for (let ty = frontY + 4; ty < frontY + frontH; ty += 7) {
          drawVoxelRect(ctx, frontX, ty, frontW, 1, '#9e2a2b');
        }
      }

      // 5. BODY SLOT ACCESSORY (Applied cleanly to lower chassis surface)
      drawBodyAccessory(ctx, spec.bodySlot, frontX, frontY, frontW, frontH);

      // 6. THE FACE DNA — UPPER 1/3 FLAP + CRITICAL FLAP DROP SHADOW + SOLID BLACK SQUARE EYES + CARVED U SMILE + NULL NOSE
      // Upper 1/3 Flap
      drawVoxelRect(ctx, frontX, frontY, frontW, flapH, palette.flapHex);
      // Rim Lighting along top edge of chassis
      drawVoxelRect(ctx, frontX, frontY, frontW, 1, palette.rimHex);
      // Flap Drop Shadow (CRITICAL — distinct darker shadow cast beneath upper 1/3 flap)
      drawVoxelRect(ctx, frontX, frontY + flapH, frontW, 3, '#120d0a');
      drawVoxelRect(ctx, frontX + 1, frontY + flapH + 3, frontW - 2, 1, 'rgba(0,0,0,0.45)');
      // Brass clasps at bottom of flap
      drawVoxelRect(ctx, frontX + 6, frontY + flapH - 1, 3, 3, '#e9c46a');
      drawVoxelRect(ctx, frontX + frontW - 9, frontY + flapH - 1, 3, 3, '#e9c46a');

      // Two wide-set SOLID BLACK SQUARE EYES centered on the Top 1/3 Flap (slightly shifted right for Stage Right lock)
      const eyeY = frontY + 2;
      const leftEyeX = frontX + 12;
      const rightEyeX = frontX + 32;
      drawVoxelRect(ctx, leftEyeX, eyeY, 4, 4, '#000000');
      drawVoxelRect(ctx, rightEyeX, eyeY, 4, 4, '#000000');

      // Small "U" smile centered on Lower 2/3 — CARVED VOXEL GROOVE (NO realistic lips/teeth; NO nose!)
      const mouthX = frontX + 21;
      const mouthY = frontY + 14;
      // Recessed dark groove
      drawVoxelRect(ctx, mouthX, mouthY, 1, 3, '#120a07');
      drawVoxelRect(ctx, mouthX + 6, mouthY, 1, 3, '#120a07');
      drawVoxelRect(ctx, mouthX + 1, mouthY + 3, 5, 1, '#120a07');
      // Lower carved bevel catch-light
      drawVoxelRect(ctx, mouthX + 1, mouthY + 4, 5, 1, palette.rimHex);

      // 7. THE HANDLE: Exact Source Brown (#5D4037) on top center
      const handleX = frontX + 14;
      const handleY = frontY - 9;
      drawVoxelRect(ctx, handleX, handleY, 13, 2, '#5D4037');
      drawVoxelRect(ctx, handleX, handleY, 13, 1, '#795548'); // subtle top rim highlight
      drawVoxelRect(ctx, handleX, handleY + 2, 2, 5, '#5D4037');
      drawVoxelRect(ctx, handleX + 11, handleY + 2, 2, 5, '#5D4037');

      // 8. HEAD SLOT ACCESSORY (Hats/Helms sit around handle)
      drawHeadAccessory(ctx, spec.headSlot, frontX, frontY - 3, frontW);

      // 9. THE SENSORS (IMMUTABLE LAW): Two vertical antennae with glowing cubes — HIGHEST POINTS & 100% VISIBLE (poke straight through any hat!)
      const antLeftX = frontX + 9;
      const antRightX = frontX + 28;
      const antBaseY = frontY - 4;
      const antTopY = 5; // Absolute highest pixels on the entire render!
      // Poke-through collar if wearing headwear
      if (spec.headSlot !== 'none') {
        drawVoxelRect(ctx, antLeftX - 1, antBaseY - 7, 4, 2, '#1f1b18');
        drawVoxelRect(ctx, antRightX - 1, antBaseY - 7, 4, 2, '#1f1b18');
      }
      // Vertical steel/brass antennae shafts
      drawVoxelRect(ctx, antLeftX, antTopY + 4, 2, antBaseY - antTopY - 3, '#cbd5e1');
      drawVoxelRect(ctx, antRightX, antTopY + 4, 2, antBaseY - antTopY - 3, '#cbd5e1');
      // Glowing Voxel Cubes at the absolute highest points!
      const glowHex = spec.antennaGlowHex || palette.antennaHex;
      drawVoxelRect(ctx, antLeftX - 2, antTopY, 6, 5, glowHex);
      drawVoxelRect(ctx, antLeftX - 1, antTopY + 1, 3, 2, '#ffffff');
      drawVoxelRect(ctx, antRightX - 2, antTopY, 6, 5, glowHex);
      drawVoxelRect(ctx, antRightX - 1, antTopY + 1, 3, 2, '#ffffff');

      // 10. FRONT VOXEL ARM STUB (Right Hand Slot — extending Stage Right!)
      const frontArmX = frontX + frontW;
      const frontArmY = frontY + 12;
      drawVoxelRect(ctx, frontArmX, frontArmY, 7, 5, palette.frontHex);
      drawVoxelRect(ctx, frontArmX, frontArmY, 7, 1, palette.rimHex);
      drawHeldItem(ctx, spec.rightHand, frontArmX + 7, frontArmY + 1, true);

      // 11. THE VIBRATION LAYER: Pixel-exact 1px High-Saturation Color Vibration Fringe at the Aliased Silhouette!
      const img = ctx.getImageData(0, 0, LOGICAL_W, LOGICAL_H);
      const src = new Uint8ClampedArray(img.data);
      const dst = img.data;

      for (let y = 1; y < LOGICAL_H - 1; y++) {
        for (let x = 1; x < LOGICAL_W - 1; x++) {
          const idx = (y * LOGICAL_W + x) * 4;
          if (src[idx + 3] > 0) continue; // already solid subject pixel

          const hasSolidNeighbor =
            src[((y - 1) * LOGICAL_W + x) * 4 + 3] > 0 ||
            src[((y + 1) * LOGICAL_W + x) * 4 + 3] > 0 ||
            src[(y * LOGICAL_W + (x - 1)) * 4 + 3] > 0 ||
            src[(y * LOGICAL_W + (x + 1)) * 4 + 3] > 0;

          if (hasSolidNeighbor) {
            dst[idx] = fringeR;
            dst[idx + 1] = fringeG;
            dst[idx + 2] = fringeB;
            dst[idx + 3] = 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);

      // 12. COMPOSITE ONTO DEEP BLACK VOID (#000000) WITH ZERO ANTI-ALIASING + 8-BIT AURA PARTICLES NEAR HANDLE & ANTENNAE
      outCtx.imageSmoothingEnabled = false;
      outCtx.fillStyle = '#000000';
      outCtx.fillRect(0, 0, DISPLAY_W, DISPLAY_H);

      // Subtle grounded contact shadow beneath oversized stompers (so zero hovering!)
      outCtx.fillStyle = '#141418';
      outCtx.fillRect(130, 330, 260, 12);

      // Blit crisp stair-stepped voxel sprite 5x upscaled
      outCtx.drawImage(buf, 0, 0, LOGICAL_W, LOGICAL_H, 0, 0, DISPLAY_W, DISPLAY_H);

      // THE AURA: Thematic 8-bit pixel sparks/stars clustering specifically near the HANDLE and ANTENNAE
      const sparkColorA = spec.whimsyTier === 'hyper_whimsy' ? '#ff4d94' : glowHex;
      const sparkColorB = spec.whimsyTier === 'hyper_whimsy' ? '#72efdd' : '#ffffff';
      const auraPoints = [
        { x: (antLeftX - 5) * 5, y: (antTopY - 1) * 5, phase: 0 },
        { x: (antLeftX + 6) * 5, y: (antTopY + 2) * 5, phase: 1 },
        { x: (antRightX - 5) * 5, y: (antTopY + 1) * 5, phase: 2 },
        { x: (antRightX + 6) * 5, y: (antTopY - 1) * 5, phase: 3 },
        { x: (handleX + 6) * 5, y: (handleY - 3) * 5, phase: 1 },
        { x: (handleX - 2) * 5, y: (handleY - 1) * 5, phase: 2 },
        { x: (handleX + 14) * 5, y: (handleY - 2) * 5, phase: 0 },
      ];

      auraPoints.forEach((p, idx) => {
        const pulse = (stepPhase + p.phase) % 4;
        const dy = reducedMotion ? 0 : (pulse - 1) * -4;
        const size = pulse === 0 ? 5 : 4;
        outCtx.fillStyle = idx % 2 === 0 ? sparkColorA : sparkColorB;
        // 8-bit pixel plus-star
        outCtx.fillRect(p.x, p.y + dy, size, size);
        if (pulse === 0 || pulse === 2) {
          outCtx.fillRect(p.x - size, p.y + dy, size, size);
          outCtx.fillRect(p.x + size, p.y + dy, size, size);
          outCtx.fillRect(p.x, p.y + dy - size, size, size);
          outCtx.fillRect(p.x, p.y + dy + size, size, size);
        }
      });

      if (!reducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [spec, reducedMotion, activeRef]);

  return (
    <div className="relative w-full overflow-hidden rounded-lg border-2 border-[var(--border-strong)] bg-black">
      <canvas
        ref={activeRef}
        width={DISPLAY_W}
        height={DISPLAY_H}
        role="img"
        aria-label={`Retro voxel briefcase companion named ${spec.name}, facing stage right with Source Brown handle, oversized platform stompers, solid black square eyes on upper flap, carved U smile, and two glowing antennae poking visibly above the headwear on a deep black void.`}
        className="block w-full h-auto pixel-art"
      />
    </div>
  );
};
