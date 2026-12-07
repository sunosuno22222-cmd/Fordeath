import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  evaluatePortraitCell,
  PORTRAIT_COLS,
  PORTRAIT_ROWS,
} from '../utils/portraitEngine';

interface CommentEntry {
  id: string;
  text: string;
  createdAt: string;
}

interface FeedbackStore {
  reactions: Record<string, number>;
  comments: CommentEntry[];
}

interface EpicPortraitFinaleProps {
  onBackToLetter: () => void;
  onRestart: () => void;
}

const PHRASE_STEPS = [
  'sentir em paz...',
  'querer ser melhor...',
  'acreditar na gente...',
  'sentir o mundo mais leve...',
  'sentir amado de verdade...',
  'feliz.',
] as const;

const REACTION_EMOJIS = ['❤️', '🥹', '😍', '🥰', '😭', '💖', '✨', '😘'] as const;
const LOCAL_CACHE_KEY = 'anny_mateus_feedback_v1';
const LOCAL_SELECTED_KEY = 'anny_mateus_selected_emoji_v1';

function formatDatePt(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export const EpicPortraitFinale: React.FC<EpicPortraitFinaleProps> = ({
  onBackToLetter,
  onRestart,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [showInteractions, setShowInteractions] = useState(false);

  const [store, setStore] = useState<FeedbackStore>({ reactions: {}, comments: [] });
  const [isReactionPickerOpen, setIsReactionPickerOpen] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [reactionStatus, setReactionStatus] = useState<string>('');
  const [commentInput, setCommentInput] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentStatus, setCommentStatus] = useState<string>('');

  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const isSmiling = stepIndex === PHRASE_STEPS.length - 1;

  // Cycle through "Você me faz ..." words until reaching "feliz."
  useEffect(() => {
    if (isSmiling) {
      const revealTimer = window.setTimeout(() => {
        setShowInteractions(true);
      }, 1500);
      return () => window.clearTimeout(revealTimer);
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(PHRASE_STEPS.length - 1, prev + 1));
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [stepIndex, isSmiling]);

  // Animate ASCII portrait (serious + natural blinking -> gradual warm smile on "feliz.")
  useEffect(() => {
    const total = PORTRAIT_ROWS * PORTRAIT_COLS;
    const prevChars = new Array<string>(total).fill('');
    const prevColors = new Array<string>(total).fill('');

    let smileProgress = isSmiling ? 0.05 : 0;
    const targetSmile = isSmiling ? 1 : 0;

    let rafId = 0;
    let startTime = 0;
    let lastDraw = 0;

    const applyFrame = (smile: number, blink: boolean) => {
      for (let r = 0; r < PORTRAIT_ROWS; r++) {
        for (let c = 0; c < PORTRAIT_COLS; c++) {
          const idx = r * PORTRAIT_COLS + c;
          const el = spanRefs.current[idx];
          if (!el) continue;

          const { char, color } = evaluatePortraitCell(r, c, smile, blink);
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
      if (now - lastDraw >= 36) {
        lastDraw = now;
        const elapsed = (now - startTime) / 1000;

        if (smileProgress < targetSmile) {
          smileProgress = Math.min(1, smileProgress + 0.05);
        }

        const cycle = elapsed % 4.4;
        const isBlinking = !isSmiling && cycle > 4.22;

        applyFrame(smileProgress, isBlinking);
      }
      rafId = requestAnimationFrame(tick);
    };

    applyFrame(smileProgress, false);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isSmiling]);

  // Load saved reactions & comments from server + localStorage backup
  useEffect(() => {
    let active = true;
    try {
      const cached = localStorage.getItem(LOCAL_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as FeedbackStore;
        if (parsed && typeof parsed === 'object') {
          setStore({
            reactions: parsed.reactions || {},
            comments: Array.isArray(parsed.comments) ? parsed.comments : [],
          });
        }
      }
      const savedEmoji = localStorage.getItem(LOCAL_SELECTED_KEY);
      if (savedEmoji) {
        setSelectedEmoji(savedEmoji);
      }
    } catch {
      // Ignore storage read errors
    }

    fetch('/api/feedback')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        return res.ok && ct.includes('application/json') ? res.json() : null;
      })
      .then((data: FeedbackStore | null) => {
        if (!active || !data) return;
        setStore(data);
        try {
          localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore storage write errors
        }
      })
      .catch(() => {
        // Keep local cache if offline
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSelectReaction = async (emoji: string) => {
    const previousEmoji = selectedEmoji;
    setSelectedEmoji(emoji);
    setIsReactionPickerOpen(false);
    setReactionStatus('Salvando reação...');

    try {
      localStorage.setItem(LOCAL_SELECTED_KEY, emoji);
    } catch {
      // Ignore
    }

    if (previousEmoji === emoji) {
      setReactionStatus('Reação salva!');
      return;
    }

    try {
      const res = await fetch('/api/feedback/react', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emoji, previousEmoji }),
      });

      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const updated = (await res.json()) as FeedbackStore;
        setStore(updated);
        localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(updated));
        setReactionStatus('Reação salva!');
        return;
      }
    } catch {
      // Fallback to local update below
    }

    setStore((prev) => {
      const nextReactions = { ...prev.reactions };
      if (previousEmoji && nextReactions[previousEmoji] > 0) {
        nextReactions[previousEmoji] -= 1;
        if (nextReactions[previousEmoji] <= 0) delete nextReactions[previousEmoji];
      }
      nextReactions[emoji] = (nextReactions[emoji] || 0) + 1;
      const next: FeedbackStore = { ...prev, reactions: nextReactions };
      try {
        localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    setReactionStatus('Reação salva!');
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed || isSubmittingComment) return;

    setIsSubmittingComment(true);
    setCommentStatus('');

    try {
      const res = await fetch('/api/feedback/comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
      });

      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const updated = (await res.json()) as FeedbackStore;
        setStore(updated);
        localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(updated));
        setCommentInput('');
        setCommentStatus('Comentário salvo!');
        setIsSubmittingComment(false);
        return;
      }
    } catch {
      // Fallback to local save below
    }

    const fallbackEntry: CommentEntry = {
      id: `${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    setStore((prev) => {
      const next: FeedbackStore = {
        ...prev,
        comments: [fallbackEntry, ...prev.comments],
      };
      try {
        localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    setCommentInput('');
    setCommentStatus('Comentário salvo!');
    setIsSubmittingComment(false);
  };

  const savedReactionEntries = Object.entries(store.reactions).filter(
    ([, count]) => count > 0
  );

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-7 pb-12">
      {/* Sequential "Você me faz ..." reveal */}
      <div className="min-h-[4rem] flex flex-col items-center justify-center text-center px-2">
        <p className="romantic-phrase text-zinc-300">
          Você me faz{' '}
          <AnimatePresence mode="wait">
            <motion.span
              key={PHRASE_STEPS[stepIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${
                isSmiling ? 'text-rose-300 font-medium' : 'text-zinc-100'
              }`}
            >
              {PHRASE_STEPS[stepIndex]}
            </motion.span>
          </AnimatePresence>
        </p>
      </div>

      {/* Larger, High-Contrast ASCII Portrait (Serious -> Warm Smile on "feliz.") */}
      <motion.div
        animate={{
          scale: isSmiling ? 1.03 : 1,
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex items-center justify-center select-none"
      >
        <pre
          className="ascii-portrait-pre relative z-10"
          role="img"
          aria-label={
            isSmiling
              ? 'Retrato em arte ASCII sorrindo feliz'
              : 'Retrato em arte ASCII com expressão séria'
          }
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
      </motion.div>

      {/* Reagir (button -> emoji selector) + Comentar + Saved section at bottom */}
      {showInteractions && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full space-y-6 pt-2"
        >
          {/* 1. Reagir button + expandable emoji selector */}
          <section className="rounded-2xl border border-zinc-800/80 bg-zinc-950/90 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsReactionPickerOpen((open) => !open)}
                  aria-expanded={isReactionPickerOpen}
                  className="romantic-btn"
                >
                  {selectedEmoji ? `Reagir · ${selectedEmoji}` : 'Reagir'}
                </button>
                {reactionStatus && (
                  <span className="text-xs text-rose-300/80">{reactionStatus}</span>
                )}
              </div>
              <span className="text-xs text-zinc-500">
                {isReactionPickerOpen ? 'Escolha um emoji' : 'Toque para escolher'}
              </span>
            </div>

            <AnimatePresence>
              {isReactionPickerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-2 border-t border-zinc-900"
                >
                  {REACTION_EMOJIS.map((emoji) => {
                    const isActive = selectedEmoji === emoji;
                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => void handleSelectReaction(emoji)}
                        aria-label={`Selecionar reação ${emoji}`}
                        className={`min-h-[46px] min-w-[44px] rounded-xl border text-xl flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                          isActive
                            ? 'border-rose-500 bg-rose-500/20 shadow-[0_0_16px_rgba(244,63,94,0.25)]'
                            : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700 hover:bg-zinc-900'
                        }`}
                      >
                        {emoji}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* 2. Comentar */}
          <section className="rounded-2xl border border-zinc-800/80 bg-zinc-950/90 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="romantic-phrase text-rose-300">Comentar</h2>
              {commentStatus && (
                <span className="text-xs text-rose-300/80">{commentStatus}</span>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <textarea
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                rows={3}
                maxLength={1000}
                placeholder="Escreva aqui o que você sentiu ou o que quiser dizer para o Mateus..."
                className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-rose-500/70 transition-colors resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!commentInput.trim() || isSubmittingComment}
                  className="romantic-btn disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {isSubmittingComment ? 'Salvando...' : 'Enviar comentário'}
                </button>
              </div>
            </form>
          </section>

          {/* Saved Reactions & Comments Displayed at the Bottom */}
          <section className="rounded-2xl border border-zinc-900 bg-zinc-950/60 p-5 sm:p-6 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-medium tracking-wide text-zinc-400">
                Reações
              </h3>
              {savedReactionEntries.length > 0 ? (
                <div className="flex flex-wrap items-center gap-4">
                  {savedReactionEntries.map(([emoji, count]) => (
                    <div
                      key={emoji}
                      className="inline-flex items-center gap-2 text-xl text-zinc-100"
                    >
                      <span>{emoji}</span>
                      <span className="text-xs font-mono tabular-nums text-zinc-400">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">
                  Nenhuma reação salva ainda.
                </p>
              )}
            </div>

            <div className="h-px w-full bg-zinc-900" />

            <div className="space-y-4">
              <h3 className="text-xs font-medium tracking-wide text-zinc-400">
                Comentários
              </h3>
              {store.comments.length > 0 ? (
                <div className="space-y-4">
                  {store.comments.map((item) => (
                    <div
                      key={item.id}
                      className="pb-4 border-b border-zinc-900/90 last:border-b-0 last:pb-0 space-y-1.5"
                    >
                      <p className="romantic-phrase text-zinc-100 text-base sm:text-lg leading-relaxed">
                        {item.text}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Anny · {formatDatePt(item.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">
                  Nenhum comentário salvo ainda.
                </p>
              )}
            </div>
          </section>

          {/* Navigation back to letter or start */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBackToLetter}
              className="romantic-btn-secondary"
            >
              Reler carta
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="romantic-btn-secondary"
            >
              Rever tudo
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
