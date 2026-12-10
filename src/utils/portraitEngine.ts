import { PORTRAIT_ART_LINES } from '../data/portraitArt';

export const PORTRAIT_ROWS = PORTRAIT_ART_LINES.length;
export const PORTRAIT_COLS = 58;

export type MouthViseme = 'closed' | 'parted' | 'ah' | 'ee' | 'oo' | 'smile' | 'scream';
export type FacialExpression =
  | 'neutral'
  | 'tender'
  | 'sentimental'
  | 'crying'
  | 'desperate'
  | 'scream'
  | 'intense'
  | 'eyesClosed'
  | 'smiling';

export type VoiceRegister = 'normal' | 'high' | 'deep';

export interface PortraitCell {
  char: string;
  color: string;
}

type CellRole = 'cavity' | 'teeth' | 'lip' | 'seam' | 'softLip';

interface MouthCellOverride {
  char: string;
  role: CellRole;
}

type MouthOverrideMap = Record<number, Record<number, MouthCellOverride>>;
type SparseCharMap = Record<number, Record<number, string>>;

function setMouthSlice(
  map: MouthOverrideMap,
  row: number,
  colStart: number,
  text: string,
  role: CellRole
): void {
  if (!map[row]) map[row] = {};
  for (let i = 0; i < text.length; i++) {
    map[row][colStart + i] = { char: text[i], role };
  }
}

function setCharSlice(
  map: SparseCharMap,
  row: number,
  colStart: number,
  text: string
): void {
  if (!map[row]) map[row] = {};
  for (let i = 0; i < text.length; i++) {
    map[row][colStart + i] = text[i];
  }
}

/**
 * Natural, finely contoured mouth visemes (thin 1-char lips aligned to cols 24..37, rows 24..28).
 * VISEME_CLOSED renders a single thin anime stroke with smooth skin around it.
 */
const VISEME_CLOSED: MouthOverrideMap = {};
setMouthSlice(VISEME_CLOSED, 24, 26, '==++==++==', 'softLip');
setMouthSlice(VISEME_CLOSED, 25, 26, '----------', 'seam');
setMouthSlice(VISEME_CLOSED, 26, 27, '========', 'softLip');

const VISEME_PARTED: MouthOverrideMap = {};
setMouthSlice(VISEME_PARTED, 24, 26, '.--====--.', 'lip');
setMouthSlice(VISEME_PARTED, 25, 26, ' .::::::. ', 'cavity');
setMouthSlice(VISEME_PARTED, 26, 27, '.-====-.', 'lip');

const VISEME_AH: MouthOverrideMap = {};
setMouthSlice(VISEME_AH, 24, 25, '.--======--.', 'lip');
setMouthSlice(VISEME_AH, 24, 28, '======', 'teeth');
setMouthSlice(VISEME_AH, 25, 25, ':', 'lip');
setMouthSlice(VISEME_AH, 25, 26, '          ', 'cavity');
setMouthSlice(VISEME_AH, 25, 36, ':', 'lip');
setMouthSlice(VISEME_AH, 26, 26, ':', 'lip');
setMouthSlice(VISEME_AH, 26, 27, '        ', 'cavity');
setMouthSlice(VISEME_AH, 26, 35, ':', 'lip');
setMouthSlice(VISEME_AH, 27, 27, '.-====-.', 'lip');

const VISEME_SCREAM: MouthOverrideMap = {};
setMouthSlice(VISEME_SCREAM, 24, 24, '.--========--.', 'lip');
setMouthSlice(VISEME_SCREAM, 24, 27, '========', 'teeth');
setMouthSlice(VISEME_SCREAM, 25, 24, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 25, 25, '            ', 'cavity');
setMouthSlice(VISEME_SCREAM, 25, 37, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 26, 24, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 26, 25, '            ', 'cavity');
setMouthSlice(VISEME_SCREAM, 26, 37, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 27, 25, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 27, 26, '          ', 'cavity');
setMouthSlice(VISEME_SCREAM, 27, 28, '======', 'teeth');
setMouthSlice(VISEME_SCREAM, 27, 36, ':', 'lip');
setMouthSlice(VISEME_SCREAM, 28, 26, '.-======-.', 'lip');

const VISEME_EE: MouthOverrideMap = {};
setMouthSlice(VISEME_EE, 24, 24, '.--========--.', 'lip');
setMouthSlice(VISEME_EE, 25, 24, ':', 'lip');
setMouthSlice(VISEME_EE, 25, 25, '==========', 'teeth');
setMouthSlice(VISEME_EE, 25, 35, ' :', 'lip');
setMouthSlice(VISEME_EE, 26, 25, ':', 'lip');
setMouthSlice(VISEME_EE, 26, 26, '        ', 'cavity');
setMouthSlice(VISEME_EE, 26, 34, ':', 'lip');
setMouthSlice(VISEME_EE, 27, 26, '.-======-.', 'lip');

const VISEME_OO: MouthOverrideMap = {};
setMouthSlice(VISEME_OO, 24, 28, '.-====-.', 'lip');
setMouthSlice(VISEME_OO, 25, 27, ':', 'lip');
setMouthSlice(VISEME_OO, 25, 28, '     ', 'cavity');
setMouthSlice(VISEME_OO, 25, 33, ':', 'lip');
setMouthSlice(VISEME_OO, 26, 27, ':', 'lip');
setMouthSlice(VISEME_OO, 26, 28, '     ', 'cavity');
setMouthSlice(VISEME_OO, 26, 33, ':', 'lip');
setMouthSlice(VISEME_OO, 27, 28, '.-====-.', 'lip');

const VISEME_SMILE: MouthOverrideMap = {};
setMouthSlice(VISEME_SMILE, 24, 23, '.-.          .-.', 'lip');
setMouthSlice(VISEME_SMILE, 25, 24, ':', 'lip');
setMouthSlice(VISEME_SMILE, 25, 25, '==========', 'teeth');
setMouthSlice(VISEME_SMILE, 25, 35, ':', 'lip');
setMouthSlice(VISEME_SMILE, 26, 25, ':', 'lip');
setMouthSlice(VISEME_SMILE, 26, 26, '        ', 'cavity');
setMouthSlice(VISEME_SMILE, 26, 34, ':', 'lip');
setMouthSlice(VISEME_SMILE, 27, 26, '.-======-.', 'lip');

const EYES_CLOSED_CALM_MAP: SparseCharMap = {};
setCharSlice(EYES_CLOSED_CALM_MAP, 15, 14, '..:-------:.');
setCharSlice(EYES_CLOSED_CALM_MAP, 15, 35, '.:-------:..');
setCharSlice(EYES_CLOSED_CALM_MAP, 16, 14, '..:-------:.');
setCharSlice(EYES_CLOSED_CALM_MAP, 16, 35, '.:-------:..');
setCharSlice(EYES_CLOSED_CALM_MAP, 17, 14, '.:--=====-:.');
setCharSlice(EYES_CLOSED_CALM_MAP, 17, 35, '.:-=====--:.');
setCharSlice(EYES_CLOSED_CALM_MAP, 18, 15, '.:--------:.');
setCharSlice(EYES_CLOSED_CALM_MAP, 18, 35, '.:--------:.');

const EYES_SENTIMENTAL_MAP: SparseCharMap = {};
setCharSlice(EYES_SENTIMENTAL_MAP, 15, 14, '..:--==//:.');
setCharSlice(EYES_SENTIMENTAL_MAP, 15, 35, '.\\\\==--:..');
setCharSlice(EYES_SENTIMENTAL_MAP, 16, 14, '..:-------:.');
setCharSlice(EYES_SENTIMENTAL_MAP, 16, 35, '.:-------:..');
setCharSlice(EYES_SENTIMENTAL_MAP, 17, 14, '.:--=====-:.');
setCharSlice(EYES_SENTIMENTAL_MAP, 17, 35, '.:-=====--:.');
setCharSlice(EYES_SENTIMENTAL_MAP, 18, 15, '.:---==---:.');
setCharSlice(EYES_SENTIMENTAL_MAP, 18, 35, '.:---==---:.');

const EYES_CRYING_MAP: SparseCharMap = {};
setCharSlice(EYES_CRYING_MAP, 15, 14, '..:---=//:.');
setCharSlice(EYES_CRYING_MAP, 15, 35, '.\\\\=---:..');
setCharSlice(EYES_CRYING_MAP, 16, 14, '.:--==++>:.');
setCharSlice(EYES_CRYING_MAP, 16, 35, '.:<++==--:.');
setCharSlice(EYES_CRYING_MAP, 17, 14, '.:--====>>:');
setCharSlice(EYES_CRYING_MAP, 17, 35, ':<<====--:.');
setCharSlice(EYES_CRYING_MAP, 18, 15, '.:--====--:.');
setCharSlice(EYES_CRYING_MAP, 18, 35, '.:--====--:.');

const EYES_SMILE_MAP: SparseCharMap = {};
setCharSlice(EYES_SMILE_MAP, 15, 14, '..:-------:.');
setCharSlice(EYES_SMILE_MAP, 15, 35, '.:-------:..');
setCharSlice(EYES_SMILE_MAP, 16, 14, '.:--====--:.');
setCharSlice(EYES_SMILE_MAP, 16, 35, '.:--====--:.');
setCharSlice(EYES_SMILE_MAP, 17, 14, '.://====\\\\:.');
setCharSlice(EYES_SMILE_MAP, 17, 35, '.://====\\\\:.');
setCharSlice(EYES_SMILE_MAP, 18, 15, '.:--------:.');
setCharSlice(EYES_SMILE_MAP, 18, 35, '.:--------:.');

const EYES_DESPERATE_MAP: SparseCharMap = {};
setCharSlice(EYES_DESPERATE_MAP, 15, 14, '..:==\\\\\\:.');
setCharSlice(EYES_DESPERATE_MAP, 15, 35, '.:///==:..');
setCharSlice(EYES_DESPERATE_MAP, 16, 14, '.:--====>>:');
setCharSlice(EYES_DESPERATE_MAP, 16, 35, ':<<====--:.');
setCharSlice(EYES_DESPERATE_MAP, 17, 14, '.:--====--:.');
setCharSlice(EYES_DESPERATE_MAP, 17, 35, '.:--====--:.');
setCharSlice(EYES_DESPERATE_MAP, 18, 15, '.:-======-:.');
setCharSlice(EYES_DESPERATE_MAP, 18, 35, '.:-======-:.');

const EYES_SCREAM_MAP: SparseCharMap = {};
setCharSlice(EYES_SCREAM_MAP, 15, 14, '.:====\\\\:.');
setCharSlice(EYES_SCREAM_MAP, 15, 35, '.:/====:..');
setCharSlice(EYES_SCREAM_MAP, 16, 14, ':=--=+++>>>');
setCharSlice(EYES_SCREAM_MAP, 16, 35, '<<<+++=--=:');
setCharSlice(EYES_SCREAM_MAP, 17, 14, '.:--====>>:');
setCharSlice(EYES_SCREAM_MAP, 17, 35, ':<<====--:.');
setCharSlice(EYES_SCREAM_MAP, 18, 15, '.:--====--:.');
setCharSlice(EYES_SCREAM_MAP, 18, 35, '.:--====--:.');

const VISEME_MAP: Record<MouthViseme, MouthOverrideMap> = {
  closed: VISEME_CLOSED,
  parted: VISEME_PARTED,
  ah: VISEME_AH,
  ee: VISEME_EE,
  oo: VISEME_OO,
  smile: VISEME_SMILE,
  scream: VISEME_SCREAM,
};

const BRIGHT_PALETTE: Record<string, [number, number, number]> = {
  ' ': [0, 0, 0],
  '.': [136, 114, 122],
  ':': [172, 145, 155],
  '-': [205, 176, 186],
  '=': [228, 202, 212],
  '+': [242, 220, 228],
  '*': [249, 234, 240],
  '#': [253, 243, 247],
  '%': [255, 249, 252],
  '@': [255, 255, 255],
};

function getTearGlyph(
  r: number,
  c: number,
  expression: FacialExpression,
  tearTick: number
): string | null {
  if (expression === 'sentimental') {
    if (r === 18 && (c === 18 || c === 39)) {
      return tearTick % 2 === 0 ? '*' : ':';
    }
    return null;
  }

  if (expression === 'crying' || expression === 'scream') {
    const leftMatch = c === 18;
    const rightMatch = c === 39;
    if ((leftMatch || rightMatch) && r >= 18 && r <= 20) {
      const phase = (r - 18 + tearTick) % 3;
      if (phase === 0) return '*';
      if (phase === 1) return '|';
      return ':';
    }
    return null;
  }

  return null;
}

export function evaluatePortraitCell(
  r: number,
  c: number,
  viseme: MouthViseme,
  expression: FacialExpression,
  _isBlinking: boolean,
  emotionWarmth: number = 0,
  isIntenseGlow: number = 0,
  tearTick: number = 0,
  voiceRegister: VoiceRegister = 'normal'
): PortraitCell {
  const line = PORTRAIT_ART_LINES[r] ?? '';
  let ch = line[c] ?? ' ';

  // 1. Always keep eyes closed (no blinking) with subtle brow shifts
  let eyeMap: SparseCharMap = EYES_CLOSED_CALM_MAP;
  if (expression === 'scream' || expression === 'intense') {
    eyeMap = EYES_SCREAM_MAP;
  } else if (expression === 'desperate') {
    eyeMap = EYES_DESPERATE_MAP;
  } else if (expression === 'crying') {
    eyeMap = EYES_CRYING_MAP;
  } else if (expression === 'sentimental' || expression === 'tender') {
    eyeMap = EYES_SENTIMENTAL_MAP;
  } else if (expression === 'smiling') {
    eyeMap = EYES_SMILE_MAP;
  }

  const eyeCh = eyeMap[r]?.[c];
  if (eyeCh !== undefined) ch = eyeCh;

  // 2. Gentle tear droplets on sentimental / crying / screaming lines
  const tearCh = getTearGlyph(r, c, expression, tearTick);
  if (tearCh) {
    return {
      char: tearCh,
      color: tearCh === '*' ? 'rgb(218,242,255)' : 'rgb(148,205,244)',
    };
  }

  // 3. Natural mouth viseme layer (wide scream mouth reserved strictly for scream visemes or scream 'ah')
  const effectiveViseme: MouthViseme =
    viseme === 'scream' || (expression === 'scream' && viseme === 'ah') ? 'scream' : viseme;

  const mouthOverride = VISEME_MAP[effectiveViseme]?.[r]?.[c];
  if (mouthOverride) {
    if (mouthOverride.role === 'cavity') {
      return {
        char: mouthOverride.char === ' ' ? ' ' : mouthOverride.char,
        color: mouthOverride.char === ' ' ? 'rgb(0,0,0)' : 'rgb(34,10,18)',
      };
    }
    if (mouthOverride.role === 'seam') {
      return {
        char: mouthOverride.char,
        color: 'rgb(84,52,64)',
      };
    }
    if (mouthOverride.role === 'softLip') {
      return {
        char: mouthOverride.char,
        color: 'rgb(234,204,214)',
      };
    }
    if (mouthOverride.role === 'teeth') {
      return {
        char: mouthOverride.char,
        color: 'rgb(252,248,250)',
      };
    }
    return {
      char: mouthOverride.char,
      color: 'rgb(232,174,192)',
    };
  }

  if (ch === ' ') {
    return { char: ' ', color: 'rgb(0,0,0)' };
  }

  const [br, bg, bb] = BRIGHT_PALETTE[ch] ?? [220, 195, 205];

  // Subtle contrast shift for alternate vocal registers (no red tint)
  if (voiceRegister === 'high' && r >= 10 && r <= 30 && c >= 12 && c <= 46) {
    const rr = Math.min(255, Math.round(br * 0.94 + 14));
    const rg = Math.min(255, Math.round(bg * 0.96 + 8));
    const rb = Math.min(255, Math.round(bb * 1.06 + 18));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  if (isIntenseGlow > 0.05 && r >= 14 && r <= 30 && c >= 12 && c <= 46) {
    const intensity = Math.min(1, isIntenseGlow) * 0.36;
    const rr = Math.min(255, Math.round(br + (235 - br) * intensity));
    const rg = Math.round(bg * (1 - intensity * 0.28));
    const rb = Math.round(bb * (1 - intensity * 0.2));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  if (emotionWarmth > 0.05 && r >= 18 && r <= 29 && c >= 16 && c <= 43) {
    const warm = Math.min(1, emotionWarmth) * 0.42;
    const rr = Math.min(255, Math.round(br + (255 - br) * warm));
    const rg = Math.min(255, Math.round(bg * (1 - warm * 0.12)));
    const rb = Math.min(255, Math.round(bb * (1 - warm * 0.06)));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  return { char: ch, color: `rgb(${br},${bg},${bb})` };
}
