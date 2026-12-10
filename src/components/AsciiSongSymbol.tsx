import React, { useEffect, useState } from 'react';
import { SongSymbolKind } from '../data/aishiteLyrics';

interface AsciiSongSymbolProps {
  symbol: SongSymbolKind;
}

const SYMBOL_FRAMES: Record<
  Exclude<SongSymbolKind, 'none'>,
  { frames: string[][]; color: string }
> = {
  collar: {
    color: '#d97a96',
    frames: [
      [
        '        .---.---.---.---.      ',
        '       (===[ o ]===[ o ]===)   ',
        '              |   |            ',
        '             ( *#* )           ',
      ],
      [
        '        .---.---.---.---.      ',
        '       (===[ * ]===[ * ]===)   ',
        '              |   |            ',
        '             ( #@# )           ',
      ],
    ],
  },
  heart: {
    color: '#df5c7a',
    frames: [
      [
        '       .:::.   .:::.           ',
        '      :*#%@#*=*#@%#*:          ',
        '       :*%@@@@@@@%*:           ',
        '         :*%@@@%*:             ',
        '           :*@*:               ',
      ],
      [
        '       .:*:.   .:*:.           ',
        '      *#%%@@%*%@@%%#*          ',
        '       *#%@@@@@@@%#*           ',
        '        :*%@@@@@%*:            ',
        '           :*#*:               ',
      ],
    ],
  },
  brokenHeart: {
    color: '#d95778',
    frames: [
      [
        '      .:::.     .:::.          ',
        '     :*#%@#\\   /#@%#*:         ',
        '      :*%@@/   \\@@%*:          ',
        '        :*%\\   /%*:            ',
        '          :*\\ /#:              ',
      ],
      [
        '     .:::.       .:::.         ',
        '    :*#%@#\\     /#@%#*:        ',
        '     :*%@@/     \\@@%*:         ',
        '       :*%\\     /%*:           ',
        '         :*\\   /#:             ',
      ],
    ],
  },
  tears: {
    color: '#9ecdf0',
    frames: [
      [
        '        .:.         .:.        ',
        '       .:*:.       .:*:.       ',
        '        :*:         :*:        ',
        '         :           :         ',
      ],
      [
        '         .           .         ',
        '        .:.         .:.        ',
        '       .:*:.       .:*:.       ',
        '        :*:         :*:        ',
      ],
    ],
  },
  screamBurst: {
    color: '#f27294',
    frames: [
      [
        '      \\  |  /       \\  |  /    ',
        '    -- (( !! ))   (( !! )) --  ',
        '      /  |  \\       /  |  \\    ',
      ],
      [
        '      *  |  *       *  |  *    ',
        '   === (( ## ))   (( ## )) === ',
        '      *  |  *       *  |  *    ',
      ],
    ],
  },
  eye: {
    color: '#e8c4cf',
    frames: [
      [
        '         .---=====---.         ',
        '       ./   .*@@@*.   \\.       ',
        '       `\\   `*@@@*`   /`       ',
        '         `---=====---`         ',
      ],
      [
        '         .---=====---.         ',
        '       ./   .*#%#*.   \\.       ',
        '       `\\   `*#%#*`   /`       ',
        '         `---=====---`         ',
      ],
    ],
  },
  music: {
    color: '#ccb9c1',
    frames: [
      [
        '           |\\        |\\        ',
        '           | \\       | \\       ',
        '          (*)       (*)        ',
      ],
      [
        '             |\\        |\\      ',
        '             | \\       | \\     ',
        '            (*)       (*)      ',
      ],
    ],
  },
};

export const AsciiSongSymbol: React.FC<AsciiSongSymbolProps> = ({ symbol }) => {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (symbol === 'none') return;
    const id = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % 2);
    }, 310);
    return () => window.clearInterval(id);
  }, [symbol]);

  if (symbol === 'none') {
    return null;
  }

  const def = SYMBOL_FRAMES[symbol];
  const lines = def.frames[frameIdx % def.frames.length];

  return (
    <div className="flex items-center justify-center select-none transition-opacity duration-300">
      <pre
        className="font-mono text-[10px] sm:text-[11px] leading-[1.15] whitespace-pre"
        style={{
          color: def.color,
          fontVariantLigatures: 'none',
          fontFeatureSettings: '"liga" 0, "calt" 0',
          textShadow: `0 0 10px ${def.color}44`,
        }}
      >
        {lines.join('\n')}
      </pre>
    </div>
  );
};
