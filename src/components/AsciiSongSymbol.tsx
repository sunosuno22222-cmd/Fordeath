import React, { useEffect, useState } from 'react';
import { SongSymbolKind } from '../data/loveYouToDeathLyrics';

interface AsciiSongSymbolProps {
  symbol: SongSymbolKind;
}

const SYMBOL_FRAMES: Record<Exclude<SongSymbolKind, 'none' | 'guitar'>, { frames: string[][]; color: string }> = {
  candles: {
    color: '#f4c794',
    frames: [
      [
        '      )        (        )      ',
        '     ( )      ( )      ( )     ',
        '     |||      |||      |||     ',
        '    .---.    .---.    .---.    ',
        '    |:::|    |:::|    |:::|    ',
      ],
      [
        '     (        )        (       ',
        '     ( )      ( )      ( )     ',
        '     |||      |||      |||     ',
        '    .---.    .---.    .---.    ',
        '    |:::|    |:::|    |:::|    ',
      ],
    ],
  },
  droplet: {
    color: '#d8e3ec',
    frames: [
      [
        '              .:.              ',
        '             .:::.             ',
        '            .:=*+=.            ',
        '             :===:             ',
      ],
      [
        '               .               ',
        '              .:.              ',
        '             .:=*=.            ',
        '              :*:              ',
      ],
    ],
  },
  sway: {
    color: '#e5bcc7',
    frames: [
      [
        '      ~   .   ~   .   ~        ',
        '    ~   .   ~   .   ~   .      ',
      ],
      [
        '        ~   .   ~   .   ~      ',
        '      ~   .   ~   .   ~   .    ',
      ],
    ],
  },
  beast: {
    color: '#d44c6a',
    frames: [
      [
        '    /\\   *###*   /\\    ',
        '   // \\ #@@@@@# / \\\\   ',
        '  //   *@@@@@@@*   \\\\  ',
      ],
      [
        '    /\\   *@@@*   /\\    ',
        '   // \\ #@%%%@# / \\\\   ',
        '  //   *%%@@@%%*   \\\\  ',
      ],
    ],
  },
  wine: {
    color: '#cf3e5f',
    frames: [
      [
        '          .-------.            ',
        '          \\*%@@@%*/            ',
        '           \\*%%#*/             ',
        '             | |               ',
        '            .===.              ',
      ],
      [
        '          .-------.            ',
        '          \\#@%%%@#/            ',
        '           \\*#%%*/             ',
        '             | |               ',
        '            .===.              ',
      ],
    ],
  },
  cigarette: {
    color: '#cbbdc2',
    frames: [
      [
        '        )    (                 ',
        '       (   )                   ',
        '   [====|==============*       ',
      ],
      [
        '         (    )                ',
        '        )   (                  ',
        '   [====|==============#       ',
      ],
    ],
  },
  praying: {
    color: '#e6cad2',
    frames: [
      [
        '             /\\                ',
        '            /::\\               ',
        '           /:==:\\              ',
        '           \\::::/              ',
      ],
      [
        '            * /\\ *             ',
        '            /::\\               ',
        '           /:++:\\              ',
        '           \\::::/              ',
      ],
    ],
  },
  crown: {
    color: '#e6c387',
    frames: [
      [
        '        *   *   *              ',
        '       /|\\ /|\\ /|\\             ',
        '       [=========]             ',
      ],
      [
        '        #   *   #              ',
        '       /|\\ /|\\ /|\\             ',
        '       [=========]             ',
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
};

export const AsciiSongSymbol: React.FC<AsciiSongSymbolProps> = ({ symbol }) => {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (symbol === 'none' || symbol === 'guitar') return;
    const id = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % 2);
    }, 360);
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
