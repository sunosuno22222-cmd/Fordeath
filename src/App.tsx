/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AsciiPortraitStage } from './components/AsciiPortraitStage';
import { AsciiSongSymbol } from './components/AsciiSongSymbol';
import { formatClock, LyricsTranslationPanel } from './components/LyricsTranslationPanel';
import {
  ComputedFrameChoreography,
  evaluateSongChoreography,
  selectTimelineForDuration,
} from './data/aishiteLyrics';
import { AudioSpectralTelemetry, AudioSyncEngine } from './utils/audioSyncEngine';
import { FacialExpression } from './utils/portraitEngine';

const AUDIO_LOCAL_SRC = '/audio/aishite.mp3';
const AUDIO_GITHUB_FALLBACK_SRC =
  'https://raw.githubusercontent.com/sunosuno22222-cmd/prompt-craft-studio-464/main/aishite-aishite-aishite-kikuo-ai-siteai-siteai-site-male-cover-128-ytshorts.savetube.me.mp3';
const DEFAULT_DURATION_SEC = 255.24;

function getExpressionLabel(expression: FacialExpression, isPlaying: boolean): string {
  if (!isPlaying) return 'Pronto';
  switch (expression) {
    case 'scream':
      return 'Grito';
    case 'crying':
      return 'Choro';
    case 'sentimental':
      return 'Sentimental';
    case 'desperate':
      return 'Desespero';
    case 'smiling':
      return 'Sorriso';
    case 'eyesClosed':
      return 'Fechado';
    default:
      return 'Voz';
  }
}

function getStageStatusText(
  choreography: ComputedFrameChoreography,
  isPlaying: boolean
): string {
  if (!isPlaying) return 'Pronto';
  if (choreography.cue.mode === 'instrumental') return 'Instrumental';
  if (choreography.showEchoPortrait) return 'Valsa · Eco';
  if (choreography.voiceRegister === 'high') return 'Outra Voz · Aguda';
  if (choreography.voiceRegister === 'deep') return 'Outra Voz · Grave';
  if (choreography.isSingingNow) {
    return getExpressionLabel(choreography.expression, true);
  }
  return 'Pausa';
}

export default function App() {
  const [audioSrc, setAudioSrc] = useState(AUDIO_LOCAL_SRC);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEFAULT_DURATION_SEC);
  const [statusError, setStatusError] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const syncEngineRef = useRef<AudioSyncEngine | null>(null);

  const [telemetry, setTelemetry] = useState<AudioSpectralTelemetry>({
    hasLiveAudioAnalysis: false,
    bassEnergy: 0,
    vocalEnergy: 0,
    instantVocalEnergy: 0,
    guitarEnergy: 0,
    isGuitarDominant: false,
    overallLevel: 0,
    screamStrain: 0,
    liveAltVoice: 'normal',
    liveDualScream: false,
    outputLatencySec: 0.045,
  });

  // 20fps React UI loop for lyrics/clock/status while AsciiPortraitStage renders directly off audioEl.currentTime
  useEffect(() => {
    let rafId = 0;
    let lastUiSync = 0;

    const tick = (now: number) => {
      if (now - lastUiSync >= 48) {
        lastUiSync = now;
        const el = audioElRef.current;
        if (el) {
          const playing = !el.paused && !el.ended;
          setIsPlaying(playing);
          if (Number.isFinite(el.duration) && el.duration > 10) {
            setDuration(el.duration);
          }

          let nextTelemetry: AudioSpectralTelemetry | undefined;
          if (syncEngineRef.current && playing) {
            nextTelemetry = syncEngineRef.current.sample();
            setTelemetry(nextTelemetry);
          }

          const lookahead = playing
            ? (nextTelemetry?.outputLatencySec ?? 0.045)
            : 0;
          setCurrentTime(el.currentTime + lookahead);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleTogglePlay = useCallback(async () => {
    setStatusError(null);
    const el = audioElRef.current;
    if (!el) return;

    if (!syncEngineRef.current) {
      syncEngineRef.current = new AudioSyncEngine();
      syncEngineRef.current.attachAudioElement(el);
    }
    await syncEngineRef.current.resumeIfSuspended();

    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setStatusError('Toque novamente para liberar o áudio.');
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleSeek = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(duration, seconds));
      setCurrentTime(clamped);
      if (audioElRef.current) {
        audioElRef.current.currentTime = clamped;
      }
    },
    [duration]
  );

  const handleAudioError = useCallback(() => {
    if (audioSrc === AUDIO_LOCAL_SRC) {
      setAudioSrc(AUDIO_GITHUB_FALLBACK_SRC);
      return;
    }
    setStatusError('Não foi possível carregar o áudio.');
  }, [audioSrc]);

  const timeline = useMemo(() => selectTimelineForDuration(duration), [duration]);

  const choreography = useMemo(
    () => evaluateSongChoreography(currentTime, duration, isPlaying, telemetry),
    [currentTime, duration, isPlaying, telemetry]
  );

  const statusText = getStageStatusText(choreography, isPlaying);

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-black text-[#f4f1ea] flex flex-col justify-between px-4 py-3 sm:px-8 sm:py-5">
      <audio
        ref={audioElRef}
        src={audioSrc}
        crossOrigin="anonymous"
        preload="auto"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 10) setDuration(d);
        }}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={handleAudioError}
      />

      {/* Minimal single-line header */}
      <header className="w-full max-w-6xl mx-auto shrink-0 flex items-baseline justify-between gap-4 pb-2.5 border-b border-white/10">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1
            className="text-base sm:text-xl font-medium tracking-tight text-[#f4f1ea] truncate"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            愛して 愛して 愛して
          </h1>
          <span className="text-xs text-[#8f8186] shrink-0">Ado</span>
        </div>

        <span className="text-xs text-[#8f8186] shrink-0">{statusText}</span>
      </header>

      {/* Main 0-scroll stage: Expressive Portrait + Blurred Upper Echo + Thematic Symbol + Live Portuguese Translation */}
      <div className="flex-1 min-h-0 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-3 lg:gap-10 items-center py-2">
        <section className="flex flex-col items-center justify-center min-h-0">
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 w-full">
            <AsciiPortraitStage
              audioElRef={audioElRef}
              syncEngineRef={syncEngineRef}
              duration={duration}
              isPlaying={isPlaying}
              fallbackChoreography={choreography}
            />

            {choreography.symbol !== 'none' && (
              <div className="flex items-center justify-center shrink-0">
                <AsciiSongSymbol symbol={choreography.symbol} />
              </div>
            )}
          </div>
        </section>

        <section className="flex flex-col justify-center min-h-0 px-1 sm:px-2">
          <LyricsTranslationPanel
            timeline={timeline}
            activeCueId={choreography.cue.id}
            currentTime={currentTime}
          />
          {statusError && <p className="mt-2 text-xs text-[#e07a90]">{statusError}</p>}
        </section>
      </div>

      {/* Compact single-screen audio controls */}
      <footer className="w-full max-w-6xl mx-auto shrink-0 pt-2.5 border-t border-white/10 flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={handleTogglePlay}
          className="min-h-[44px] px-5 py-2 rounded-lg bg-[#f4f1ea] text-black text-xs font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0"
        >
          {isPlaying ? 'Pausar' : 'Tocar'}
        </button>

        <input
          type="range"
          min={0}
          max={Math.max(1, Math.floor(duration))}
          value={Math.min(duration, Math.floor(currentTime))}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label="Progresso da música"
          className="flex-1 accent-[#e89bb0] cursor-pointer h-1.5 bg-white/15 rounded-lg"
        />

        <div className="font-mono tabular-nums text-xs text-[#9c8c92] shrink-0">
          {formatClock(currentTime)} / {formatClock(duration)}
        </div>
      </footer>
    </main>
  );
}
