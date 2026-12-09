import React, { useEffect, useState } from 'react';
import { SongSymbolKind } from '../data/songLyrics';

interface AsciiSongSymbolProps {
  symbol: SongSymbolKind;
}

const SYMBOL_FRAMES: Record<
  Exclude<SongSymbolKind, 'none' | 'guitar'>,
  { frames: string[][]; color: string }
> = {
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
  spiral: {
    color: '#d482a8',
    frames: [
      [
        '          .-====-.             ',
        '        ./  .--.  \\.           ',
        '       /  ./ ** \\.  \\          ',
        '       \\  *\\ __ /   /          ',
        '        \\___.___.__/           ',
      ],
      [
        '          .-++++-.             ',
        '        ./  .==.  \\.           ',
        '       /  ./ @@ \\.  \\          ',
        '       \\  *\\ -- /   /          ',
        '        \\___.___.__/           ',
      ],
    ],
  },
  question: {
    color: '#d9b4be',
    frames: [
      [
        '            .-===-.            ',
        '           /      \\            ',
        '                .-/            ',
        '               :               ',
        '               *               ',
      ],
      [
        '            .-+++-.            ',
        '           /      \\            ',
        '                .-/            ',
        '               :               ',
        '               #               ',
      ],
    ],
  },
  dog: {
    color: '#f2cad7',
    frames: [
      [
        '         /\\_______/\\           ',
        '        /  o     o  \\          ',
        '       ( ==   ^   == )         ',
        '        )   \\___/   (          ',
        '       /    Dog      \\         ',
      ],
      [
        '         /\\_______/\\           ',
        '        /  *     *  \\          ',
        '       ( ==   v   == )         ',
        '        )   \\___/   (          ',
        '       /    Dog      \\         ',
      ],
    ],
  },
  church: {
    color: '#cbbdc2',
    frames: [
      [
        '              +                ',
        '             /|\\               ',
        '            /:+:\\              ',
        '           |::|::|             ',
        '          [===|===]            ',
      ],
      [
        '             *+*               ',
        '             /|\\               ',
        '            /:+:\\              ',
        '           |::|::|             ',
        '          [===|===]            ',
      ],
    ],
  },
  blood: {
    color: '#cf3e5f',
    frames: [
      [
        '              .:.              ',
        '             .:::.             ',
        '            .:*@*=.            ',
        '            :%@@@%:            ',
        '             :*@*:             ',
      ],
      [
        '               .               ',
        '              .:.              ',
        '             .:#*:.            ',
        '            .:%@%:.            ',
        '              :*:              ',
      ],
    ],
  },
  sun: {
    color: '#f4c794',
    frames: [
      [
        '          \\   |   /            ',
        '        --  .===.  --          ',
        '           /#####\\             ',
        '       ====*#####*====         ',
      ],
      [
        '          *   |   *            ',
        '        --  .+++.  --          ',
        '           /@@@@@\\             ',
        '       ====*@@@@@*====         ',
      ],
    ],
  },
  warning: {
    color: '#e05675',
    frames: [
      [
        '             /\\                ',
        '            /!!\\               ',
        '           / !! \\              ',
        '          /__**__\\             ',
      ],
      [
        '             /\\                ',
        '            /##\\               ',
        '           / ## \\              ',
        '          /__!!__\\             ',
      ],
    ],
  },
  molecules: {
    color: '#e5bcc7',
    frames: [
      [
        '       (*)---(*)               ',
        '         \\   / \\               ',
        '          (*)---(*)            ',
      ],
      [
        '       (#)---(*)               ',
        '         \\   / \\               ',
        '          (*)---(#)            ',
      ],
    ],
  },
};

export const AsciiSongSymbol: React.FC<AsciiSongSymbolProps> = ({ symbol }) => {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (symbol === 'none' || symbol === 'guitar') return;
    const id = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % 2);
    }, 320);
    return () => window.clearInterval(id);
  }, [symbol]);

  if (symbol === 'none' || symbol === 'guitar') {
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
