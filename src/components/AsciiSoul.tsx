import React, { useEffect, useRef } from 'react';
import { evaluateSoulCell } from '../utils/heartPulseEngine';

const SOUL_ROWS = 30;
const SOUL_COLS = 48;

export const AsciiSoul: React.FC = () => {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const total = SOUL_ROWS * SOUL_COLS;
    const prevChars = new Array<string>(total).fill('');
    const prevColors = new Array<string>(total).fill('');

    const applyFrame = (t: number) => {
      for (let r = 0; r < SOUL_ROWS; r++) {
        for (let c = 0; c < SOUL_COLS; c++) {
          const idx = r * SOUL_COLS + c;
          const el = spanRefs.current[idx];
          if (!el) continue;

          const { char, color } = evaluateSoulCell(r, c, SOUL_ROWS, SOUL_COLS, t);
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

    applyFrame(0);

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;
    const minFrameMs = 1000 / 32;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      if (now - lastDraw >= minFrameMs) {
        lastDraw = now;
        applyFrame((now - startTime) / 1000);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="ascii-soul-wrapper select-none"
      role="img"
      aria-label="Alma animada em arte ASCII"
    >
      <pre className="ascii-soul-pre">
        {Array.from({ length: SOUL_ROWS }, (_, r) => (
          <React.Fragment key={r}>
            {Array.from({ length: SOUL_COLS }, (__, c) => {
              const idx = r * SOUL_COLS + c;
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
            {r < SOUL_ROWS - 1 ? '\n' : null}
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
};
