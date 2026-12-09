/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AsciiGuitar } from './components/AsciiGuitar';
import { AsciiPortraitStage } from './components/AsciiPortraitStage';
import { AsciiSongSymbol } from './components/AsciiSongSymbol';
import { formatClock, LyricsTranslationPanel } from './components/LyricsTranslationPanel';
import {
  evaluateSongChoreography,
  selectTimelineForDuration,
} from './data/loveYouToDeathLyrics';
import { AudioSpectralTelemetry, AudioSyncEngine } from './utils/audioSyncEngine';

const AUDIO_LOCAL_SRC = '/audio/love_you_to_death.mp3';
const AUDIO_GITHUB_FALLBACK_SRC =
  'https://raw.githubusercontent.com/sunosuno22222-cmd/project-phoenix-reforged/main/Type_O_Negative_-_Love_You_To_Death_OFFICIAL_VIDEO.mp3';
const DEFAULT_DURATION_SEC = 290.09;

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
    guitarEnergy: 0,
    isGuitarDominant: false,
    overallLevel: 0,
  });

  // Master 30fps playback & live Web Audio FFT loop
  useEffect(() => {
    let rafId = 0;
    let lastDraw = 0;

    const tick = (now: number) => {
      if (now - lastDraw >= 32) {
        lastDraw = now;
        const el = audioElRef.current;
        if (el) {
          setCurrentTime(el.currentTime);
          if (Number.isFinite(el.duration) && el.duration > 10) {
            setDuration(el.duration);
          }
          if (syncEngineRef.current && !el.paused) {
            setTelemetry(syncEngineRef.current.sample());
          }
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

  const guitarEnergy = telemetry.hasLiveAudioAnalysis
    ? Math.max(choreography.intensity, telemetry.guitarEnergy * 1.45)
    : choreography.intensity;

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-black text-[#f4f1ea] flex flex-col justify-between px-4 py-3 sm:px-8 sm:py-5">
      <audio
        ref={audioElRef}
        src={audioSrc}
        crossOrigin="anonymous"
        preload="metadata"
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
            Love You To Death
          </h1>
          <span className="text-xs text-[#8f8186] shrink-0">Type O Negative</span>
        </div>

        <span className="text-xs text-[#8f8186] shrink-0">
          {choreography.isGuitarMoment
            ? 'Guitarra'
            : choreography.isSingingNow
              ? 'Voz'
              : isPlaying
                ? 'Pausa'
                : 'Pronto'}
        </span>
      </header>

      {/* Main 0-scroll stage: Portrait + Full Guitar/Symbol + Live Part-by-Part Portuguese Translation */}
      <div className="flex-1 min-h-0 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-3 lg:gap-10 items-center py-2">
        {/* Visual Stage (Portrait + Full Braille Guitar or Verse Symbol) */}
        <section className="flex flex-col items-center justify-center min-h-0">
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 w-full">
            <AsciiPortraitStage
              viseme={choreography.viseme}
              expression={choreography.expression}
              emotionWarmth={choreography.warmth}
              intenseGlow={choreography.intensity}
              tiltDeg={choreography.tiltDeg}
              bobY={choreography.bobY}
            />

            {/* Full Braille Electric Guitar OR verse symbol without cropping */}
            {(choreography.isGuitarMoment || choreography.symbol !== 'none') && (
              <div className="flex items-center justify-center shrink-0">
                {choreography.isGuitarMoment ? (
                  <AsciiGuitar active={isPlaying || currentTime > 0} energy={guitarEnergy} />
                ) : (
                  <AsciiSongSymbol symbol={choreography.symbol} />
                )}
              </div>
            )}
          </div>
        </section>

        {/* Live Part-by-Part Translation (0 scroll) */}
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
