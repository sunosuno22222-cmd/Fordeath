import { PORTRAIT_ART_LINES } from '../data/portraitArt';

export const PORTRAIT_ROWS = PORTRAIT_ART_LINES.length;
export const PORTRAIT_COLS = 58;

export interface PortraitCell {
  char: string;
  color: string;
}

function setSlice(
  map: Record<number, Record<number, string>>,
  row: number,
  colStart: number,
  text: string
): void {
  if (!map[row]) map[row] = {};
  for (let i = 0; i < text.length; i++) {
    map[row][colStart + i] = text[i];
  }
}

// Stage 1: Subtle start of a smile (mouth corners begin to lift)
const SMILE_STAGE_1: Record<number, Record<number, string>> = {};
setSlice(SMILE_STAGE_1, 24, 22, '+*:-===++++===-:*+');
setSlice(SMILE_STAGE_1, 25, 22, ':=-*#%%@@@@%%#*=-:');
setSlice(SMILE_STAGE_1, 26, 24, '.--========--.');

// Stage 2: Clear warm smile widening across the face
const SMILE_STAGE_2: Record<number, Record<number, string>> = {};
setSlice(SMILE_STAGE_2, 24, 20, '*+:-.         .-:+*');
setSlice(SMILE_STAGE_2, 25, 21, ':-*#%%@@@@@@%%#*:-');
setSlice(SMILE_STAGE_2, 26, 22, '.:--==========--:.');

// Stage 3: Big, wide, radiant smile + warm crinkled eyes
const SMILE_STAGE_3: Record<number, Record<number, string>> = {};
// Happy Duchenne eye squint + lifted lower eyelids
setSlice(SMILE_STAGE_3, 16, 15, ':#%*:--.:@#:');
setSlice(SMILE_STAGE_3, 16, 31, ':%#..--:*=:');
setSlice(SMILE_STAGE_3, 17, 15, '=##*+===+*+=#');
setSlice(SMILE_STAGE_3, 17, 32, '*##===++*-');
// Lifted cheekbones beside the nose
setSlice(SMILE_STAGE_3, 21, 18, '*#%%');
setSlice(SMILE_STAGE_3, 21, 38, '%%#*');
setSlice(SMILE_STAGE_3, 23, 20, ':-.');
setSlice(SMILE_STAGE_3, 23, 37, '.-:');
// Big radiant open smile with upturned corners
setSlice(SMILE_STAGE_3, 24, 19, '+*:-.         .-:*+');
setSlice(SMILE_STAGE_3, 25, 20, ':-*#%%@@@@@@@%%#*:-');
setSlice(SMILE_STAGE_3, 26, 21, '.:-*#%%@@@@@%%#*:-.');
setSlice(SMILE_STAGE_3, 27, 23, '..:--=======--:..');

// High-visibility luminous palette on pure black screen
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
  smileProgress: number,
  isBlinking: boolean
): PortraitCell {
  const line = PORTRAIT_ART_LINES[r] ?? '';
  let ch = line[c] ?? ' ';

  if (isBlinking && r === 16 && ((c >= 15 && c <= 26) || (c >= 31 && c <= 41))) {
    ch = '-';
  } else if (smileProgress > 0.08) {
    const map =
      smileProgress > 0.72
        ? SMILE_STAGE_3
        : smileProgress > 0.38
          ? SMILE_STAGE_2
          : SMILE_STAGE_1;
    const override = map[r]?.[c];
    if (override !== undefined) {
      ch = override;
    }
  }

  if (ch === ' ') {
    return { char: ' ', color: 'rgb(0,0,0)' };
  }

  const [br, bg, bb] = BRIGHT_PALETTE[ch] ?? [220, 195, 205];

  // Warm rosy highlight on cheeks & big smile when smiling
  if (smileProgress > 0.1 && r >= 21 && r <= 27 && c >= 17 && c <= 42) {
    const warm = smileProgress * 0.45;
    const rr = Math.min(255, Math.round(br + (255 - br) * warm));
    const rg = Math.min(255, Math.round(bg * (1 - warm * 0.16)));
    const rb = Math.min(255, Math.round(bb * (1 - warm * 0.1)));
    return { char: ch, color: `rgb(${rr},${rg},${rb})` };
  }

  return { char: ch, color: `rgb(${br},${bg},${bb})` };
}
