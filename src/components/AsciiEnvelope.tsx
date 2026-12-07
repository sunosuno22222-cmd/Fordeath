import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ASCII_PAPER_LINES,
  ENVELOPE_BODY_LINES,
  ENVELOPE_FLAP_LINES,
} from '../data/asciiAssets';

interface AsciiEnvelopeProps {
  mode: 'opening' | 'returning';
  isOpened?: boolean;
  onPaperApproached?: () => void;
}

function getEnvelopeCharColor(ch: string): string {
  switch (ch) {
    case '@':
      return '#ffe4e6';
    case '%':
    case '#':
      return '#fb7185';
    case '*':
    case '+':
      return '#f43f5e';
    case '=':
      return '#e4e4e7';
    case '|':
    case '-':
    case '.':
      return '#a1a1aa';
    case ':':
      return '#e11d48';
    default:
      return '#d4d4d8';
  }
}

function renderColoredAscii(lines: readonly string[]) {
  return lines.map((line, r) => (
    <React.Fragment key={r}>
      {Array.from(line).map((ch, c) =>
        ch === ' ' ? (
          ' '
        ) : (
          <span key={c} style={{ color: getEnvelopeCharColor(ch) }}>
            {ch}
          </span>
        )
      )}
      {r < lines.length - 1 ? '\n' : null}
    </React.Fragment>
  ));
}

export const AsciiEnvelope: React.FC<AsciiEnvelopeProps> = ({
  mode,
  isOpened = false,
  onPaperApproached,
}) => {
  const [paperPhase, setPaperPhase] = useState<'emerging' | 'approaching'>('emerging');
  const onPaperApproachedRef = React.useRef(onPaperApproached);

  useEffect(() => {
    onPaperApproachedRef.current = onPaperApproached;
  }, [onPaperApproached]);

  useEffect(() => {
    if (mode !== 'returning') return;

    const t1 = window.setTimeout(() => {
      setPaperPhase('approaching');
    }, 1100);

    const t2 = window.setTimeout(() => {
      onPaperApproachedRef.current?.();
    }, 2650);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [mode]);

  const flapIsOpen = mode === 'returning' || isOpened;

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none"
      style={{ perspective: '1000px' }}
    >
      {/* Ambient crimson glow behind envelope */}
      <motion.div
        animate={{
          opacity: flapIsOpen ? 0.6 : 0.28,
          scale: flapIsOpen ? 1.15 : 1,
        }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0 rounded-full bg-rose-500/15 blur-2xl pointer-events-none"
      />

      <div className="relative">
        {/* Subtle inner paper peek when opening the initial letter */}
        {mode === 'opening' && (
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={flapIsOpen ? { y: -22, opacity: 0.95 } : { y: 12, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="absolute inset-x-0 top-0 z-10 flex justify-center pointer-events-none"
          >
            <div className="bg-zinc-950/95 border border-rose-500/25 rounded-sm px-2 py-1 shadow-[0_0_24px_rgba(244,63,94,0.18)]">
              <pre className="ascii-envelope-pre">
                {renderColoredAscii(ASCII_PAPER_LINES.slice(0, 5))}
              </pre>
            </div>
          </motion.div>
        )}

        {/* Emerging Paper Sheet for the final returning envelope */}
        {mode === 'returning' && (
          <motion.div
            initial={{ y: 24, scale: 0.7, opacity: 0 }}
            animate={
              paperPhase === 'emerging'
                ? { y: -88, scale: 0.96, opacity: 1 }
                : { y: -14, scale: 2.45, opacity: 0 }
            }
            transition={{
              duration: paperPhase === 'emerging' ? 1.0 : 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-x-0 top-0 z-20 flex justify-center pointer-events-none"
          >
            <div className="bg-zinc-950/95 border border-rose-500/35 rounded-sm px-2.5 py-2 shadow-[0_0_40px_rgba(244,63,94,0.28)]">
              <pre className="ascii-envelope-pre">
                {renderColoredAscii(ASCII_PAPER_LINES)}
              </pre>
            </div>
          </motion.div>
        )}

        {/* Open Top Flap (flips upward in 3D when opened) */}
        <motion.div
          initial={false}
          animate={{
            rotateX: flapIsOpen ? 174 : 0,
            y: flapIsOpen ? -8 : 0,
            opacity: flapIsOpen ? 0.38 : 1,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
          }}
          className="absolute left-0 top-0 z-10 pointer-events-none"
        >
          <pre className="ascii-envelope-pre">
            {renderColoredAscii(ENVELOPE_FLAP_LINES)}
          </pre>
        </motion.div>

        {/* Main Envelope Body */}
        <motion.div
          animate={{
            scale: mode === 'returning' && paperPhase === 'approaching' ? 0.9 : 1,
            opacity: mode === 'returning' && paperPhase === 'approaching' ? 0.2 : 1,
          }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-0"
        >
          <pre className="ascii-envelope-pre">
            {renderColoredAscii(ENVELOPE_BODY_LINES)}
          </pre>
        </motion.div>
      </div>
    </div>
  );
};
