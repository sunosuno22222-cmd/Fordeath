import { PORTRAIT_ART_LINES } from '../data/portraitArt';

export const PORTRAIT_ROWS = PORTRAIT_ART_LINES.length;
export const PORTRAIT_COLS = 58;

export type MouthViseme = 'closed' | 'parted' | 'ah' | 'ee' | 'oo' | 'smile';
export type FacialExpression = 'neutral' | 'tender' | 'intense' | 'eyesClosed' | 'smiling';

export interface PortraitCell {
  char: string;
  color: string;
}

type CellRole = 'cavity' | 'teeth' | 'lip';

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
 * High-contrast mouth overrides (centered around cols 25..36, rows 24..27):
 * Dark interior cavity + bright sculpted lips + crisp teeth highlights make every
 * mouth shape unmistakably visible against the skin tones.
 */
const VISEME_CLOSED: MouthOverrideMap = {};
setMouthSlice(VISEME_CLOSED, 24, 26, '+=+==++===', 'lip');
setMouthSlice(VISEME_CLOSED, 25, 26, '.:------:.', 'cavity');
setMouthSlice(VISEME_CLOSED, 26, 27, '++======++', 'lip');

const VISEME_PARTED: MouthOverrideMap = {};
setMouthSlice(VISEME_PARTED, 24, 25, '*+=--====--=+*', 'lip');
setMouthSlice(VISEME_PARTED, 25, 26, ' .::::::::. ', 'cavity');
setMouthSlice(VISEME_PARTED, 26, 26, '*++======++*', 'lip');

const VISEME_AH: MouthOverrideMap = {};
setMouthSlice(VISEME_AH, 24, 24, '*#+--======--+#*', 'lip');
setMouthSlice(VISEME_AH, 24, 28, '====', 'teeth');
setMouthSlice(VISEME_AH, 25, 25, '* ', 'lip');
setMouthSlice(VISEME_AH, 25, 26, '          ', 'cavity');
setMouthSlice(VISEME_AH, 25, 36, ' *', 'lip');
setMouthSlice(VISEME_AH, 26, 26, '* ', 'lip');
setMouthSlice(VISEME_AH, 26, 27, '        ', 'cavity');
setMouthSlice(VISEME_AH, 26, 35, ' *', 'lip');
setMouthSlice(VISEME_AH, 27, 26, '*#+======+#*', 'lip');

const VISEME_EE: MouthOverrideMap = {};
setMouthSlice(VISEME_EE, 24, 23, '*#+--========--+#*', 'lip');
setMouthSlice(VISEME_EE, 25, 24, '*', 'lip');
setMouthSlice(VISEME_EE, 25, 25, '==========', 'teeth');
setMouthSlice(VISEME_EE, 25, 35, '  *', 'lip');
setMouthSlice(VISEME_EE, 26, 24, '*#', 'lip');
setMouthSlice(VISEME_EE, 26, 26, '        ', 'cavity');
setMouthSlice(VISEME_EE, 26, 34, '#*', 'lip');
setMouthSlice(VISEME_EE, 27, 25, '++======++', 'lip');

const VISEME_OO: MouthOverrideMap = {};
setMouthSlice(VISEME_OO, 24, 27, '.*#====#*.', 'lip');
setMouthSlice(VISEME_OO, 25, 27, '*#', 'lip');
setMouthSlice(VISEME_OO, 25, 29, '    ', 'cavity');
setMouthSlice(VISEME_OO, 25, 33, '#*', 'lip');
setMouthSlice(VISEME_OO, 26, 27, '*#', 'lip');
setMouthSlice(VISEME_OO, 26, 29, '    ', 'cavity');
setMouthSlice(VISEME_OO, 26, 33, '#*', 'lip');
setMouthSlice(VISEME_OO, 27, 28, '.*#==#*.', 'lip');

const VISEME_SMILE: MouthOverrideMap = {};
setMouthSlice(VISEME_SMILE, 22, 20, '*#%%', 'lip');
setMouthSlice(VISEME_SMILE, 22, 40, '%%#*', 'lip');
setMouthSlice(VISEME_SMILE, 24, 22, ':-.          .-:', 'lip');
setMouthSlice(VISEME_SMILE, 25, 23, '*#', 'lip');
setMouthSlice(VISEME_SMILE, 25, 25, '==========', 'teeth');
setMouthSlice(VISEME_SMILE, 25, 35, '#*', 'lip');
setMouthSlice(VISEME_SMILE, 26, 24, '*#+', 'lip');
setMouthSlice(VISEME_SMILE, 26, 27, '      ', 'cavity');
setMouthSlice(VISEME_SMILE, 26, 33, '+#*', 'lip');
setMouthSlice(VISEME_SMILE, 27, 25, '..*#====#*..', 'lip');

/**
 * Eye & brow geometry in PORTRAIT_ART_LINES:
 * - Row 15: upper lids / brows (left cols 14..24, right cols 35..45)
 * - Row 16: eye line           (left cols 14..24, right cols 35..45)
 * - Row 17: lower lids         (left cols 14..24, right cols 35..45)
 */
const EYES_CLOSED_MAP: SparseCharMap = {};
setCharSlice(EYES_CLOSED_MAP, 15, 14, '..:-------:.');
setCharSlice(EYES_CLOSED_MAP, 15, 35, '.:-------:..');
setCharSlice(EYES_CLOSED_MAP, 16, 14, '..:-------:.');
setCharSlice(EYES_CLOSED_MAP, 16, 35, '.:-------:..');
setCharSlice(EYES_CLOSED_MAP, 17, 15, '.:--===--:.');
setCharSlice(EYES_CLOSED_MAP, 17, 36, '.:--===--:');

const EYES_SMILE_MAP: SparseCharMap = {};
setCharSlice(EYES_SMILE_MAP, 16, 14, ':#%*:--.:@#');
setCharSlice(EYES_SMILE_MAP, 16, 35, ':*%=.--:#%:');
setCharSlice(EYES_SMILE_MAP, 17, 14, '=##*+===+*+');
setCharSlice(EYES_SMILE_MAP, 17, 36, '+*+===+*##=');

const EYES_INTENSE_MAP: SparseCharMap = {};
setCharSlice(EYES_INTENSE_MAP, 15, 14, '..=======:.');
setCharSlice(EYES_INTENSE_MAP, 15, 36, '.:=======..');
setCharSlice(EYES_INTENSE_MAP, 16, 14, ':=#%@@@%*:=');
setCharSlice(EYES_INTENSE_MAP, 16, 35, '=:*%@@@%#=:' );

const EYES_TENDER_MAP: SparseCharMap = {};
setCharSlice(EYES_TENDER_MAP, 15, 14, '..:------:.');
setCharSlice(EYES_TENDER_MAP, 15, 35, '.:------:..');

const VISEME_MAP: Record<MouthViseme, MouthOverrideMap> = {
  closed: VISEME_CLOSED,
  parted: VISEME_PARTED,
  ah: VISEME_AH,
  ee: VISEME_EE,
  oo: VISEME_OO,
  smile: VISEME_SMILE,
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

export function evaluatePortraitCell(
  r: number,
  c: number,
  viseme: MouthViseme,
  expression: FacialExpression,
  isBlinking: boolean,
  emotionWarmth: number = 0,
  isIntenseGlow: number = 0
): PortraitCell {
  const line = PORTRAIT_ART_LINES[r] ?? '';
  let ch = line[c] ?? ' ';

  // 1. Eyes layer
  if (isBlinking || expression === 'eyesClosed') {
    const eyeCh = EYES_CLOSED_MAP[r]?.[c];
    if (eyeCh !== undefined) ch = eyeCh;
  } else if (expression === 'smiling') {
    const eyeCh = EYES_SMILE_MAP[r]?.[c];
    if (eyeCh !== undefined) ch = eyeCh;
  } else if (expression === 'intense') {
    const eyeCh = EYES_INTENSE_MAP[r]?.[c];
    if (eyeCh !== undefined) ch = eyeCh;
  } else if (expression === 'tender') {
    const eyeCh = EYES_TENDER_MAP[r]?.[c];
    if (eyeCh !== undefined) ch = eyeCh;
  }

  // 2. High-contrast mouth viseme layer
  const mouthOverride = VISEME_MAP[viseme]?.[r]?.[c];
  if (mouthOverride) {
    if (mouthOverride.role === 'cavity') {
      return {
        char: mouthOverride.char === ' ' ? ' ' : mouthOverride.char,
        color: mouthOverride.char === ' ' ? 'rgb(0,0,0)' : 'rgb(42,14,22)',
      };
    }
    if (mouthOverride.role === 'teeth') {
      return {
        char: mouthOverride.char,
        color: 'rgb(255,252,253)',
      };
    }
    // Crisp luminous lip outline clearly distinct from surrounding skin
    return {
      char: mouthOverride.char,
      color: 'rgb(248,188,205)',
    };
  }

  if (ch === ' ') {
    return { char: ' ', color: 'rgb(0,0,0)' };
  }

  const [br, bg, bb] = BRIGHT_PALETTE[ch] ?? [220, 195, 205];

  if (isIntenseGlow > 0.05 && r >= 14 && r <= 30 && c >= 12 && c <= 46) {
    const intensity = Math.min(1, isIntenseGlow) * 0.48;
    const rr = Math.min(255, Math.round(br + (235 - br) * intensity));
    const rg = Math.round(bg * (1 - intensity * 0.34));
    const rb = Math.round(bb * (1 - intensity * 0.28));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  if (emotionWarmth > 0.05 && r >= 20 && r <= 29 && c >= 18 && c <= 43) {
    const warm = Math.min(1, emotionWarmth) * 0.45;
    const rr = Math.min(255, Math.round(br + (255 - br) * warm));
    const rg = Math.min(255, Math.round(bg * (1 - warm * 0.16)));
    const rb = Math.min(255, Math.round(bb * (1 - warm * 0.1)));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  return { char: ch, color: `rgb(${br},${bg},${bb})` };
}
