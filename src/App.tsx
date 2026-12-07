/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { AsciiEnvelope } from './components/AsciiEnvelope';
import { AsciiHeart } from './components/AsciiHeart';
import { AsciiDrawingHeart } from './components/AsciiDrawingHeart';
import { AsciiSoul } from './components/AsciiSoul';
import { AsciiDynamicScene } from './components/AsciiDynamicScene';
import { AsciiTwinHearts } from './components/AsciiTwinHearts';
import { ConnectedPortraits } from './components/ConnectedPortraits';
import { FinalLetterView } from './components/FinalLetterView';
import { EpicPortraitFinale } from './components/EpicPortraitFinale';
import { backgroundMusic } from './utils/backgroundMusic';
import {
  evaluateInfinityCell,
  evaluateMoonStarsCell,
  evaluateRoseCell,
  evaluateVoiceWaveCell,
} from './utils/romanticAsciiEngines';

type Stage = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

const stageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const [stage, setStage] = useState<Stage>(0);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleOpenLetter = () => {
    if (envelopeOpened) return;
    setEnvelopeOpened(true);

    if (!musicStarted) {
      backgroundMusic.start();
      setMusicStarted(true);
    }

    window.setTimeout(() => {
      setStage(1);
    }, 900);
  };

  const handleToggleMute = () => {
    const muted = backgroundMusic.toggleMute();
    setIsMuted(muted);
  };

  const handleRestart = () => {
    setEnvelopeOpened(false);
    setStage(0);
  };

  const renderNavActions = (prevStage: Stage | null, nextStage: Stage) => (
    <div className="flex items-center justify-center gap-3 pt-1">
      {prevStage !== null && (
        <button
          type="button"
          onClick={() => setStage(prevStage)}
          className="romantic-btn-secondary"
        >
          Voltar
        </button>
      )}
      <button
        type="button"
        onClick={() => setStage(nextStage)}
        className="romantic-btn"
      >
        Continuar
      </button>
    </div>
  );

  return (
    <main className="relative min-h-[100dvh] w-full bg-black text-zinc-100 flex flex-col items-center justify-center px-5 py-8 overflow-x-hidden touch-manipulation">
      {/* Subtle unboxed progress indicator */}
      {stage >= 1 && stage <= 11 && (
        <div className="fixed top-5 left-5 z-40 font-mono text-[11px] tabular-nums text-zinc-600 select-none">
          {String(stage).padStart(2, '0')} / 11
        </div>
      )}

      {/* Discreet mute/unmute toggle once music starts */}
      {musicStarted && (
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Ativar música' : 'Silenciar música'}
          className="fixed top-4 right-4 z-50 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-zinc-800/80 bg-zinc-950/80 text-zinc-400 hover:text-rose-300 hover:border-rose-500/40 backdrop-blur-sm transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.section
            key="stage-0"
            {...stageTransition}
            className="w-full max-w-lg flex flex-col items-center justify-center text-center gap-10"
          >
            <AsciiEnvelope mode="opening" isOpened={envelopeOpened} />
            <button
              type="button"
              onClick={handleOpenLetter}
              disabled={envelopeOpened}
              className="romantic-btn"
            >
              {envelopeOpened ? 'Abrindo...' : 'Abrir'}
            </button>
          </motion.section>
        )}

        {stage === 1 && (
          <motion.section
            key="stage-1"
            {...stageTransition}
            className="w-full max-w-lg flex flex-col items-center justify-center text-center gap-8"
          >
            <div className="space-y-2">
              <p className="romantic-title text-zinc-200">Feito por Mateus</p>
              <p className="romantic-title text-rose-400">Para Anny</p>
            </div>

            <p className="romantic-phrase max-w-md">
              “Eu não sei nem o que dizer, o meu amor é tão grande que palavras simples não conseguem descrever”
            </p>

            {renderNavActions(null, 2)}
          </motion.section>
        )}

        {stage === 2 && (
          <motion.section
            key="stage-2"
            {...stageTransition}
            className="w-full max-w-lg flex flex-col items-center justify-center text-center gap-10"
          >
            <p className="romantic-phrase max-w-md">
              Eu não posso te oferecer muita coisa, mas...
            </p>

            {renderNavActions(1, 3)}
          </motion.section>
        )}

        {stage === 3 && (
          <motion.section
            key="stage-3"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-6"
          >
            <AsciiHeart />

            <p className="romantic-phrase max-w-md">
              Posso oferecer meu coração a você
            </p>

            {renderNavActions(2, 4)}
          </motion.section>
        )}

        {stage === 4 && (
          <motion.section
            key="stage-4"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiDrawingHeart />

            <p className="romantic-phrase max-w-md">
              Posso oferecer meu amor, meu jeito...
            </p>

            {renderNavActions(3, 5)}
          </motion.section>
        )}

        {stage === 5 && (
          <motion.section
            key="stage-5"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiSoul />

            <p className="romantic-phrase max-w-md">
              Minha alma... Talvez não seja tão boa, ou que não seja o suficiente, mas ela é toda sua...
            </p>

            {renderNavActions(4, 6)}
          </motion.section>
        )}

        {stage === 6 && (
          <motion.section
            key="stage-6"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiDynamicScene
              rows={32}
              cols={48}
              evaluateCell={evaluateRoseCell}
              ariaLabel="Rosa animada em arte ASCII"
            />

            <p className="romantic-phrase max-w-lg">
              Se eu pudesse te dar uma flor que nunca murchasse, ela ainda seria pouco perto de tudo o que você desperta em mim. Com você, até os momentos mais simples da minha vida ganharam beleza.
            </p>

            {renderNavActions(5, 7)}
          </motion.section>
        )}

        {stage === 7 && (
          <motion.section
            key="stage-7"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiDynamicScene
              rows={28}
              cols={52}
              evaluateCell={evaluateMoonStarsCell}
              ariaLabel="Lua crescente e estrelas em arte ASCII"
            />

            <p className="romantic-phrase max-w-lg">
              Quando penso em nós dois, sinto uma paz que eu nunca tinha conhecido antes. Você virou o meu pensamento favorito antes de dormir e a primeira coisa boa que passa pela minha cabeça quando o dia começa.
            </p>

            {renderNavActions(6, 8)}
          </motion.section>
        )}

        {stage === 8 && (
          <motion.section
            key="stage-8"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiDynamicScene
              rows={24}
              cols={56}
              evaluateCell={evaluateVoiceWaveCell}
              ariaLabel="Ondas da sua voz e coração em arte ASCII"
            />

            <p className="romantic-phrase max-w-lg">
              O som da sua voz e a sua risada têm um jeito único de acalmar tudo dentro de mim. Basta ouvir você falando comigo para qualquer dia cansativo ficar leve e qualquer peso perder a força.
            </p>

            {renderNavActions(7, 9)}
          </motion.section>
        )}

        {stage === 9 && (
          <motion.section
            key="stage-9"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiDynamicScene
              rows={24}
              cols={52}
              evaluateCell={evaluateInfinityCell}
              ariaLabel="Símbolo do infinito pulsando em arte ASCII"
            />

            <p className="romantic-phrase max-w-lg">
              Eu não sei amar você pela metade. Eu te escolho nos dias tranquilos, nos dias difíceis, em cada conversa e em cada sentimento — com tudo o que eu sou e tudo o que eu sinto por você.
            </p>

            {renderNavActions(8, 10)}
          </motion.section>
        )}

        {stage === 10 && (
          <motion.section
            key="stage-10"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-8"
          >
            <ConnectedPortraits />

            <p className="romantic-phrase max-w-xl">
              Amo você Anny, amo seu rosto, seus olhos, sua voz, amo você por completa, amo cada detalhe de você, e o que mais me impressiona, é que nunca imaginei que amaria tanto alguém igual amo você
            </p>

            {renderNavActions(9, 11)}
          </motion.section>
        )}

        {stage === 11 && (
          <motion.section
            key="stage-11"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center gap-7"
          >
            <AsciiTwinHearts />

            <p className="romantic-phrase max-w-lg">
              Amar você virou a parte mais natural e verdadeira de quem eu sou. Você é o lugar onde o meu coração descansa, onde eu me sinto cuidado e onde eu sempre quero estar.
            </p>

            {renderNavActions(10, 12)}
          </motion.section>
        )}

        {stage === 12 && (
          <motion.section
            key="stage-12"
            {...stageTransition}
            className="w-full max-w-lg flex flex-col items-center justify-center text-center gap-8 py-12"
          >
            <AsciiEnvelope
              mode="returning"
              onPaperApproached={() => setStage(13)}
            />
          </motion.section>
        )}

        {stage === 13 && (
          <motion.section
            key="stage-13"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center py-4"
          >
            <FinalLetterView
              onProceed={() => setStage(14)}
              onRestart={handleRestart}
            />
          </motion.section>
        )}

        {stage === 14 && (
          <motion.section
            key="stage-14"
            {...stageTransition}
            className="w-full max-w-2xl flex flex-col items-center justify-center py-4"
          >
            <EpicPortraitFinale
              onBackToLetter={() => setStage(13)}
              onRestart={handleRestart}
            />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
