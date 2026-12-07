import React from 'react';
import { motion } from 'motion/react';

interface FinalLetterViewProps {
  onProceed: () => void;
  onRestart: () => void;
}

export const FinalLetterView: React.FC<FinalLetterViewProps> = ({
  onProceed,
  onRestart,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-6 py-9 sm:px-11 sm:py-12 rounded-2xl border border-rose-500/20 bg-zinc-950/95 shadow-[0_0_80px_rgba(244,63,94,0.14)]"
    >
      <div className="space-y-7">
        <div className="space-y-2 text-center">
          <p className="font-mono text-[11px] tracking-[0.22em] text-rose-500/75 select-none">
            ..:: * # @@ # * ::..
          </p>
          <p className="romantic-phrase text-rose-300">
            Para Anny
          </p>
        </div>

        <div className="h-px w-28 mx-auto bg-gradient-to-r from-transparent via-rose-500/40 to-transparent" />

        <div className="space-y-6 text-left">
          <p className="romantic-phrase">
            Anny, eu parei um pouco agora para tentar colocar para fora tudo o que fica guardado aqui dentro quando eu penso na gente. Não sou a melhor pessoa do mundo com palavras bonitas, mas com você eu sinto vontade de tentar, porque você merece saber exatamente o tamanho do espaço que ocupa na minha vida.
          </p>

          <p className="romantic-phrase">
            O engraçado é que, antes de você, eu nunca tinha parado para reparar tanto em pequenos detalhes de alguém. Hoje eu dou risada sozinho só de lembrar de alguma besteira que você falou, fico esperando você me contar como foi o seu dia e sinto uma falta absurda quando passo um tempo sem ouvir a sua voz. Você virou parte da minha rotina sem nem pedir licença, e hoje eu não consigo mais imaginar meus dias sem você neles.
          </p>

          <p className="romantic-phrase">
            Tem dias em que a cabeça fica cheia, o cansaço bate ou as coisas aqui fora parecem pesadas demais. Só que aí chega você, com esse seu jeito calmo e ao mesmo tempo cheio de vida, e de repente parece que tudo desacelera. É estranho até de explicar como alguém consegue ser paz e intensidade ao mesmo tempo, mas com você é exatamente assim.
          </p>

          <p className="romantic-phrase">
            Eu gosto de tudo o que a gente é quando está junto — das conversas que começam do nada e vão longe, das brincadeiras bobas que só a gente entende, do jeito que você presta atenção em mim e até da forma como você consegue arrancar o meu lado mais leve, mesmo quando eu tento ficar fechado no meu canto. Você me conhece de um jeito que ninguém nunca conheceu.
          </p>

          <p className="romantic-phrase">
            E eu sei que amar alguém de verdade não é viver num conto de fadas onde nada nunca dá errado. A gente tem jeitos diferentes, vontades diferentes e dias em que nem tudo vai sair perfeito. Mas o que me deixa tranquilo é saber que eu não quero ir embora quando ficar difícil — pelo contrário, eu quero sentar, conversar, cuidar da gente e fazer o nosso amor ficar cada vez mais forte com o tempo.
          </p>

          <p className="romantic-phrase">
            Às vezes eu fico imaginando mil coisas lá na frente e, sem perceber, você já está no meio de todas elas. Não porque eu queira apressar nada, mas porque amar você me deu vontade de viver muita coisa boa, de realizar sonhos ao seu lado e de continuar descobrindo quem a gente ainda vai se tornar juntos.
          </p>

          <p className="romantic-phrase">
            Eu sou muito grato por ter você comigo, por toda a paciência, todo o carinho e por esse amor tão bonito que você entrega para mim todos os dias. Prometo continuar me esforçando para ser alguém à altura do que a gente sente e para nunca deixar faltar cuidado e verdade da minha parte.
          </p>

          <p className="romantic-phrase pt-2 text-rose-100">
            Obrigado por ser minha namorada, e por cuidar de mim, afinal eu sou seu garotinho. <span className="text-rose-500">♥</span>
          </p>
        </div>

        <div className="h-px w-28 mx-auto bg-gradient-to-r from-transparent via-rose-500/30 to-transparent" />

        <div className="pt-1 text-center">
          <p className="romantic-phrase text-zinc-400 italic">
            Com todo o meu amor, Mateus
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="romantic-btn-secondary"
          >
            Voltar ao início
          </button>
          <button
            type="button"
            onClick={onProceed}
            className="romantic-btn"
          >
            Prosseguir
          </button>
        </div>
      </div>
    </motion.article>
  );
};
