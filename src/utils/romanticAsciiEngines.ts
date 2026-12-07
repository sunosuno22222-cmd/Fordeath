import { ASCII_RAMP } from './heartPulseEngine';

const RAMP_MAX = ASCII_RAMP.length - 1;

export interface AsciiCell {
  char: string;
  color: string;
}

const CRIMSON_STOPS: [number, number, number][] = [
  [0, 0, 0],
  [165, 38, 64],
  [190, 46, 76],
  [212, 54, 88],
  [230, 62, 98],
  [244, 72, 112],
  [252, 96, 130],
  [255, 136, 162],
  [255, 182, 198],
  [255, 226, 234],
];

const MOON_STOPS: [number, number, number][] = [
  [0, 0, 0],
  [110, 122, 148],
  [136, 148, 174],
  [162, 174, 198],
  [188, 198, 218],
  [212, 218, 232],
  [230, 232, 240],
  [244, 242, 244],
  [252, 248, 242],
  [255, 252, 245],
];

const STEM_STOPS: [number, number, number][] = [
  [0, 0, 0],
  [54, 96, 74],
  [68, 118, 90],
  [84, 140, 106],
  [104, 162, 124],
  [126, 184, 142],
  [148, 204, 162],
  [172, 220, 182],
  [196, 235, 204],
  [222, 246, 226],
];

/**
 * 1. Animated Blooming Rose in shaded ASCII (' .:-=+*#%@')
 */
export function evaluateRoseCell(
  r: number,
  c: number,
  rows: number,
  cols: number,
  t: number
): AsciiCell {
  const ny = (r / (rows - 1)) * 2 - 1;
  const nx = ((c / (cols - 1)) * 2 - 1) * 1.15;

  // Gentle breeze sway stronger near the blossom at the top
  const sway = Math.sin(t * 1.45 + (0.8 - ny) * 1.8) * 0.042 * Math.max(0, 0.75 - ny);
  const x = nx - sway;
  const y = ny;

  // Blossom centered at (0, -0.34)
  const bx = x;
  const by = (y + 0.34) * 1.15;
  const dist = Math.hypot(bx, by);
  const angle = Math.atan2(by, bx);

  // Layered rose petals modulation
  const petalWave =
    0.11 * Math.cos(3 * angle + 0.4) +
    0.07 * Math.cos(5 * angle - 1.1) +
    0.04 * Math.sin(7 * angle + t * 0.6);
  const bloomRadius = 0.56 + petalWave;

  if (dist < bloomRadius && y < 0.28) {
    const innerCore = Math.max(0, 1 - dist / bloomRadius);
    // Swirl pattern for tightly wound inner rose petals
    const swirl = 0.5 + 0.5 * Math.sin(dist * 18 - angle * 2 + Math.sin(t * 1.4) * 0.4);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.0 - dist * 3.5);
    const intensity = Math.min(
      1,
      0.22 + innerCore * 0.58 + swirl * 0.22 + pulse * 0.1
    );
    const d = Math.min(RAMP_MAX, Math.max(1, Math.round(intensity * RAMP_MAX)));
    const [cr, cg, cb] = CRIMSON_STOPS[d];
    return {
      char: ASCII_RAMP[d],
      color: `rgb(${cr},${cg},${cb})`,
    };
  }

  // Slender curved stem below blossom
  if (y >= 0.14 && y <= 0.88) {
    const stemCenter = Math.sin((y - 0.14) * 3.1) * 0.075;
    const stemDist = Math.abs(x - stemCenter);
    if (stemDist < 0.055) {
      const shade = 1 - stemDist / 0.055;
      const d = Math.min(7, Math.max(2, Math.round(shade * 6 + 1)));
      const [sr, sg, sb] = STEM_STOPS[d];
      return {
        char: ASCII_RAMP[d],
        color: `rgb(${sr},${sg},${sb})`,
      };
    }

    // Left leaf around y = 0.42
    const lx = (x - (stemCenter - 0.22)) * 1.15;
    const ly = (y - 0.41) * 2.4;
    const lRotX = lx * 0.86 + ly * 0.5;
    const lRotY = -lx * 0.5 + ly * 0.86;
    const leftLeaf = Math.hypot(lRotX / 0.24, lRotY / 0.13);
    if (leftLeaf < 1 && x < stemCenter) {
      const d = Math.min(7, Math.max(1, Math.round((1 - leftLeaf) * 6 + 1)));
      const [sr, sg, sb] = STEM_STOPS[d];
      return { char: ASCII_RAMP[d], color: `rgb(${sr},${sg},${sb})` };
    }

    // Right leaf around y = 0.62
    const rx = (x - (stemCenter + 0.22)) * 1.15;
    const ry = (y - 0.60) * 2.4;
    const rRotX = rx * 0.86 - ry * 0.5;
    const rRotY = rx * 0.5 + ry * 0.86;
    const rightLeaf = Math.hypot(rRotX / 0.24, rRotY / 0.13);
    if (rightLeaf < 1 && x > stemCenter) {
      const d = Math.min(7, Math.max(1, Math.round((1 - rightLeaf) * 6 + 1)));
      const [sr, sg, sb] = STEM_STOPS[d];
      return { char: ASCII_RAMP[d], color: `rgb(${sr},${sg},${sb})` };
    }
  }

  return { char: ' ', color: 'rgb(0,0,0)' };
}

// Deterministic twinkling stars for the night sky scene
const STAR_POSITIONS: { r: number; c: number; phase: number; speed: number; rose?: boolean }[] = [
  { r: 3, c: 8, phase: 0.2, speed: 1.8 },
  { r: 5, c: 42, phase: 1.4, speed: 2.3 },
  { r: 2, c: 34, phase: 2.8, speed: 1.5 },
  { r: 8, c: 47, phase: 0.9, speed: 2.1, rose: true },
  { r: 10, c: 5, phase: 3.1, speed: 1.7 },
  { r: 14, c: 44, phase: 1.9, speed: 2.6 },
  { r: 18, c: 7, phase: 4.2, speed: 1.4 },
  { r: 21, c: 39, phase: 0.6, speed: 2.0 },
  { r: 24, c: 12, phase: 2.3, speed: 1.9, rose: true },
  { r: 25, c: 46, phase: 3.7, speed: 1.6 },
  { r: 6, c: 16, phase: 1.1, speed: 2.4 },
  { r: 16, c: 36, phase: 2.9, speed: 1.5 },
];

/**
 * 2. Crescent Moon & Twinkling Stars in shaded ASCII (' .:-=+*#%@')
 */
export function evaluateMoonStarsCell(
  r: number,
  c: number,
  rows: number,
  cols: number,
  t: number
): AsciiCell {
  const ny = (r / (rows - 1)) * 2 - 1;
  const nx = ((c / (cols - 1)) * 2 - 1) * 1.15;

  // Crescent moon geometry
  const moonDist = Math.hypot(nx + 0.08, ny + 0.04);
  const cutoutDist = Math.hypot(nx - 0.19, ny + 0.14);

  if (moonDist < 0.62 && cutoutDist > 0.50) {
    const edge = Math.min((0.62 - moonDist) / 0.18, (cutoutDist - 0.50) / 0.18);
    const crater = 0.08 * Math.sin(nx * 14 + 1.2) * Math.cos(ny * 14);
    const glow = 0.08 * Math.sin(t * 1.4 + ny * 2);
    const intensity = Math.min(1, Math.max(0.15, edge * 0.78 + 0.2 + crater + glow));
    const d = Math.min(RAMP_MAX, Math.max(1, Math.round(intensity * RAMP_MAX)));
    const [mr, mg, mb] = MOON_STOPS[d];
    return {
      char: ASCII_RAMP[d],
      color: `rgb(${mr},${mg},${mb})`,
    };
  }

  // Check stars
  for (const star of STAR_POSITIONS) {
    if (star.r === r && star.c === c) {
      const twinkle = 0.5 + 0.5 * Math.sin(t * star.speed + star.phase);
      const char = twinkle > 0.7 ? '*' : twinkle > 0.35 ? '+' : ':';
      if (star.rose) {
        return {
          char,
          color: `rgb(251, ${Math.round(113 + twinkle * 70)}, ${Math.round(133 + twinkle * 60)})`,
        };
      }
      const lum = Math.round(145 + twinkle * 105);
      return {
        char,
        color: `rgb(${lum},${lum},${Math.min(255, lum + 10)})`,
      };
    }
  }

  return { char: ' ', color: 'rgb(0,0,0)' };
}

/**
 * 3. Voice / Long-Distance Connection Signal with Central Heart in ASCII
 */
export function evaluateVoiceWaveCell(
  r: number,
  c: number,
  rows: number,
  cols: number,
  t: number
): AsciiCell {
  const ny = (r / (rows - 1)) * 2 - 1;
  const nx = ((c / (cols - 1)) * 2 - 1) * 1.25;

  // Center heart embedded inside the audio wave
  const hx = nx * 1.65;
  const hy = -ny * 1.9;
  const ha = hx * hx + hy * hy - 0.36;
  const hf = ha * ha * ha - hx * hx * (hy * hy * hy) * 0.9;
  if (hf <= 0) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    const d = Math.min(RAMP_MAX, Math.max(5, Math.round(6 + pulse * 3)));
    const [cr, cg, cb] = CRIMSON_STOPS[d];
    return { char: ASCII_RAMP[d], color: `rgb(${cr},${cg},${cb})` };
  }

  // Animated voice waveform ribbons outside the central heart
  const envelope = Math.exp(-nx * nx * 0.9) * (0.25 + 0.75 * Math.min(1, Math.abs(nx) * 1.6));
  const waveAmp =
    envelope *
    (0.32 * Math.abs(Math.sin(nx * 4.8 - t * 3.8)) +
      0.24 * Math.abs(Math.cos(nx * 8.2 + t * 2.9)) +
      0.14);

  const absY = Math.abs(ny);
  if (absY <= waveAmp) {
    const closeness = 1 - absY / Math.max(0.08, waveAmp);
    const d = Math.min(RAMP_MAX - 1, Math.max(1, Math.round(closeness * 7 + 1)));
    // Soft blue-to-rose gradient across the signal wave
    const isOuter = Math.abs(nx) > 0.58;
    if (isOuter) {
      const b = Math.min(255, 165 + d * 11);
      const g = Math.min(240, 120 + d * 12);
      const rd = Math.min(220, 75 + d * 10);
      return { char: ASCII_RAMP[d], color: `rgb(${rd},${g},${b})` };
    }
    const [cr, cg, cb] = CRIMSON_STOPS[d];
    return { char: ASCII_RAMP[d], color: `rgb(${cr},${cg},${cb})` };
  }

  return { char: ' ', color: 'rgb(0,0,0)' };
}

// Precompute infinity curve samples for crisp distance evaluation
const INF_SAMPLES = 96;
const INF_POINTS: { x: number; y: number; theta: number }[] = Array.from(
  { length: INF_SAMPLES },
  (_, i) => {
    const theta = (i / INF_SAMPLES) * Math.PI * 2;
    const denom = 1 + Math.sin(theta) * Math.sin(theta);
    const x = (0.92 * Math.cos(theta)) / denom;
    const y = (0.85 * Math.sin(theta) * Math.cos(theta)) / denom;
    return { x, y, theta };
  }
);

/**
 * 4. Infinity / Eternal Promise Ribbon in shaded ASCII (' .:-=+*#%@')
 */
export function evaluateInfinityCell(
  r: number,
  c: number,
  rows: number,
  cols: number,
  t: number
): AsciiCell {
  const ny = (r / (rows - 1)) * 2 - 1;
  const nx = ((c / (cols - 1)) * 2 - 1) * 1.15;

  let minDist = 999;
  let bestTheta = 0;

  for (let i = 0; i < INF_SAMPLES; i++) {
    const p = INF_POINTS[i];
    const d = Math.hypot(nx - p.x, ny - p.y);
    if (d < minDist) {
      minDist = d;
      bestTheta = p.theta;
    }
  }

  const ribbonThickness = 0.16;
  if (minDist < ribbonThickness) {
    const baseShade = 1 - minDist / ribbonThickness;
    // Travelling luminous pulse around the infinity loop
    const pulseAngle = (t * 2.1) % (Math.PI * 2);
    const angleDiff = Math.atan2(
      Math.sin(bestTheta - pulseAngle),
      Math.cos(bestTheta - pulseAngle)
    );
    const traveller = Math.exp(-(angleDiff * angleDiff) / 0.35);

    const intensity = Math.min(1, baseShade * 0.72 + traveller * 0.45);
    const d = Math.min(RAMP_MAX, Math.max(1, Math.round(intensity * RAMP_MAX)));
    const [cr, cg, cb] = CRIMSON_STOPS[d];
    return {
      char: ASCII_RAMP[d],
      color: `rgb(${cr},${cg},${cb})`,
    };
  }

  return { char: ' ', color: 'rgb(0,0,0)' };
}

/**
 * Generates two smaller shaded ASCII hearts side-by-side linked by a subtle thread.
 */
export function generateTwinHeartsLines(): string[] {
  const rows = 22;
  const cols = 58;
  const lines: string[] = [];

  for (let r = 0; r < rows; r++) {
    let rowStr = '';
    const y = 1.25 - (r / (rows - 1)) * 2.45;

    for (let c = 0; c < cols; c++) {
      const x = ((c / (cols - 1)) * 2 - 1) * 1.75;

      // Left heart centered at x = -0.82, Right heart centered at x = +0.82
      const evalHeart = (hx: number, hy: number) => {
        const a = hx * hx + hy * hy - 0.56;
        return a * a * a - hx * hx * (hy * hy * hy) * 1.25;
      };

      const fLeft = evalHeart((x + 0.84) * 1.18, y * 1.18);
      const fRight = evalHeart((x - 0.84) * 1.18, y * 1.18);
      const fMin = Math.min(fLeft, fRight);

      if (fMin <= 0) {
        const depth = Math.min(1, Math.pow(-fMin, 0.35) * 1.15);
        const intensity = Math.min(1, depth * 0.85 + 0.15);
        const idx = Math.max(
          1,
          Math.min(RAMP_MAX, Math.round(intensity * RAMP_MAX))
        );
        rowStr += ASCII_RAMP[idx];
      } else if (
        Math.abs(y) < 0.08 &&
        Math.abs(x) < 0.36 &&
        c % 3 === 0
      ) {
        rowStr += '.';
      } else {
        rowStr += ' ';
      }
    }
    lines.push(rowStr);
  }

  return lines;
}
