import { ASCII_RAMP } from '../utils/heartPulseEngine';

/**
 * Generates a classic drawing-style heart using the exact same
 * shaded ASCII ramp (' .:-=+*#%@') as the anatomical heart.
 */
export function generateDrawingHeartLines(): string[] {
  const rows = 32;
  const cols = 58;
  const lines: string[] = [];

  for (let r = 0; r < rows; r++) {
    let rowStr = '';
    const y = 1.32 - (r / (rows - 1)) * 2.52;

    for (let c = 0; c < cols; c++) {
      const x = ((c / (cols - 1)) * 2 - 1) * 1.38;

      const x2 = x * x;
      const y2 = y * y;
      const a = x2 + y2 - 1;
      const f = a * a * a - x2 * (y2 * y);

      if (f <= 0) {
        const depth = Math.min(1, Math.pow(-f, 0.36) * 0.92);
        const lightDist = Math.hypot(x + 0.32, y - 0.34);
        const highlight = Math.max(0, 1 - lightDist * 0.85) * 0.38;
        const rim = depth < 0.2 ? 0.16 : 0;

        const intensity = Math.min(1, depth * 0.82 + highlight + rim);
        const idx = Math.max(
          1,
          Math.min(ASCII_RAMP.length - 1, Math.round(intensity * (ASCII_RAMP.length - 1)))
        );
        rowStr += ASCII_RAMP[idx];
      } else if (f < 0.045) {
        rowStr += '.';
      } else {
        rowStr += ' ';
      }
    }
    lines.push(rowStr);
  }

  return lines;
}

/**
 * Detailed Envelope ASCII art in the same shaded material (' .:-=+*#%@').
 * Width: 50 chars.
 */
export const ENVELOPE_BODY_LINES: readonly string[] = [
  '  .==============================================.',
  '  |::..                                      ..::|',
  '  |::::::..                              ..::::::|',
  '  |::  ::::::..                      ..::::::  ::|',
  '  |::      ::::::..              ..::::::      ::|',
  '  |::          ::::::..      ..::::::          ::|',
  '  |::              ::::*####*::::              ::|',
  '  |::            .:::*#%@@@@%#*:::.            ::|',
  '  |::            ::::*#%@@@@%#*::::            ::|',
  '  |::          ..:::: :*#@@#*: ::::..          ::|',
  '  |::      ..::::       :**        ::::..      ::|',
  '  |::  ..::::                            ::::..::|',
  '  |::::::..                                ..::::|',
  '  |::..                                      ..::|',
  '  |::..  Para: Anny              De: Mateus  ..::|',
  '  *==============================================*',
];

export const ENVELOPE_FLAP_LINES: readonly string[] = [
  '  .==============================================.',
  '  |::..                                      ..::|',
  '  |::::::..                              ..::::::|',
  '  |::  ::::::..                      ..::::::  ::|',
  '  |::      ::::::..              ..::::::      ::|',
  '  |::          ::::::..      ..::::::          ::|',
  '  |::              :::::*##*:::::              ::|',
  '  |::                 :*#@@#*:                 ::|',
  '  |::                   *@@*                   ::|',
];

export const ASCII_PAPER_LINES: readonly string[] = [
  '    .------------------------------------------.',
  '    |  ..::  PARA ANNY  ::..                   |',
  '    |                                          |',
  '    |  *==---..     ..---==*     ..---==*      |',
  '    |  :---==++**##%%@@@@%%##**++==---:        |',
  '    |  ..---===+++***####***+++===---..        |',
  '    |  :---==++**##%%@@@@%%##**++==---:        |',
  '    |  *==---..     ..---==*     ..---==*      |',
  '    |                                          |',
  '    |                   *@@*                   |',
  '    |              De: Mateus                  |',
  '    .------------------------------------------.',
];
