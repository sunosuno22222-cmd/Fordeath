import React, { useEffect, useRef, useState } from 'react';
import { ComputedFrameChoreography, evaluateSongChoreography } from '../data/aishiteLyrics';
import { AudioSyncEngine } from '../utils/audioSyncEngine';
import {
  evaluatePortraitCell,
  PORTRAIT_COLS,
  PORTRAIT_ROWS,
} from '../utils/portraitEngine';

interface AsciiPortraitStageProps {
  audioElRef: React.RefObject<HTMLAudioElement | null>;
  syncEngineRef: React.RefObject<AudioSyncEngine | null>;
  duration: number;
  isPlaying: boolean;
  fallbackChoreography: ComputedFrameChoreography;
}

export const AsciiPortraitStage: React.FC<AsciiPortraitStageProps> = ({
  audioElRef,
  syncEngineRef,
  duration,
  isPlaying,
  fallbackChoreography,
}) => {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const echoSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stageTransformRef = useRef<HTMLDivElement | null>(null);
  const echoTransformRef = useRef<HTMLDivElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const propsRef = useRef({ duration, isPlaying, fallbackChoreography });
  const [showEchoPortrait, setShowEchoPortrait] = useState(false);
  const echoVisibleRef = useRef(false);

  useEffect(() => {
    propsRef.current = { duration, isPlaying, fallbackChoreography };
  }, [duration, isPlaying, fallbackChoreography]);

  useEffect(() => {
    const total = PORTRAIT_ROWS * PORTRAIT_COLS;
    const prevChars = new Array<string>(total).fill('');
    const prevColors = new Array<string>(total).fill('');
    const prevEchoChars = new Array<string>(total).fill('');
    const prevEchoColors = new Array<string>(total).fill('');

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;

    const applyFrame = (elapsed: number) => {
      const { duration: dur, isPlaying: playing, fallbackChoreography: fallback } =
        propsRef.current;
      const el = audioElRef.current;
      const engine = syncEngineRef.current;

      let frame: ComputedFrameChoreography;
      if (el && playing && !el.paused) {
        const telemetry = engine?.sample();
        const latencyLookahead = telemetry?.hasLiveAudioAnalysis
          ? telemetry.outputLatencySec
          : 0.045;
        const liveTime = el.currentTime + latencyLookahead;
        frame = evaluateSongChoreography(liveTime, dur, true, telemetry);
      } else {
        frame = fallback;
      }

      if (echoVisibleRef.current !== frame.showEchoPortrait) {
        echoVisibleRef.current = frame.showEchoPortrait;
        setShowEchoPortrait(frame.showEchoPortrait);
      }

      if (stageTransformRef.current) {
        stageTransformRef.current.style.transform = `translateY(${frame.bobY.toFixed(1)}px) rotate(${frame.tiltDeg.toFixed(2)}deg)`;
      }

      if (echoTransformRef.current) {
        echoTransformRef.current.style.transform = `translateY(${(-frame.bobY * 0.8).toFixed(1)}px) rotate(${(-frame.tiltDeg * 0.7).toFixed(2)}deg)`;
      }

      if (preRef.current) {
        preRef.current.style.textShadow =
          frame.voiceRegister === 'high'
            ? '0 0 12px rgba(210, 200, 255, 0.32)'
            : '0 0 10px rgba(255, 232, 238, 0.22)';
      }

      const tearTick = Math.floor(elapsed * 4.5);

      for (let r = 0; r < PORTRAIT_ROWS; r++) {
        for (let c = 0; c < PORTRAIT_COLS; c++) {
          const idx = r * PORTRAIT_COLS + c;
          const span = spanRefs.current[idx];
          if (span) {
            const { char, color } = evaluatePortraitCell(
              r,
              c,
              frame.viseme,
              frame.expression,
              false,
              frame.warmth,
              frame.intensity,
              tearTick,
              frame.voiceRegister
            );
            if (prevChars[idx] !== char) {
              span.textContent = char;
              prevChars[idx] = char;
            }
            if (prevColors[idx] !== color) {
              span.style.color = color;
              prevColors[idx] = color;
            }
          }

          if (frame.showEchoPortrait) {
            const echoSpan = echoSpanRefs.current[idx];
            if (echoSpan) {
              const { char, color } = evaluatePortraitCell(
                r,
                c,
                frame.echoViseme,
                frame.echoExpression,
                false,
                frame.warmth,
                frame.intensity,
                tearTick,
                frame.voiceRegister
              );
              if (prevEchoChars[idx] !== char) {
                echoSpan.textContent = char;
                prevEchoChars[idx] = char;
              }
              if (prevEchoColors[idx] !== color) {
                echoSpan.style.color = color;
                prevEchoColors[idx] = color;
              }
            }
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      if (now - lastDraw >= 30) {
        lastDraw = now;
        applyFrame((now - startTime) / 1000);
      }
      rafId = requestAnimationFrame(tick);
    };

    applyFrame(0);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [audioElRef, syncEngineRef]);

  return (
    <div className="relative flex items-center justify-center select-none pt-3 sm:pt-4">
      {/* Identical upper blurred echo portrait in the exact same color */}
      <div
        ref={echoTransformRef}
        className="pointer-events-none absolute -top-5 sm:-top-8 left-1/2 -translate-x-[26%] z-0 origin-top scale-[0.58] sm:scale-[0.64] transition-opacity duration-300"
        style={{
          opacity: showEchoPortrait ? 0.46 : 0,
          filter: 'blur(1.4px)',
        }}
        aria-hidden={!showEchoPortrait}
      >
        <pre
          className="ascii-portrait-pre"
          role="img"
          aria-label="Segunda voz cantando em eco"
        >
          {Array.from({ length: PORTRAIT_ROWS }, (_, r) => (
            <React.Fragment key={r}>
              {Array.from({ length: PORTRAIT_COLS }, (__, c) => {
                const idx = r * PORTRAIT_COLS + c;
                return (
                  <span
                    key={c}
                    ref={(el) => {
                      echoSpanRefs.current[idx] = el;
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

      {/* Main crisp ASCII portrait */}
      <div ref={stageTransformRef} className="relative z-10 flex items-center justify-center">
        <pre
          ref={preRef}
          className="ascii-portrait-pre"
          role="img"
          aria-label="Retrato em arte ASCII"
        >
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
    </div>
  );
};
