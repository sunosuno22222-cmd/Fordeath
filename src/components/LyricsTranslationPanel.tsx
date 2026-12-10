import React from 'react';
import { LyricCue } from '../data/aishiteLyrics';

interface LyricsTranslationPanelProps {
  timeline: LyricCue[];
  activeCueId: string;
  currentTime: number;
}

export const LyricsTranslationPanel: React.FC<LyricsTranslationPanelProps> = ({
  timeline,
  activeCueId,
  currentTime,
}) => {
  const activeIdx = Math.max(
    0,
    timeline.findIndex((c) => c.id === activeCueId)
  );
  const activeCue = timeline[activeIdx] ?? timeline[0];
  const nextCue = timeline[activeIdx + 1];

  const ptWords = activeCue.portuguese.split(/\s+/).filter(Boolean);
  const lineDur = Math.max(0.35, activeCue.endSec - activeCue.startSec);
  const lineProgress = Math.max(
    0,
    Math.min(1, (currentTime - activeCue.startSec) / Math.min(lineDur * 0.72, lineDur))
  );
  const revealedCount = Math.max(1, Math.ceil(lineProgress * ptWords.length));

  const echoWords = activeCue.echoLyric
    ? activeCue.echoLyric.portuguese.split(/\s+/).filter(Boolean)
    : [];
  const echoRevealedCount =
    echoWords.length > 0 ? Math.max(1, Math.ceil(lineProgress * echoWords.length)) : 0;

  return (
    <section
      className="flex flex-col justify-center w-full select-none"
      aria-label="Tradução sincronizada em português"
    >
      <p className="text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#968389]">
        {activeCue.mode === 'instrumental' ? 'Instrumental · Valsa' : 'Tradução em português'}
      </p>

      {/* Part-by-part progressive Portuguese lyric reveal */}
      <h2
        key={activeCue.id}
        className="mt-2 font-serif text-[clamp(1.25rem,2.95vw,2.15rem)] leading-[1.28] text-[#f4f1ea]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", textWrap: 'balance' }}
      >
        {ptWords.map((word, idx) => {
          const isLit = idx < revealedCount;
          return (
            <span
              key={`${activeCue.id}-${idx}`}
              className="inline-block mr-[0.26em] transition-opacity duration-200"
              style={{ opacity: isLit ? 1 : 0.24 }}
            >
              {word}
            </span>
          );
        })}
      </h2>

      <p className="mt-2.5 text-sm sm:text-base text-[#d5c6cb] leading-snug">
        {activeCue.japanese}
      </p>
      <p className="mt-0.5 text-xs sm:text-sm text-[#8d7d83] leading-snug italic">
        {activeCue.romaji}
      </p>

      {/* Smaller echoing lyric below (e.g., during final waltz aishite echo & continuing voice) */}
      {activeCue.echoLyric && (
        <div className="mt-3 pt-2.5 border-t border-white/10">
          <p
            className="font-serif text-sm sm:text-base text-[#e6dce0] leading-snug"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {echoWords.map((word, idx) => {
              const isLit = idx < echoRevealedCount;
              return (
                <span
                  key={`${activeCue.id}-echo-${idx}`}
                  className="inline-block mr-[0.24em] transition-opacity duration-200"
                  style={{ opacity: isLit ? 0.95 : 0.25 }}
                >
                  {word}
                </span>
              );
            })}
          </p>
          <p className="mt-1 text-xs text-[#b8a6ad] leading-snug">
            {activeCue.echoLyric.japanese}
          </p>
          <p className="text-[11px] text-[#7f7076] leading-snug italic">
            {activeCue.echoLyric.romaji}
          </p>
        </div>
      )}

      {nextCue && nextCue.mode === 'vocals' && !activeCue.echoLyric && (
        <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#64595d] truncate">
          A seguir: {nextCue.echoLyric ? nextCue.echoLyric.portuguese : nextCue.portuguese}
        </p>
      )}
    </section>
  );
};

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
