import React, { useEffect, useState } from 'react';

interface AsciiGuitarProps {
  active: boolean;
  energy: number;
}

const BRAILLE_GUITAR_LINES = [
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣤⢶⠲⠐',
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡤⠊⠊⢀⠐⠀',
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣶⣀⠄⠚⠀⠀⠀',
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣼⣿⠟⠁⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣶⢻⠟⠁⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣤⣀⠀⠀⠀⢀⣴⣿⡽⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠀⠀⠀⠀⢠⣼⣿⡟⠀⠀⣠⣼⣿⡾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠀⠀⠀⢀⣿⣿⣿⣷⣀⣾⣿⡿⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠀⢀⣤⣾⣿⡿⠃⣼⣿⡿⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⢀⣴⣾⣿⣿⠟⠋⠋⠀⠙⠝⠻⡂⠀⢀⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⢰⣿⣿⣿⣿⡇⠀⡀⠙⢆⡀⠀⠀⠉⠉⣡⠏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⢿⣿⣿⣿⣿⣿⣦⡀⢀⠀⠠⢀⡤⠚⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠘⢻⣿⣿⣿⣿⣿⣿⡌⠀⠀⡜⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠩⢿⣿⣿⣿⣻⣿⠀⣼⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  '⠀⠀⠀⠀⠙⠿⢿⣾⡿⠛⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
];

export const AsciiGuitar: React.FC<AsciiGuitarProps> = ({ active, energy }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 12);
    }, 90);
    return () => window.clearInterval(id);
  }, [active]);

  if (!active) return null;

  const amp = Math.max(0.25, Math.min(1, energy));
  const strumY = Math.sin(tick * 0.9) * (2.2 * amp);
  const strumTilt = Math.cos(tick * 0.65) * (1.8 * amp);

  return (
    <div
      className="flex flex-col items-center justify-center select-none overflow-visible"
      style={{
        transform: `translateY(${strumY.toFixed(1)}px) rotate(${strumTilt.toFixed(2)}deg)`,
        transition: 'transform 90ms linear',
      }}
      aria-label="Guitarra elétrica completa tocando"
    >
      <pre
        className="whitespace-pre text-[#f4d8df] leading-[1.06] tracking-normal"
        style={{
          fontFamily:
            '"Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols 2", ui-monospace, monospace',
          fontSize: 'clamp(7.5px, min(2.4vw, 1.55dvh), 14px)',
          fontVariantLigatures: 'none',
          textShadow: `0 0 ${Math.round(8 + amp * 16)}px rgba(232, 120, 148, ${(
            0.35 +
            amp * 0.5
          ).toFixed(2)})`,
        }}
      >
        {BRAILLE_GUITAR_LINES.join('\n')}
      </pre>
    </div>
  );
};
