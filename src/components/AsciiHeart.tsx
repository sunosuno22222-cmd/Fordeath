import React, { useEffect, useMemo, useRef } from 'react';
import {
  buildHeartGrid,
  computeCellAppearance,
  evaluateCardiacCycle,
} from '../utils/heartPulseEngine';
import { HEART_ART_LINES } from '../data/heartArt';

interface AsciiHeartProps {
  lines?: readonly string[];
  className?: string;
  preClassName?: string;
  ariaLabel?: string;
}

export const AsciiHeart: React.FC<AsciiHeartProps> = ({
  lines = HEART_ART_LINES,
  className = '',
  preClassName = 'ascii-heart-pre',
  ariaLabel = 'Coração em arte ASCII pulsando',
}) => {
  const grid = useMemo(() => buildHeartGrid(lines), [lines]);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const activeSlotMap = useMemo(() => {
    const map = new Map<number, number>();
    grid.activeIndices.forEach((cellIdx, slot) => {
      map.set(cellIdx, slot);
    });
    return map;
  }, [grid]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const prevChars = new Array<string>(grid.activeIndices.length).fill('');
    const prevColors = new Array<string>(grid.activeIndices.length).fill('');

    const applyFrame = (elapsedSec: number) => {
      const frame = evaluateCardiacCycle(elapsedSec);

      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `scale(${frame.globalScale.toFixed(4)})`;
      }

      for (let slot = 0; slot < grid.activeIndices.length; slot++) {
        const el = spanRefs.current[slot];
        if (!el) continue;

        const cellIdx = grid.activeIndices[slot];
        const { char, color } = computeCellAppearance(grid, cellIdx, frame);

        if (prevChars[slot] !== char) {
          el.textContent = char;
          prevChars[slot] = char;
        }
        if (prevColors[slot] !== color) {
          el.style.color = color;
          prevColors[slot] = color;
        }
      }
    };

    applyFrame(0.8);

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;
    const minFrameMs = 1000 / 36;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      if (now - lastDraw >= minFrameMs) {
        lastDraw = now;
        const elapsed = (now - startTime) / 1000;
        applyFrame(elapsed);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [grid]);

  return (
    <div
      ref={wrapperRef}
      className={`ascii-heart-wrapper select-none ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <pre className={preClassName}>
        {Array.from({ length: grid.rows }, (_, r) => (
          <React.Fragment key={r}>
            {Array.from({ length: grid.cols }, (__, c) => {
              const cellIdx = r * grid.cols + c;
              const slot = activeSlotMap.get(cellIdx);
              if (slot === undefined) {
                return ' ';
              }
              return (
                <span
                  key={c}
                  ref={(el) => {
                    spanRefs.current[slot] = el;
                  }}
                >
                  {grid.baseChars[r][c]}
                </span>
              );
            })}
            {r < grid.rows - 1 ? '\n' : null}
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
};
