import React, { useEffect, useRef } from 'react';
import {
  evaluatePortraitCell,
  FacialExpression,
  MouthViseme,
  PORTRAIT_COLS,
  PORTRAIT_ROWS,
} from '../utils/portraitEngine';

interface AsciiPortraitStageProps {
  viseme?: MouthViseme;
  expression?: FacialExpression;
  emotionWarmth?: number;
  intenseGlow?: number;
  tiltDeg?: number;
  bobY?: number;
}

export const AsciiPortraitStage: React.FC<AsciiPortraitStageProps> = ({
  viseme = 'closed',
  expression = 'neutral',
  emotionWarmth = 0,
  intenseGlow = 0,
  tiltDeg = 0,
  bobY = 0,
}) => {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stateRef = useRef({ viseme, expression, emotionWarmth, intenseGlow });

  useEffect(() => {
    stateRef.current = { viseme, expression, emotionWarmth, intenseGlow };
  }, [viseme, expression, emotionWarmth, intenseGlow]);

  useEffect(() => {
    const total = PORTRAIT_ROWS * PORTRAIT_COLS;
    const prevChars = new Array<string>(total).fill('');
    const prevColors = new Array<string>(total).fill('');

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;

    const applyFrame = (elapsed: number) => {
      const {
        viseme: v,
        expression: expr,
        emotionWarmth: warm,
        intenseGlow: glow,
      } = stateRef.current;
      const cycle = elapsed % 4.4;
      const isBlinking = cycle > 4.24;

      for (let r = 0; r < PORTRAIT_ROWS; r++) {
        for (let c = 0; c < PORTRAIT_COLS; c++) {
          const idx = r * PORTRAIT_COLS + c;
          const el = spanRefs.current[idx];
          if (!el) continue;

          const { char, color } = evaluatePortraitCell(r, c, v, expr, isBlinking, warm, glow);
          if (prevChars[idx] !== char) {
            el.textContent = char;
            prevChars[idx] = char;
          }
          if (prevColors[idx] !== color) {
            el.style.color = color;
            prevColors[idx] = color;
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      if (now - lastDraw >= 32) {
        lastDraw = now;
        applyFrame((now - startTime) / 1000);
      }
      rafId = requestAnimationFrame(tick);
    };

    applyFrame(0);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="relative flex items-center justify-center select-none transition-transform duration-150 ease-out"
      style={{
        transform: `translateY(${bobY.toFixed(1)}px) rotate(${tiltDeg.toFixed(2)}deg)`,
      }}
    >
      <pre className="ascii-portrait-pre" role="img" aria-label="Retrato em arte ASCII">
        {Array.from({ length: PORTRAIT_ROWS }, (_, r) => (
          <React.Fragment key={r}>
            {Array.from({ length: PORTRAIT_COLS }, (__, c) => {
              const idx = r * PORTRAIT_COLS + c;
              return (
                <span
                  key={c}
                  ref={(el) => {
                    spanRefs.current[idx] = el;
                  }}
                >
                  {' '}
                </span>
              );
            })}
            {r < PORTRAIT_ROWS - 1 ? '\n' : null}
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
};
