import React, { useEffect, useRef } from 'react';
import { AsciiCell } from '../utils/romanticAsciiEngines';

interface AsciiDynamicSceneProps {
  rows: number;
  cols: number;
  evaluateCell: (r: number, c: number, rows: number, cols: number, t: number) => AsciiCell;
  ariaLabel: string;
  preClassName?: string;
}

export const AsciiDynamicScene: React.FC<AsciiDynamicSceneProps> = ({
  rows,
  cols,
  evaluateCell,
  ariaLabel,
  preClassName = 'ascii-soul-pre',
}) => {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const total = rows * cols;
    const prevChars = new Array<string>(total).fill('');
    const prevColors = new Array<string>(total).fill('');

    const applyFrame = (t: number) => {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const el = spanRefs.current[idx];
          if (!el) continue;

          const { char, color } = evaluateCell(r, c, rows, cols, t);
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

    applyFrame(0.6);

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;
    const minFrameMs = 1000 / 30;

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
  }, [rows, cols, evaluateCell]);

  return (
    <div
      className="ascii-soul-wrapper select-none"
      role="img"
      aria-label={ariaLabel}
    >
      <pre className={preClassName}>
        {Array.from({ length: rows }, (_, r) => (
          <React.Fragment key={r}>
            {Array.from({ length: cols }, (__, c) => {
              const idx = r * cols + c;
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
            {r < rows - 1 ? '\n' : null}
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
};
