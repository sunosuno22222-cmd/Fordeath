import { AudioSpectralTelemetry } from '../utils/audioSyncEngine';
import { FacialExpression, MouthViseme, VoiceRegister } from '../utils/portraitEngine';

export type SongSymbolKind =
  | 'none'
  | 'collar'
  | 'heart'
  | 'brokenHeart'
  | 'tears'
  | 'screamBurst'
  | 'eye'
  | 'music';

export type PerformanceMode = 'instrumental' | 'vocals';

export interface EchoLyricText {
  japanese: string;
  romaji: string;
  portuguese: string;
}

export interface SungWindow {
  start: number;
  end: number;
  syllables: string;
  visemeOverride?: MouthViseme;
  expressionOverride?: FacialExpression;
  tremor?: number;
  altVoice?: VoiceRegister;
  dualScream?: boolean;
  echoVisemeOverride?: MouthViseme;
  echoExpressionOverride?: FacialExpression;
}

export interface LyricCue {
  id: string;
  startSec: number;
  endSec: number;
  japanese: string;
  romaji: string;
  portuguese: string;
  mode: PerformanceMode;
  expression: FacialExpression;
  symbol: SongSymbolKind;
  warmth?: number;
  intensity?: number;
  swayAmt?: number;
  altVoice?: VoiceRegister;
  dualScream?: boolean;
  echoLyric?: EchoLyricText;
  sungWindows?: SungWindow[];
}

/**
 * Waveform-verified timeline for:
 * public/audio/aishite.mp3 (255.24s / 04:15)
 *
 * - Split sub-phrase windows aligned to exact breath pauses in the audio
 * - Alternate vocal registers ('high' eerie obsessive voice & 'deep' chest voice)
 * - Near-end dual/continuing echo portrait parts (177.65–183.55s, 202.10–211.20s,
 *   final waltz echo 219.80–231.70s, and 233.55–238.10s)
 */
export const AISHITE_TIMELINE: LyricCue[] = [
  {
    id: 'intro-waltz',
    startSec: 0,
    endSec: 5.65,
    japanese: '愛して 愛して 愛して',
    romaji: 'Ado · Aishite Aishite Aishite',
    portuguese: 'Introdução',
    mode: 'instrumental',
    expression: 'sentimental',
    symbol: 'music',
    warmth: 0.25,
    intensity: 0.1,
  },
  {
    id: 'intro-ah-1',
    startSec: 5.65,
    endSec: 12.5,
    japanese: 'Ah-ah / Ah-ah',
    romaji: 'Ah-ah / Ah-ah',
    portuguese: 'Ah-ah… ah-ah…',
    mode: 'instrumental',
    expression: 'sentimental',
    symbol: 'tears',
    warmth: 0.45,
    intensity: 0.2,
    swayAmt: 1.0,
  },
  {
    id: 'intro-la-1',
    startSec: 12.5,
    endSec: 15.85,
    japanese: 'La-la, la-la / La-la, la-la',
    romaji: 'La-la, la-la / La-la, la-la',
    portuguese: 'La-la, la-la… la-la, la-la',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'music',
    warmth: 0.52,
    intensity: 0.2,
    swayAmt: 1.3,
    sungWindows: [
      { start: 12.5, end: 13.4, syllables: 'la la la la' },
      { start: 14.0, end: 14.95, syllables: 'la la la la' },
    ],
  },
  {
    id: 'intro-la-2',
    startSec: 15.85,
    endSec: 22.0,
    japanese: 'La-la-la, la-la-la, la-la-la-la, la-ah',
    romaji: 'La-la-la, la-la-la, la-la-la-la, la-ah',
    portuguese: 'La-la-la, la-la-la, la-la-la-la, la-ah',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'music',
    warmth: 0.55,
    intensity: 0.28,
    swayAmt: 1.4,
    sungWindows: [
      { start: 15.85, end: 17.65, syllables: 'la la la la la la la la la la a' },
      { start: 18.7, end: 20.55, syllables: 'la la la la la la la la la la a' },
    ],
  },

  // Verse 1
  {
    id: 'v1-1',
    startSec: 22.0,
    endSec: 28.0,
    japanese: 'はるか遠い 遠い 昔巻かれた首輪',
    romaji: 'haruka tōi tōi mukashi makareta kubiwa',
    portuguese: 'Há muito, muito tempo, prenderam em mim essa coleira',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'collar',
    warmth: 0.45,
    intensity: 0.35,
    swayAmt: 1.0,
    sungWindows: [
      { start: 22.0, end: 24.25, syllables: 'ha ru ka to o i to o i' },
      { start: 24.65, end: 26.9, syllables: 'mu ka shi ma ka re ta ku bi wa' },
    ],
  },
  {
    id: 'v1-2',
    startSec: 28.0,
    endSec: 34.4,
    japanese: '人が欲しい 人が欲しい と叫ぶ呪いの首輪',
    romaji: 'hito ga hoshii hito ga hoshii to sakebu noroi no kubiwa',
    portuguese: 'Uma coleira maldita que implora: eu quero alguém, eu quero alguém',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'collar',
    warmth: 0.55,
    intensity: 0.55,
    swayAmt: 1.2,
    sungWindows: [
      { start: 28.0, end: 30.8, syllables: 'hi to ga ho shi i hi to ga ho shi i' },
      { start: 31.1, end: 34.05, syllables: 'to sa ke bu no ro i no ku bi wa' },
    ],
  },
  {
    id: 'v1-3',
    startSec: 34.4,
    endSec: 40.35,
    japanese: '怒らないで 見捨てないで どこもいかないで (ねえ)',
    romaji: 'okoranai de misutenai de doko mo ikanaide (nee)',
    portuguese: 'Não fique bravo comigo, não me abandone, não vá embora (ei)',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'tears',
    warmth: 0.55,
    intensity: 0.45,
    swayAmt: 0.9,
    sungWindows: [
      { start: 34.4, end: 36.25, syllables: 'o ko ra na i de' },
      { start: 36.5, end: 38.55, syllables: 'mi su te na i de do ko mo i ka na i de' },
      { start: 38.75, end: 39.45, syllables: 'ne e', expressionOverride: 'sentimental' },
    ],
  },
  {
    id: 'v1-4',
    startSec: 40.35,
    endSec: 46.8,
    japanese: '強く絞める 吐くまで絞める 人がいないいないと',
    romaji: 'tsuyoku shimeru haku made shimeru hito ga inai inai to',
    portuguese: 'Aperta forte, aperta até faltar o ar, dizendo que não há ninguém aqui',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'collar',
    warmth: 0.5,
    intensity: 0.72,
    swayAmt: 1.2,
    sungWindows: [
      {
        start: 40.38,
        end: 43.35,
        syllables: 'tsu yo ku shi me ru ha ku ma de shi me ru',
        tremor: 0.55,
      },
      {
        start: 43.65,
        end: 46.5,
        syllables: 'hi to ga i na i i na i to',
        tremor: 0.7,
      },
    ],
  },

  // Pre-chorus 1
  {
    id: 'pc1-1',
    startSec: 46.8,
    endSec: 49.8,
    japanese: 'いい成績でしょ',
    romaji: 'ii seiseki desho',
    portuguese: 'Tirei boas notas, não tirei?',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.8,
    intensity: 0.3,
    sungWindows: [{ start: 46.8, end: 49.1, syllables: 'i i se i se ki de sho' }],
  },
  {
    id: 'pc1-2',
    startSec: 49.8,
    endSec: 53.3,
    japanese: 'ねえ ねえ いい子でしょ',
    romaji: 'nee nee ii ko desho',
    portuguese: 'Ei, ei, eu sou uma boa pessoa para você, não sou?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'eye',
    warmth: 0.75,
    intensity: 0.4,
    sungWindows: [
      { start: 49.8, end: 50.3, syllables: 'ne e' },
      { start: 50.55, end: 51.05, syllables: 'ne e' },
      { start: 51.35, end: 52.45, syllables: 'i i ko de sho' },
    ],
  },
  {
    id: 'pc1-3',
    startSec: 53.3,
    endSec: 56.0,
    japanese: 'かわいい子でしょ',
    romaji: 'kawaii ko desho',
    portuguese: 'Eu sou encantadora, não sou?',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.88,
    intensity: 0.35,
    sungWindows: [{ start: 53.3, end: 55.45, syllables: 'ka wa i i ko de sho' }],
  },
  {
    id: 'pc1-4',
    startSec: 56.0,
    endSec: 62.55,
    japanese: 'ねえ ねえ 良い子でしょう 苦しい ねえ',
    romaji: 'nee nee yoi ko deshou kurushii nee',
    portuguese: 'Ei, ei, eu sou obediente… mas dói tanto, meu bem',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'tears',
    warmth: 0.65,
    intensity: 0.68,
    sungWindows: [
      { start: 56.05, end: 57.3, syllables: 'ne e ne e' },
      { start: 57.6, end: 59.35, syllables: 'yo i ko de sho u' },
      {
        start: 59.5,
        end: 62.3,
        syllables: 'ku ru shi i ne e',
        expressionOverride: 'desperate',
        tremor: 0.6,
      },
    ],
  },

  // Chorus 1
  {
    id: 'ch1-1',
    startSec: 62.55,
    endSec: 68.75,
    japanese: '愛して 愛して 愛して もっともっと',
    romaji: 'aishite aishite aishite motto motto',
    portuguese: 'Me ame, me ame, me ame, cada vez mais',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'heart',
    warmth: 0.92,
    intensity: 0.68,
    swayAmt: 1.3,
    sungWindows: [
      { start: 62.55, end: 63.85, syllables: 'a i shi te' },
      { start: 64.1, end: 65.45, syllables: 'a i shi te' },
      { start: 65.7, end: 67.0, syllables: 'a i shi te' },
      { start: 67.25, end: 68.5, syllables: 'mo tto mo tto' },
    ],
  },
  {
    id: 'ch1-2',
    startSec: 68.75,
    endSec: 74.95,
    japanese: '愛して 愛して 狂おしいほどに',
    romaji: 'aishite aishite kuruoshii hodo ni',
    portuguese: 'Me ame, me ame, até eu perder a razão por você',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'heart',
    warmth: 0.95,
    intensity: 0.78,
    swayAmt: 1.4,
    sungWindows: [
      { start: 68.75, end: 71.4, syllables: 'a i shi te a i shi te', tremor: 0.5 },
      { start: 71.55, end: 74.6, syllables: 'ku ru o shi i ho do ni', tremor: 0.7 },
    ],
  },
  {
    id: 'ch1-3',
    startSec: 74.95,
    endSec: 84.4,
    japanese: '苦しい 苦しい 呪縛を 解いて解いて ねえ',
    romaji: 'kurushii kurushii jubaku wo toite toite nee',
    portuguese: 'Dói tanto, dói tanto… desfaça esse feitiço, me liberte, por favor',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'brokenHeart',
    warmth: 0.78,
    intensity: 0.8,
    swayAmt: 1.3,
    sungWindows: [
      { start: 74.95, end: 78.9, syllables: 'ku ru shi i ku ru shi i', tremor: 0.55 },
      {
        start: 79.1,
        end: 83.7,
        syllables: 'ju ba ku o to i te to i te ne e',
        expressionOverride: 'desperate',
        tremor: 0.8,
      },
    ],
  },
  {
    id: 'ch1-4',
    startSec: 84.4,
    endSec: 93.9,
    japanese: '止められない ah',
    romaji: 'tomerarenai ah',
    portuguese: 'Não consigo mais conter… ah!',
    mode: 'vocals',
    expression: 'scream',
    symbol: 'screamBurst',
    warmth: 0.85,
    intensity: 0.96,
    swayAmt: 1.5,
    sungWindows: [
      {
        start: 84.4,
        end: 86.95,
        syllables: 'to me ra re na i',
        expressionOverride: 'desperate',
        tremor: 0.85,
      },
      {
        start: 86.95,
        end: 93.7,
        syllables: 'a a a a',
        visemeOverride: 'scream',
        expressionOverride: 'scream',
        tremor: 1.35,
      },
    ],
  },

  // Music box / waltz interlude (mouth closed during 93.90 -> 112.40 instrumental)
  {
    id: 'interlude-1',
    startSec: 93.9,
    endSec: 112.4,
    japanese: '・・・',
    romaji: 'Interlúdio instrumental',
    portuguese: 'Interlúdio · Valsa',
    mode: 'instrumental',
    expression: 'sentimental',
    symbol: 'music',
    warmth: 0.45,
    intensity: 0.18,
  },
  {
    id: 'interlude-ah',
    startSec: 112.4,
    endSec: 119.0,
    japanese: 'Ah-ah',
    romaji: 'Ah-ah',
    portuguese: 'Ah-ah…',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'tears',
    warmth: 0.58,
    intensity: 0.35,
    sungWindows: [
      { start: 112.45, end: 114.35, syllables: 'a a', visemeOverride: 'ah' },
      { start: 114.6, end: 116.1, syllables: 'a a', visemeOverride: 'ah' },
    ],
  },

  // Verse 2
  {
    id: 'v2-1',
    startSec: 119.0,
    endSec: 125.1,
    japanese: '身体 身体 大きくなっても小さい首輪',
    romaji: 'karada karada ookiku natte mo chiisai kubiwa',
    portuguese: 'Mesmo crescendo, essa coleira continua apertada em mim',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'collar',
    warmth: 0.55,
    intensity: 0.48,
    altVoice: 'deep',
    sungWindows: [
      { start: 119.0, end: 121.7, syllables: 'ka ra da ka ra da', altVoice: 'deep' },
      { start: 121.85, end: 124.45, syllables: 'o o ki ku na tte mo chi i sa i ku bi wa', altVoice: 'deep' },
    ],
  },
  {
    id: 'v2-2',
    startSec: 125.1,
    endSec: 131.5,
    japanese: '苦しくなる 足りなくなる 人が 人が足りない',
    romaji: 'kurushiku naru tarinakunaru hito ga hito ga tarinai',
    portuguese: 'Fica sufocante, nunca é o bastante, falta o calor de alguém',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'collar',
    warmth: 0.58,
    intensity: 0.68,
    sungWindows: [
      { start: 125.1, end: 128.0, syllables: 'ku ru shi ku na ru ta ri na ku na ru', tremor: 0.45 },
      { start: 128.2, end: 131.15, syllables: 'hi to ga hi to ga ta ri na i', tremor: 0.6 },
    ],
  },
  {
    id: 'v2-3',
    startSec: 131.5,
    endSec: 137.4,
    japanese: 'クラスの誰にも負けない キレイないい子でしょう (ねえ)',
    romaji: 'kurasu no dare ni mo makenai kirei na ii ko deshou (nee)',
    portuguese: 'Não perco pra ninguém, sou linda e devota a você, não sou? (ei)',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'eye',
    warmth: 0.85,
    intensity: 0.5,
    altVoice: 'deep',
    sungWindows: [
      { start: 131.5, end: 134.1, syllables: 'ku ra su no da re ni mo ma ke na i', altVoice: 'deep' },
      { start: 134.3, end: 136.35, syllables: 'ki re i na i i ko de sho u ne e', altVoice: 'deep' },
    ],
  },
  {
    id: 'v2-4',
    startSec: 137.4,
    endSec: 143.85,
    japanese: 'あの子よりも どの子よりも 誰も 彼も 私を見てよ',
    romaji: 'ano ko yori mo dono ko yori mo dare mo kare mo watashi wo mite yo',
    portuguese: 'Mais do que qualquer outra, olhe só para mim, só para mim',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'eye',
    warmth: 0.8,
    intensity: 0.75,
    swayAmt: 1.3,
    sungWindows: [
      { start: 137.4, end: 140.4, syllables: 'a no ko yo ri mo do no ko yo ri mo', tremor: 0.5 },
      { start: 140.6, end: 143.5, syllables: 'da re mo ka re mo wa ta shi o mi te yo', tremor: 0.7 },
    ],
  },

  // Pre-chorus 2 (Romantic confession -> switches to eerie high alternate voice!)
  {
    id: 'pc2-1',
    startSec: 143.85,
    endSec: 150.25,
    japanese: '体育館裏 あなたに告白を',
    romaji: 'taiikukan ura anata ni kokuhaku wo',
    portuguese: 'Atrás do ginásio, enfim me declaro para você',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'heart',
    warmth: 0.86,
    intensity: 0.4,
    sungWindows: [
      { start: 143.85, end: 146.1, syllables: 'ta i i ku ka n u ra' },
      { start: 146.9, end: 148.95, syllables: 'a na ta ni ko ku ha ku o' },
    ],
  },
  {
    id: 'pc2-2',
    startSec: 150.25,
    endSec: 153.15,
    japanese: '嘘みたいでしょ',
    romaji: 'uso mitai desho',
    portuguese: 'Parece até um sonho, não é?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'heart',
    warmth: 0.78,
    intensity: 0.35,
    altVoice: 'deep',
    sungWindows: [{ start: 150.28, end: 152.5, syllables: 'u so mi ta i de sho', altVoice: 'deep' }],
  },
  {
    id: 'pc2-3',
    startSec: 153.15,
    endSec: 159.75,
    japanese: 'あなたが好きなの 汚いあなたが',
    romaji: 'anata ga suki nano kitanai anata ga',
    portuguese: 'Eu amo você, mesmo com todas as suas imperfeições',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'heart',
    warmth: 0.96,
    intensity: 0.68,
    altVoice: 'high',
    sungWindows: [
      {
        start: 153.25,
        end: 154.4,
        syllables: 'a na ta ga su ki na no',
        altVoice: 'high',
        expressionOverride: 'tender',
      },
      {
        start: 154.9,
        end: 159.35,
        syllables: 'ki ta na i a na ta ga',
        altVoice: 'high',
        expressionOverride: 'sentimental',
        tremor: 0.4,
      },
    ],
  },

  // Chorus 2
  {
    id: 'ch2-1',
    startSec: 159.75,
    endSec: 166.05,
    japanese: '愛して 愛して 愛して 全部あげる',
    romaji: 'aishite aishite aishite zenbu ageru',
    portuguese: 'Me ame, me ame, me ame, eu entrego tudo a você',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'heart',
    warmth: 0.96,
    intensity: 0.78,
    swayAmt: 1.4,
    altVoice: 'deep',
    sungWindows: [
      { start: 159.75, end: 160.85, syllables: 'a i shi te', altVoice: 'deep' },
      { start: 161.1, end: 162.35, syllables: 'a i shi te', altVoice: 'deep' },
      { start: 162.6, end: 163.95, syllables: 'a i shi te', altVoice: 'deep' },
      { start: 164.2, end: 165.75, syllables: 'ze n bu a ge ru', altVoice: 'deep' },
    ],
  },
  {
    id: 'ch2-2',
    startSec: 166.05,
    endSec: 172.05,
    japanese: 'あなたに あなたに 全部背負ってもらうよ',
    romaji: 'anata ni anata ni zenbu seotte morau yo',
    portuguese: 'Para você, só para você carregar tudo o que eu sinto',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'collar',
    warmth: 0.85,
    intensity: 0.84,
    swayAmt: 1.4,
    sungWindows: [
      { start: 166.05, end: 167.0, syllables: 'a na ta' },
      { start: 167.3, end: 171.85, syllables: 'ni a na ta ni ze n bu se o tte mo ra u yo', tremor: 0.8 },
    ],
  },
  {
    id: 'ch2-3',
    startSec: 172.05,
    endSec: 181.3,
    japanese: '足りない あなたが 足りない 離さないよ ah-ah',
    romaji: 'tarinai anata ga tarinai hanasanai yo ah-ah',
    portuguese: 'Não basta, só você me basta, nunca vou te soltar, ah-ah!',
    mode: 'vocals',
    expression: 'scream',
    symbol: 'screamBurst',
    warmth: 0.9,
    intensity: 0.96,
    swayAmt: 1.5,
    sungWindows: [
      {
        start: 172.05,
        end: 177.65,
        syllables: 'ta ri na i a na ta ga ta ri na i ha na sa na i yo',
        expressionOverride: 'desperate',
        tremor: 0.8,
      },
      {
        start: 177.65,
        end: 181.25,
        syllables: 'a a a a',
        visemeOverride: 'scream',
        expressionOverride: 'scream',
        tremor: 1.4,
      },
    ],
  },
  {
    id: 'ch2-4',
    startSec: 181.3,
    endSec: 184.5,
    japanese: 'ごめんなさい',
    romaji: 'gomen nasai',
    portuguese: 'Me perdoe…',
    mode: 'vocals',
    expression: 'crying',
    symbol: 'tears',
    warmth: 0.65,
    intensity: 0.45,
    swayAmt: 0.6,
    sungWindows: [
      {
        start: 181.3,
        end: 183.55,
        syllables: 'go me n na sa i',
        altVoice: 'deep',
      },
    ],
  },

  // Final Chorus
  {
    id: 'ch3-1',
    startSec: 184.5,
    endSec: 191.0,
    japanese: '愛して 愛して 愛して もっともっと',
    romaji: 'aishite aishite aishite motto motto',
    portuguese: 'Me ame, me ame, me ame, cada vez mais',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'heart',
    warmth: 0.96,
    intensity: 0.78,
    swayAmt: 1.4,
    sungWindows: [
      { start: 184.5, end: 185.85, syllables: 'a i shi te' },
      { start: 186.05, end: 187.4, syllables: 'a i shi te' },
      { start: 187.6, end: 188.95, syllables: 'a i shi te' },
      { start: 189.1, end: 190.7, syllables: 'mo tto mo tto' },
    ],
  },
  {
    id: 'ch3-2',
    startSec: 191.0,
    endSec: 197.15,
    japanese: '愛して 愛して 狂おしいほどに',
    romaji: 'aishite aishite kuruoshii hodo ni',
    portuguese: 'Me ame, me ame, com uma paixão que beira a loucura',
    mode: 'vocals',
    expression: 'desperate',
    symbol: 'heart',
    warmth: 0.98,
    intensity: 0.84,
    swayAmt: 1.5,
    altVoice: 'deep',
    sungWindows: [
      { start: 191.0, end: 193.7, syllables: 'a i shi te a i shi te', altVoice: 'deep', tremor: 0.6 },
      { start: 193.85, end: 196.8, syllables: 'ku ru o shi i ho do ni', altVoice: 'deep', tremor: 0.75 },
    ],
  },
  {
    id: 'ch3-3',
    startSec: 197.15,
    endSec: 206.35,
    japanese: '苦しい 離さない 苦しい もっともっと ねえ',
    romaji: 'kurushii hanasanai kurushii motto motto nee',
    portuguese: 'Dói tanto, não vou te soltar, dói tanto… me ame mais, por favor!',
    mode: 'vocals',
    expression: 'scream',
    symbol: 'screamBurst',
    warmth: 0.9,
    intensity: 0.96,
    swayAmt: 1.5,
    sungWindows: [
      {
        start: 197.15,
        end: 202.1,
        syllables: 'ku ru shi i ha na sa na i ku ru shi i',
        expressionOverride: 'desperate',
        tremor: 0.8,
      },
      {
        start: 202.1,
        end: 206.15,
        syllables: 'mo tto mo tto ne e',
        visemeOverride: 'scream',
        expressionOverride: 'scream',
        tremor: 1.35,
      },
    ],
  },
  {
    id: 'ch3-4',
    startSec: 206.35,
    endSec: 211.2,
    japanese: '幸せなの ah, ah',
    romaji: 'shiawasena no ah, ah',
    portuguese: 'Sou tão feliz assim, ah, ah…',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'heart',
    warmth: 0.95,
    intensity: 0.72,
    swayAmt: 1.1,
    sungWindows: [
      {
        start: 206.35,
        end: 207.95,
        syllables: 'shi a wa se na no',
        expressionOverride: 'crying',
        altVoice: 'deep',
      },
      {
        start: 208.05,
        end: 211.15,
        syllables: 'a a',
        visemeOverride: 'scream',
        expressionOverride: 'scream',
        tremor: 1.2,
      },
    ],
  },

  // Final waltz instrumental opening (211.2 -> 219.8, mouth closed)
  {
    id: 'waltz-climax',
    startSec: 211.2,
    endSec: 219.8,
    japanese: '・・・',
    romaji: 'Clímax instrumental · Valsa',
    portuguese: 'Valsa final',
    mode: 'instrumental',
    expression: 'sentimental',
    symbol: 'music',
    warmth: 0.68,
    intensity: 0.45,
  },

  // Final waltz: ONLY the blurred upper copy repeats "aishite" while the main portrait stays closed until 231.7s
  {
    id: 'waltz-echo',
    startSec: 219.8,
    endSec: 231.7,
    japanese: '・・・',
    romaji: 'Valsa final',
    portuguese: 'Valsa final',
    mode: 'vocals',
    expression: 'sentimental',
    symbol: 'heart',
    warmth: 0.85,
    intensity: 0.6,
    swayAmt: 1.1,
    dualScream: true,
    echoLyric: {
      japanese: '愛して 愛して 愛して…',
      romaji: 'aishite aishite aishite…',
      portuguese: 'Me ame, me ame, me ame…',
    },
    sungWindows: [
      {
        start: 219.8,
        end: 221.3,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'desperate',
      },
      {
        start: 221.45,
        end: 222.8,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'desperate',
      },
      {
        start: 222.95,
        end: 224.25,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'desperate',
      },
      {
        start: 224.45,
        end: 225.75,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'desperate',
      },
      {
        start: 225.95,
        end: 227.6,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'desperate',
      },
      {
        start: 227.8,
        end: 229.6,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'crying',
      },
      {
        start: 229.8,
        end: 231.6,
        syllables: 'a i shi te',
        visemeOverride: 'closed',
        dualScream: true,
        echoExpressionOverride: 'crying',
      },
    ],
  },

  // Real singer returns at 231.7s -> second blurred portrait disappears
  {
    id: 'outro-line',
    startSec: 231.7,
    endSec: 238.1,
    japanese: '幸せなの ah',
    romaji: 'shiawasena no ah',
    portuguese: 'Sou tão feliz ao seu lado, ah…',
    mode: 'vocals',
    expression: 'scream',
    symbol: 'heart',
    warmth: 0.95,
    intensity: 0.96,
    swayAmt: 1.4,
    sungWindows: [
      {
        start: 231.7,
        end: 233.55,
        syllables: 'shi a wa se na no',
        expressionOverride: 'desperate',
        altVoice: 'deep',
        tremor: 0.8,
      },
      {
        start: 233.55,
        end: 238.1,
        syllables: 'a a a a',
        visemeOverride: 'scream',
        expressionOverride: 'scream',
        tremor: 1.4,
      },
    ],
  },

  // Outro fade (mouth closed)
  {
    id: 'outro-end',
    startSec: 238.1,
    endSec: 260.0,
    japanese: '・・・',
    romaji: 'Encerramento instrumental',
    portuguese: 'Encerramento',
    mode: 'instrumental',
    expression: 'sentimental',
    symbol: 'tears',
    warmth: 0.65,
    intensity: 0.16,
  },
];

export function selectTimelineForDuration(_durationSec: number): LyricCue[] {
  return AISHITE_TIMELINE;
}

function japaneseSyllableToViseme(syllable: string): MouthViseme {
  const s = syllable.toLowerCase().trim();
  if (!s) return 'parted';
  if (/a/.test(s)) return 'ah';
  if (/o|u/.test(s)) return 'oo';
  if (/i|e/.test(s)) return 'ee';
  if (s === 'n') return 'closed';
  return 'parted';
}

export interface ComputedFrameChoreography {
  cue: LyricCue;
  viseme: MouthViseme;
  isSingingNow: boolean;
  expression: FacialExpression;
  symbol: SongSymbolKind;
  warmth: number;
  intensity: number;
  tiltDeg: number;
  bobY: number;
  voiceRegister: VoiceRegister;
  showEchoPortrait: boolean;
  echoViseme: MouthViseme;
  echoExpression: FacialExpression;
}

export function evaluateSongChoreography(
  timeSec: number,
  durationSec: number,
  isPlaying: boolean,
  audioOverride?: Partial<AudioSpectralTelemetry>
): ComputedFrameChoreography {
  const timeline = selectTimelineForDuration(durationSec);
  const cue =
    timeline.find((c) => timeSec >= c.startSec && timeSec < c.endSec) ??
    timeline[timeline.length - 1];

  if (!isPlaying) {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      expression: timeSec < 0.2 ? 'neutral' : cue.expression,
      symbol: timeSec < 0.2 ? 'none' : cue.symbol,
      warmth: timeSec < 0.2 ? 0 : (cue.warmth ?? 0.45),
      intensity: 0,
      tiltDeg: 0,
      bobY: 0,
      voiceRegister: 'normal',
      showEchoPortrait: false,
      echoViseme: 'closed',
      echoExpression: 'sentimental',
    };
  }

  // Strictly close mouth on instrumental cues
  if (cue.mode !== 'vocals') {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      expression: cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.45,
      intensity: cue.intensity ?? 0.2,
      tiltDeg: Math.sin(timeSec * 1.1) * 0.9,
      bobY: Math.sin(timeSec * 2.0) * 0.9,
      voiceRegister: 'normal',
      showEchoPortrait: false,
      echoViseme: 'closed',
      echoExpression: cue.expression,
    };
  }

  const activeWin = cue.sungWindows?.find((w) => timeSec >= w.start && timeSec <= w.end);

  if (!activeWin) {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      expression: cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.5,
      intensity: cue.intensity ?? 0.25,
      tiltDeg: Math.sin(timeSec * 0.9) * 0.6,
      bobY: Math.sin(timeSec * 1.6) * 0.7,
      voiceRegister: cue.altVoice ?? 'normal',
      showEchoPortrait: Boolean(cue.dualScream),
      echoViseme: cue.dualScream ? 'parted' : 'closed',
      echoExpression: cue.expression,
    };
  }

  const expression = activeWin.expressionOverride ?? cue.expression;
  const syllables = activeWin.syllables.split(/\s+/).filter(Boolean);
  const progress = Math.max(
    0,
    Math.min(0.999, (timeSec - activeWin.start) / Math.max(0.18, activeWin.end - activeWin.start))
  );
  const pos = progress * syllables.length;
  const idx = Math.min(syllables.length - 1, Math.floor(pos));
  const within = pos - idx;
  const syllable = syllables[idx] ?? '';

  let syllableViseme: MouthViseme;
  if (within < 0.12 && /^[mbp]/i.test(syllable)) {
    syllableViseme = 'closed';
  } else if (within > 0.9) {
    syllableViseme = 'parted';
  } else {
    syllableViseme = japaneseSyllableToViseme(syllable);
  }

  let viseme: MouthViseme = activeWin.visemeOverride ?? syllableViseme;

  const liveEnergy = audioOverride?.hasLiveAudioAnalysis
    ? (audioOverride.instantVocalEnergy ?? 0.2)
    : 0.2;
  if (viseme === 'parted' && liveEnergy > 0.34 && !activeWin.visemeOverride) {
    viseme = 'ah';
  }

  const swayBase = cue.swayAmt ?? 1.0;
  const tremor = activeWin.tremor ?? 0;
  const shakeX = tremor > 0 ? Math.sin(timeSec * 36) * tremor * 0.5 : 0;
  const shakeY = tremor > 0 ? Math.cos(timeSec * 31) * tremor * 0.55 : 0;

  const timelineVoice: VoiceRegister = activeWin.altVoice ?? cue.altVoice ?? 'normal';
  const voiceRegister: VoiceRegister =
    timelineVoice !== 'normal'
      ? timelineVoice
      : audioOverride?.hasLiveAudioAnalysis && audioOverride.liveAltVoice
        ? audioOverride.liveAltVoice
        : 'normal';

  const showEchoPortrait = Boolean(activeWin.dualScream || cue.dualScream);
  const echoViseme: MouthViseme = activeWin.echoVisemeOverride ?? syllableViseme;
  const echoExpression: FacialExpression = activeWin.echoExpressionOverride ?? expression;

  return {
    cue,
    viseme,
    isSingingNow: viseme !== 'closed',
    expression,
    symbol: cue.symbol,
    warmth: cue.warmth ?? 0.65,
    intensity: cue.intensity ?? 0.45,
    tiltDeg: Math.sin(timeSec * 1.4) * swayBase + shakeX,
    bobY: Math.sin(timeSec * 2.6) * 1.0 + shakeY,
    voiceRegister,
    showEchoPortrait,
    echoViseme,
    echoExpression,
  };
}
