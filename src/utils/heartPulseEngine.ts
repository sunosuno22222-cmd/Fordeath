import { HEART_ART_LINES } from '../data/heartArt';

export const ASCII_RAMP = ' .:-=+*#%@';
const RAMP_MAX = ASCII_RAMP.length - 1;

const PAD_X = 2;
const PAD_Y = 1;

export interface HeartGrid {
  rows: number;
  cols: number;
  baseChars: string[][];
  baseDensity: Float32Array;
  activeIndices: number[];
  centerRow: number;
  centerCol: number;
}

function charToDensity(ch: string): number {
  const idx = ASCII_RAMP.indexOf(ch);
  return idx >= 0 ? idx : 0;
}

export function buildHeartGrid(lines: readonly string[] = HEART_ART_LINES): HeartGrid {
  const rawRows = lines.length;
  const rawCols = Math.max(...lines.map((line) => line.length));
  const rows = rawRows + PAD_Y * 2;
  const cols = rawCols + PAD_X * 2;

  const baseChars: string[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ' ')
  );
  const baseDensity = new Float32Array(rows * cols);

  let sumR = 0;
  let sumC = 0;
  let weightSum = 0;

  for (let r = 0; r < rawRows; r++) {
    const line = lines[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      const gr = r + PAD_Y;
      const gc = c + PAD_X;
      baseChars[gr][gc] = ch;
      const d = charToDensity(ch);
      baseDensity[gr * cols + gc] = d;
      if (d > 0) {
        sumR += gr * d;
        sumC += gc * d;
        weightSum += d;
      }
    }
  }

  const centerRow = weightSum > 0 ? sumR / weightSum : rows / 2;
  const centerCol = weightSum > 0 ? sumC / weightSum : cols / 2;

  // Mark cells near any non-space character so background spaces remain lightweight
  const activeIndices: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let hasNeighbor = false;
      for (let dr = -1; dr <= 1 && !hasNeighbor; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            if (baseDensity[nr * cols + nc] > 0) {
              hasNeighbor = true;
              break;
            }
          }
        }
      }
      if (hasNeighbor) {
        activeIndices.push(r * cols + c);
      }
    }
  }

  return {
    rows,
    cols,
    baseChars,
    baseDensity,
    activeIndices,
    centerRow,
    centerCol,
  };
}

function sampleDensityBilinear(
  grid: HeartGrid,
  r: number,
  c: number
): number {
  const { rows, cols, baseDensity } = grid;
  const r0 = Math.floor(r);
  const c0 = Math.floor(c);
  const fr = r - r0;
  const fc = c - c0;

  const get = (rr: number, cc: number) => {
    if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) return 0;
    return baseDensity[rr * cols + cc];
  };

  const d00 = get(r0, c0);
  const d01 = get(r0, c0 + 1);
  const d10 = get(r0 + 1, c0);
  const d11 = get(r0 + 1, c0 + 1);

  return (
    d00 * (1 - fr) * (1 - fc) +
    d01 * (1 - fr) * fc +
    d10 * fr * (1 - fc) +
    d11 * fr * fc
  );
}

function gaussian(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z);
}

export interface CardiacFrame {
  lub: number;
  dub: number;
  radialScale: number;
  globalScale: number;
  wavePos: number;
  isRest: boolean;
}

/**
 * Evaluates a realistic cardiac cycle with Lub-Dub systole & diastole rest.
 */
export function evaluateCardiacCycle(elapsedSeconds: number): CardiacFrame {
  const period = 1.05;
  const phase = (elapsedSeconds % period) / period;

  const lub = gaussian(phase, 0.14, 0.048);
  const dub = gaussian(phase, 0.34, 0.055) * 0.72;

  const preExpand = gaussian(phase, 0.07, 0.035) * 0.022;
  const squeeze = lub * 0.048 + dub * 0.026;
  const radialScale = 1 - preExpand + squeeze;

  const globalScale = 1 + lub * 0.042 + dub * 0.026 - preExpand * 0.35;
  const wavePos = phase < 0.5 ? phase / 0.5 : 1;
  const isRest = lub < 0.015 && dub < 0.015 && preExpand < 0.002;

  return {
    lub,
    dub,
    radialScale,
    globalScale,
    wavePos,
    isRest,
  };
}

// Precomputed arterial color palette from dim edge to glowing highlight
const COLOR_STOPS: [number, number, number][] = [
  [0, 0, 0],         // 0: space
  [175, 42, 68],     // 1: .
  [196, 48, 78],     // 2: :
  [215, 54, 88],     // 3: -
  [232, 60, 96],     // 4: =
  [244, 68, 108],    // 5: +
  [252, 92, 126],    // 6: *
  [255, 132, 158],   // 7: #
  [255, 178, 194],   // 8: %
  [255, 224, 232],   // 9: @
];

export function computeCellAppearance(
  grid: HeartGrid,
  index: number,
  frame: CardiacFrame
): { char: string; color: string } {
  const { cols, baseChars, centerRow, centerCol, rows } = grid;
  const r = Math.floor(index / cols);
  const c = index % cols;

  if (frame.isRest) {
    const ch = baseChars[r][c];
    const d = charToDensity(ch);
    const [cr, cg, cb] = COLOR_STOPS[d];
    return {
      char: ch,
      color: `rgb(${cr},${cg},${cb})`,
    };
  }

  const normY = r / (rows - 1);
  const ventricleWeight = Math.exp(-Math.pow((normY - 0.56) / 0.28, 2));
  const vesselWeight = Math.exp(-Math.pow((normY - 0.24) / 0.22, 2));
  const localPulse =
    frame.lub * (0.45 + 0.75 * ventricleWeight) +
    frame.dub * (0.35 + 0.85 * vesselWeight);

  const waveFocus = Math.exp(
    -Math.pow((normY - (0.72 - frame.wavePos * 0.58)) / 0.22, 2)
  );

  const localRadialScale =
    1 + (frame.radialScale - 1) * (0.65 + 0.55 * ventricleWeight + 0.35 * vesselWeight);

  const dr = (r - centerRow) * localRadialScale;
  const dc = (c - centerCol) * (localRadialScale * 1.015);
  const sampled = sampleDensityBilinear(grid, centerRow + dr, centerCol + dc);

  if (sampled < 0.35) {
    return { char: ' ', color: 'rgb(0,0,0)' };
  }

  const densityBoost = localPulse * 1.45 + waveFocus * (frame.lub + frame.dub) * 0.85;
  const adjustedDensity = Math.min(
    RAMP_MAX,
    Math.max(1, Math.round(sampled + densityBoost))
  );

  const [br, bg, bb] = COLOR_STOPS[adjustedDensity];
  const flash = Math.min(1, localPulse * 0.65 + waveFocus * frame.lub * 0.35);
  const fr = Math.min(255, Math.round(br + (255 - br) * flash * 0.42));
  const fg = Math.min(255, Math.round(bg + (228 - bg) * flash * 0.32));
  const fb = Math.min(255, Math.round(bb + (236 - bb) * flash * 0.35));

  return {
    char: ASCII_RAMP[adjustedDensity],
    color: `rgb(${fr},${fg},${fb})`,
  };
}

// Luminous pearl-silver / soft rose-white palette for the animated ASCII soul
const SOUL_COLOR_STOPS: [number, number, number][] = [
  [0, 0, 0],         // 0: space
  [120, 134, 168],   // 1: .
  [145, 162, 198],   // 2: :
  [172, 186, 218],   // 3: -
  [198, 206, 232],   // 4: =
  [219, 221, 242],   // 5: +
  [236, 228, 244],   // 6: *
  [248, 232, 242],   // 7: #
  [255, 238, 244],   // 8: %
  [255, 250, 252],   // 9: @
];

/**
 * Evaluates an organic, gently breathing & ascending soul in the exact same
 * shaded ASCII material (' .:-=+*#%@').
 */
export function evaluateSoulCell(
  r: number,
  c: number,
  rows: number,
  cols: number,
  t: number
): { char: string; color: string } {
  // Normalize coordinates: y in [-1, 1] (top -1, bottom +1), x aspect-corrected
  const ny = (r / (rows - 1)) * 2 - 1;
  const nx = ((c / (cols - 1)) * 2 - 1) * 1.18;

  // Gentle breathing & floating offset
  const floatY = Math.sin(t * 1.6) * 0.05;
  const breath = 1 + Math.sin(t * 2.1) * 0.055;
  const y = ny - floatY;

  // Ethereal teardrop/spirit sway increasing toward the rising wisp at the top
  const sway = Math.sin(t * 2.4 + y * 3.8) * (0.045 + Math.max(0, -y) * 0.11);
  const x = nx - sway;

  // Soul silhouette: luminous rounded core near y = 0.12 tapering gently upward into rising wisps
  const widthFactor = y < 0.12 ? 0.56 * Math.max(0.18, 1 - Math.pow((-y + 0.12) * 0.88, 1.15)) : 0.56;
  const bodyDist = Math.hypot(x / (widthFactor * breath), (y - 0.12) / (0.64 * breath));

  // Inner bright essence core
  const coreDist = Math.hypot(x / (0.30 * breath), (y - 0.18) / (0.34 * breath));
  const coreGlow = Math.exp(-coreDist * coreDist * 2.6);

  // Subtle upward-drifting energy ripples
  const ripple = Math.sin(y * 10 + t * 3.6 - Math.abs(x) * 4) * 0.12;
  const bodyVal = Math.max(0, 1 - bodyDist) + coreGlow * 0.55 + ripple * Math.max(0, 1 - bodyDist * 0.85);

  // Delicate floating aura particles drifting gently upward around the soul
  const sparkWave = Math.sin(c * 1.7 + t * 2.2) * Math.cos(r * 1.3 + t * 2.8);
  const inAura = bodyDist > 0.92 && bodyDist < 1.38 && sparkWave > 0.86;

  if (bodyVal < 0.16 && !inAura) {
    return { char: ' ', color: 'rgb(0,0,0)' };
  }

  let density: number;
  if (inAura && bodyVal < 0.16) {
    density = sparkWave > 0.93 ? 2 : 1;
  } else {
    const normalized = Math.min(1, Math.max(0.08, bodyVal / 1.25));
    density = Math.min(RAMP_MAX, Math.max(1, Math.round(normalized * RAMP_MAX)));
  }

  const [sr, sg, sb] = SOUL_COLOR_STOPS[density];
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
  const cr = Math.min(255, Math.round(sr + pulse * 14));
  const cg = Math.min(255, Math.round(sg + pulse * 10));
  const cb = Math.min(255, Math.round(sb + pulse * 12));

  return {
    char: ASCII_RAMP[density],
    color: `rgb(${cr},${cg},${cb})`,
  };
}
