import React from 'react';
import { LyricCue } from '../data/loveYouToDeathLyrics';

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
  const lineDur = Math.max(0.4, activeCue.endSec - activeCue.startSec);
  const lineProgress = Math.max(
    0,
    Math.min(1, (currentTime - activeCue.startSec) / Math.min(lineDur * 0.82, lineDur))
  );
  const revealedCount = Math.max(1, Math.ceil(lineProgress * ptWords.length));

  return (
    <section
      className="flex flex-col justify-center w-full select-none"
      aria-label="Tradução sincronizada em português"
    >
      <p className="text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#968389]">
        {activeCue.mode === 'guitar' ? 'Instrumento · Guitarra' : 'Tradução em português'}
      </p>

      {/* Part-by-part progressive Portuguese lyric reveal */}
      <h2
        key={activeCue.id}
        className="mt-2 font-serif text-[clamp(1.3rem,3.1vw,2.2rem)] leading-[1.28] text-[#f4f1ea]"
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

      <p className="mt-2 text-xs sm:text-sm text-[#9c8c92] leading-snug">
        {activeCue.english}
      </p>

      {nextCue && nextCue.mode === 'vocals' && (
        <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#64595d] truncate">
          A seguir: {nextCue.portuguese}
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
