import { FacialExpression, MouthViseme } from '../utils/portraitEngine';

export type SongSymbolKind =
  | 'none'
  | 'guitar'
  | 'heart'
  | 'brokenHeart'
  | 'spiral'
  | 'question'
  | 'dog'
  | 'church'
  | 'blood'
  | 'sun'
  | 'warning'
  | 'molecules';

export type PerformanceMode = 'instrumental' | 'vocals' | 'guitar';

export interface LyricCue {
  id: string;
  startSec: number;
  endSec: number;
  english: string;
  portuguese: string;
  mode: PerformanceMode;
  expression: FacialExpression;
  symbol: SongSymbolKind;
  warmth?: number;
  intensity?: number;
  swayAmt?: number;
  sungWindows?: Array<{ start: number; end: number; text: string }>;
}

/**
 * Waveform- and LRCLIB-verified timeline for:
 * Rebzyyx_-_I_m_so_crazy_for_youuu_3_(mp3.pm).mp3 (110.16s / 01:50)
 * Artist/lyric identity customized to "Dog" per user prompt.
 *
 * Verified against stereo mid/RMS PCM scan of /public/audio/rebzyyx_crazy.mp3:
 * - 00:00.00 -> 00:01.40 : Instrumental guitar intro (vocals silent)
 * - 00:01.40 -> 00:13.76 : Chorus 1
 * - 00:13.76 -> 00:25.53 : Quiet breakdown bridge
 * - 00:25.53 -> 00:49.64 : Double Chorus (Chorus 2 & Chorus 3)
 * - 00:49.64 -> 01:13.84 : Fast verse (16 rapid lines)
 * - 01:13.84 -> 01:37.45 : Final Double Chorus (Chorus 4 & Chorus 5)
 * - 01:37.45 -> 01:50.16 : Instrumental guitar outro (vocals silent, mouth closed)
 */
export const SONG_TIMELINE: LyricCue[] = [
  {
    id: 'intro',
    startSec: 0,
    endSec: 1.4,
    english: "Dog — I'm so crazy for youuu </3",
    portuguese: 'Introdução',
    mode: 'guitar',
    expression: 'neutral',
    symbol: 'guitar',
    warmth: 0.15,
    intensity: 0.35,
  },

  // Chorus 1 (00:01.40 -> 00:13.76)
  {
    id: 'c1-1',
    startSec: 1.4,
    endSec: 2.97,
    english: "You're so upset with me",
    portuguese: 'Você está tão chateada comigo',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.4,
    intensity: 0.45,
    sungWindows: [{ start: 1.41, end: 2.93, text: "You're so upset with me" }],
  },
  {
    id: 'c1-2',
    startSec: 2.97,
    endSec: 4.59,
    english: "But I'm so obsessed with you",
    portuguese: 'Mas eu sou tão obcecado por você',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.75,
    intensity: 0.6,
    sungWindows: [{ start: 2.98, end: 4.55, text: "But I'm so obsessed with you" }],
  },
  {
    id: 'c1-3',
    startSec: 4.59,
    endSec: 6.1,
    english: "I'm fucking crazy",
    portuguese: 'Eu sou louco pra caralho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.85,
    swayAmt: 1.5,
    sungWindows: [{ start: 4.6, end: 6.06, text: "I'm fucking crazy" }],
  },
  {
    id: 'c1-4',
    startSec: 6.1,
    endSec: 7.15,
    english: "I don't wanna damage you",
    portuguese: 'Eu não quero te machucar',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.55,
    intensity: 0.4,
    sungWindows: [{ start: 6.11, end: 7.12, text: "I don't wanna damage you" }],
  },
  {
    id: 'c1-5',
    startSec: 7.15,
    endSec: 8.71,
    english: "But don't fucking test me",
    portuguese: 'Mas não me teste, porra',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.9,
    sungWindows: [{ start: 7.16, end: 8.67, text: "But don't fucking test me" }],
  },
  {
    id: 'c1-6',
    startSec: 8.71,
    endSec: 10.45,
    english: 'My mentals unsteady',
    portuguese: 'Minha mente é instavél',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.7,
    swayAmt: 1.4,
    sungWindows: [{ start: 8.72, end: 10.41, text: 'My mentals unsteady' }],
  },
  {
    id: 'c1-7',
    startSec: 10.45,
    endSec: 12.05,
    english: 'Gonna kill myself',
    portuguese: 'Eu vou me matar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'brokenHeart',
    intensity: 0.85,
    sungWindows: [{ start: 10.46, end: 12.01, text: 'Gonna kill myself' }],
  },
  {
    id: 'c1-8',
    startSec: 12.05,
    endSec: 13.76,
    english: 'Yeah, just like Dog',
    portuguese: 'Sim, tipo o Dog',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'dog',
    warmth: 0.65,
    intensity: 0.6,
    sungWindows: [{ start: 12.06, end: 13.7, text: 'Yeah, just like Dog' }],
  },

  // Breakdown Bridge (00:13.76 -> 00:25.53)
  {
    id: 'br-1',
    startSec: 13.76,
    endSec: 16.5,
    english: "Wait, I'm Dog",
    portuguese: 'Calma, eu sou o Dog',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'dog',
    warmth: 0.45,
    intensity: 0.25,
    swayAmt: 0.7,
    sungWindows: [{ start: 13.78, end: 15.5, text: "Wait, I'm Dog" }],
  },
  {
    id: 'br-2',
    startSec: 16.5,
    endSec: 18.38,
    english: 'Where am I?',
    portuguese: 'Onde eu estou?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'question',
    warmth: 0.35,
    intensity: 0.2,
    swayAmt: 0.8,
    sungWindows: [{ start: 16.52, end: 17.95, text: 'Where am I' }],
  },
  {
    id: 'br-3',
    startSec: 18.38,
    endSec: 20.73,
    english: 'What the fuck going on?',
    portuguese: 'Que porra tá acontecendo?',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'question',
    intensity: 0.55,
    swayAmt: 1.0,
    sungWindows: [{ start: 18.4, end: 20.25, text: 'What the fuck going on' }],
  },
  {
    id: 'br-4',
    startSec: 20.73,
    endSec: 23.2,
    english: "I don't know where I am",
    portuguese: 'Eu não sei onde estou',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'question',
    warmth: 0.45,
    intensity: 0.3,
    sungWindows: [{ start: 20.75, end: 22.65, text: "I don't know where I am" }],
  },
  {
    id: 'br-5',
    startSec: 23.2,
    endSec: 25.53,
    english: "But I'm so in love with you",
    portuguese: 'Mas eu tô tão apaixonado por você',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'heart',
    warmth: 0.95,
    intensity: 0.45,
    sungWindows: [{ start: 23.22, end: 25.45, text: "But I'm so in love with you" }],
  },

  // Chorus 2 (00:25.53 -> 00:37.67)
  {
    id: 'c2-1',
    startSec: 25.53,
    endSec: 27.05,
    english: "You're so upset with me",
    portuguese: 'Você está tão chateada comigo',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.45,
    intensity: 0.55,
    sungWindows: [{ start: 25.55, end: 27.01, text: "You're so upset with me" }],
  },
  {
    id: 'c2-2',
    startSec: 27.05,
    endSec: 28.6,
    english: "But I'm so obsessed with you",
    portuguese: 'Mas eu sou tão obcecado por você',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.8,
    intensity: 0.7,
    sungWindows: [{ start: 27.07, end: 28.56, text: "But I'm so obsessed with you" }],
  },
  {
    id: 'c2-3',
    startSec: 28.6,
    endSec: 30.1,
    english: "I'm fucking crazy",
    portuguese: 'Eu sou louco pra caralho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.9,
    swayAmt: 1.6,
    sungWindows: [{ start: 28.62, end: 30.06, text: "I'm fucking crazy" }],
  },
  {
    id: 'c2-4',
    startSec: 30.1,
    endSec: 31.3,
    english: "I don't wanna damage you",
    portuguese: 'Eu não quero te machucar',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.55,
    intensity: 0.45,
    sungWindows: [{ start: 30.12, end: 31.26, text: "I don't wanna damage you" }],
  },
  {
    id: 'c2-5',
    startSec: 31.3,
    endSec: 32.9,
    english: "But don't fucking test me",
    portuguese: 'Mas não me teste, porra',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.92,
    sungWindows: [{ start: 31.32, end: 32.86, text: "But don't fucking test me" }],
  },
  {
    id: 'c2-6',
    startSec: 32.9,
    endSec: 34.62,
    english: 'My mentals unsteady',
    portuguese: 'Minha mente é instavél',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.75,
    swayAmt: 1.4,
    sungWindows: [{ start: 32.92, end: 34.58, text: 'My mentals unsteady' }],
  },
  {
    id: 'c2-7',
    startSec: 34.62,
    endSec: 36.12,
    english: 'Gonna kill myself',
    portuguese: 'Eu vou me matar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'brokenHeart',
    intensity: 0.88,
    sungWindows: [{ start: 34.64, end: 36.08, text: 'Gonna kill myself' }],
  },
  {
    id: 'c2-8',
    startSec: 36.12,
    endSec: 37.67,
    english: 'Yeah, just like Dog',
    portuguese: 'Sim, tipo o Dog',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'dog',
    warmth: 0.7,
    intensity: 0.65,
    sungWindows: [{ start: 36.14, end: 37.62, text: 'Yeah, just like Dog' }],
  },

  // Chorus 3 (00:37.67 -> 00:49.64)
  {
    id: 'c3-1',
    startSec: 37.67,
    endSec: 39.18,
    english: "You're so upset with me",
    portuguese: 'Você está tão chateada comigo',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.45,
    intensity: 0.55,
    sungWindows: [{ start: 37.69, end: 39.14, text: "You're so upset with me" }],
  },
  {
    id: 'c3-2',
    startSec: 39.18,
    endSec: 40.7,
    english: "But I'm so obsessed with you",
    portuguese: 'Mas eu sou tão obcecado por você',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.82,
    intensity: 0.72,
    sungWindows: [{ start: 39.2, end: 40.66, text: "But I'm so obsessed with you" }],
  },
  {
    id: 'c3-3',
    startSec: 40.7,
    endSec: 42.18,
    english: "I'm fucking crazy",
    portuguese: 'Eu sou louco pra caralho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.92,
    swayAmt: 1.6,
    sungWindows: [{ start: 40.72, end: 42.14, text: "I'm fucking crazy" }],
  },
  {
    id: 'c3-4',
    startSec: 42.18,
    endSec: 43.38,
    english: "I don't wanna damage you",
    portuguese: 'Eu não quero te machucar',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.55,
    intensity: 0.45,
    sungWindows: [{ start: 42.2, end: 43.34, text: "I don't wanna damage you" }],
  },
  {
    id: 'c3-5',
    startSec: 43.38,
    endSec: 44.95,
    english: "But don't fucking test me",
    portuguese: 'Mas não me teste, porra',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.94,
    sungWindows: [{ start: 43.4, end: 44.91, text: "But don't fucking test me" }],
  },
  {
    id: 'c3-6',
    startSec: 44.95,
    endSec: 46.58,
    english: 'My mentals unsteady',
    portuguese: 'Minha mente é instavél',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.78,
    swayAmt: 1.4,
    sungWindows: [{ start: 44.97, end: 46.54, text: 'My mentals unsteady' }],
  },
  {
    id: 'c3-7',
    startSec: 46.58,
    endSec: 48.1,
    english: 'Gonna kill myself',
    portuguese: 'Eu vou me matar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'brokenHeart',
    intensity: 0.9,
    sungWindows: [{ start: 46.6, end: 48.06, text: 'Gonna kill myself' }],
  },
  {
    id: 'c3-8',
    startSec: 48.1,
    endSec: 49.64,
    english: 'Yeah, just like Dog',
    portuguese: 'Sim, tipo o Dog',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'dog',
    warmth: 0.72,
    intensity: 0.65,
    sungWindows: [{ start: 48.12, end: 49.59, text: 'Yeah, just like Dog' }],
  },

  // Fast Verse (00:49.64 -> 01:13.84)
  {
    id: 'v-1',
    startSec: 49.64,
    endSec: 51.12,
    english: 'Fucked up head and BPD',
    portuguese: 'Cabeça fodida e Borderline',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.85,
    sungWindows: [{ start: 49.66, end: 51.08, text: 'Fucked up head and BPD' }],
  },
  {
    id: 'v-2',
    startSec: 51.12,
    endSec: 52.62,
    english: 'Girl, I know you wanted me',
    portuguese: 'Gata, eu sei que você me queria',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.8,
    intensity: 0.6,
    sungWindows: [{ start: 51.14, end: 52.58, text: 'Girl, I know you wanted me' }],
  },
  {
    id: 'v-3',
    startSec: 52.62,
    endSec: 54.08,
    english: 'Wanna see me in the dirt',
    portuguese: 'Quer me ver na sujeira',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.75,
    sungWindows: [{ start: 52.64, end: 54.04, text: 'Wanna see me in the dirt' }],
  },
  {
    id: 'v-4',
    startSec: 54.08,
    endSec: 55.57,
    english: 'Wanna see me in a skirt',
    portuguese: 'Quer me ver em uma saia',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.75,
    intensity: 0.55,
    sungWindows: [{ start: 54.1, end: 55.53, text: 'Wanna see me in a skirt' }],
  },
  {
    id: 'v-5',
    startSec: 55.57,
    endSec: 57.14,
    english: 'I wanna be cute like you',
    portuguese: 'Eu quero ser fofo como você',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'heart',
    warmth: 0.88,
    intensity: 0.5,
    sungWindows: [{ start: 55.59, end: 57.1, text: 'I wanna be cute like you' }],
  },
  {
    id: 'v-6',
    startSec: 57.14,
    endSec: 58.56,
    english: 'Let me feel your molecules',
    portuguese: 'Me deixe sentir suas moléculas',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'molecules',
    warmth: 0.85,
    intensity: 0.55,
    sungWindows: [{ start: 57.16, end: 58.52, text: 'Let me feel your molecules' }],
  },
  {
    id: 'v-7',
    startSec: 58.56,
    endSec: 60.05,
    english: 'Fuck me hard inside the church',
    portuguese: 'Me foda com força dentro da igreja',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'church',
    intensity: 0.92,
    sungWindows: [{ start: 58.58, end: 60.01, text: 'Fuck me hard inside the church' }],
  },
  {
    id: 'v-8',
    startSec: 60.05,
    endSec: 61.74,
    english: "Then I'll show you my cute skirt",
    portuguese: 'E então e eu te mostro minha saia fofa',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.82,
    intensity: 0.55,
    sungWindows: [{ start: 60.07, end: 61.7, text: "Then I'll show you my cute skirt" }],
  },
  {
    id: 'v-9',
    startSec: 61.74,
    endSec: 63.2,
    english: 'Girl, you make me so warm',
    portuguese: 'Gata, você me dá tesão',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'molecules',
    warmth: 0.95,
    intensity: 0.65,
    sungWindows: [{ start: 61.76, end: 63.16, text: 'Girl, you make me so warm' }],
  },
  {
    id: 'v-10',
    startSec: 63.2,
    endSec: 64.56,
    english: "Without you, I'm so bored",
    portuguese: 'Sem você, fico entediado',
    mode: 'vocals',
    expression: 'neutral',
    symbol: 'brokenHeart',
    warmth: 0.3,
    intensity: 0.35,
    sungWindows: [{ start: 63.22, end: 64.52, text: "Without you, I'm so bored" }],
  },
  {
    id: 'v-11',
    startSec: 64.56,
    endSec: 66.11,
    english: 'Your voice is stuck inside my head',
    portuguese: 'Sua voz está presa em minha cabeça',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.72,
    sungWindows: [{ start: 64.58, end: 66.07, text: 'Your voice is stuck inside my head' }],
  },
  {
    id: 'v-12',
    startSec: 66.11,
    endSec: 67.78,
    english: "My blood spilled, it's really red",
    portuguese: 'Meu sangue vazado, é bem vermelho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'blood',
    intensity: 0.88,
    sungWindows: [{ start: 66.13, end: 67.74, text: "My blood spilled, it's really red" }],
  },
  {
    id: 'v-13',
    startSec: 67.78,
    endSec: 69.13,
    english: 'Come right here and lick it up',
    portuguese: 'Venha aqui e lamba isso',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'blood',
    intensity: 0.9,
    sungWindows: [{ start: 67.8, end: 69.09, text: 'Come right here and lick it up' }],
  },
  {
    id: 'v-14',
    startSec: 69.13,
    endSec: 70.89,
    english: 'Kiss my neck and fuck me up',
    portuguese: 'Beije meu pescoço e me foda',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'heart',
    warmth: 0.9,
    intensity: 0.8,
    sungWindows: [{ start: 69.15, end: 70.85, text: 'Kiss my neck and fuck me up' }],
  },
  {
    id: 'v-15',
    startSec: 70.89,
    endSec: 72.21,
    english: "Fuck me till the Sun's up",
    portuguese: 'Me foda até o Sol nascer',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'sun',
    warmth: 0.85,
    intensity: 0.88,
    sungWindows: [{ start: 70.91, end: 72.17, text: "Fuck me till the Sun's up" }],
  },
  {
    id: 'v-16',
    startSec: 72.21,
    endSec: 73.84,
    english: 'Fuck me till I throw up',
    portuguese: 'Me foda até eu vomitar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.96,
    sungWindows: [{ start: 72.23, end: 73.8, text: 'Fuck me till I throw up' }],
  },

  // Chorus 4 (01:13.84 -> 01:25.77)
  {
    id: 'c4-1',
    startSec: 73.84,
    endSec: 75.34,
    english: "You're so upset with me",
    portuguese: 'Você está tão chateada comigo',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.45,
    intensity: 0.6,
    sungWindows: [{ start: 73.86, end: 75.3, text: "You're so upset with me" }],
  },
  {
    id: 'c4-2',
    startSec: 75.34,
    endSec: 76.86,
    english: "But I'm so obsessed with you",
    portuguese: 'Mas eu sou tão obcecado por você',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.85,
    intensity: 0.78,
    sungWindows: [{ start: 75.36, end: 76.82, text: "But I'm so obsessed with you" }],
  },
  {
    id: 'c4-3',
    startSec: 76.86,
    endSec: 78.32,
    english: "I'm fucking crazy",
    portuguese: 'Eu sou louco pra caralho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.94,
    swayAmt: 1.6,
    sungWindows: [{ start: 76.88, end: 78.28, text: "I'm fucking crazy" }],
  },
  {
    id: 'c4-4',
    startSec: 78.32,
    endSec: 79.52,
    english: "I don't wanna damage you",
    portuguese: 'Eu não quero te machucar',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.55,
    intensity: 0.48,
    sungWindows: [{ start: 78.34, end: 79.48, text: "I don't wanna damage you" }],
  },
  {
    id: 'c4-5',
    startSec: 79.52,
    endSec: 81.1,
    english: "But don't fucking test me",
    portuguese: 'Mas não me teste, porra',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.95,
    sungWindows: [{ start: 79.54, end: 81.06, text: "But don't fucking test me" }],
  },
  {
    id: 'c4-6',
    startSec: 81.1,
    endSec: 82.81,
    english: 'My mentals unsteady',
    portuguese: 'Minha mente é instavél',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.8,
    swayAmt: 1.4,
    sungWindows: [{ start: 81.12, end: 82.77, text: 'My mentals unsteady' }],
  },
  {
    id: 'c4-7',
    startSec: 82.81,
    endSec: 84.28,
    english: 'Gonna kill myself',
    portuguese: 'Eu vou me matar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'brokenHeart',
    intensity: 0.92,
    sungWindows: [{ start: 82.83, end: 84.24, text: 'Gonna kill myself' }],
  },
  {
    id: 'c4-8',
    startSec: 84.28,
    endSec: 85.77,
    english: 'Yeah, just like Dog',
    portuguese: 'Sim, tipo o Dog',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'dog',
    warmth: 0.72,
    intensity: 0.68,
    sungWindows: [{ start: 84.3, end: 85.72, text: 'Yeah, just like Dog' }],
  },

  // Chorus 5 (01:25.77 -> 01:37.45)
  {
    id: 'c5-1',
    startSec: 85.77,
    endSec: 87.25,
    english: "You're so upset with me",
    portuguese: 'Você está tão chateada comigo',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.48,
    intensity: 0.62,
    sungWindows: [{ start: 85.79, end: 87.21, text: "You're so upset with me" }],
  },
  {
    id: 'c5-2',
    startSec: 87.25,
    endSec: 88.78,
    english: "But I'm so obsessed with you",
    portuguese: 'Mas eu sou tão obcecado por você',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.88,
    intensity: 0.8,
    sungWindows: [{ start: 87.27, end: 88.74, text: "But I'm so obsessed with you" }],
  },
  {
    id: 'c5-3',
    startSec: 88.78,
    endSec: 90.24,
    english: "I'm fucking crazy",
    portuguese: 'Eu sou louco pra caralho',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'spiral',
    intensity: 0.95,
    swayAmt: 1.6,
    sungWindows: [{ start: 88.8, end: 90.2, text: "I'm fucking crazy" }],
  },
  {
    id: 'c5-4',
    startSec: 90.24,
    endSec: 91.45,
    english: "I don't wanna damage you",
    portuguese: 'Eu não quero te machucar',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'brokenHeart',
    warmth: 0.58,
    intensity: 0.5,
    sungWindows: [{ start: 90.26, end: 91.41, text: "I don't wanna damage you" }],
  },
  {
    id: 'c5-5',
    startSec: 91.45,
    endSec: 93.08,
    english: "But don't fucking test me",
    portuguese: 'Mas não me teste, porra',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'warning',
    intensity: 0.96,
    sungWindows: [{ start: 91.47, end: 93.04, text: "But don't fucking test me" }],
  },
  {
    id: 'c5-6',
    startSec: 93.08,
    endSec: 94.89,
    english: 'My mentals unsteady',
    portuguese: 'Minha mente é instavél',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'spiral',
    intensity: 0.82,
    swayAmt: 1.4,
    sungWindows: [{ start: 93.1, end: 94.85, text: 'My mentals unsteady' }],
  },
  {
    id: 'c5-7',
    startSec: 94.89,
    endSec: 96.18,
    english: 'Gonna kill myself',
    portuguese: 'Eu vou me matar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'brokenHeart',
    intensity: 0.94,
    sungWindows: [{ start: 94.91, end: 96.14, text: 'Gonna kill myself' }],
  },
  {
    id: 'c5-8',
    startSec: 96.18,
    endSec: 97.45,
    english: 'Yeah, just like Dog',
    portuguese: 'Sim, tipo o Dog',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'dog',
    warmth: 0.85,
    intensity: 0.7,
    sungWindows: [{ start: 96.2, end: 97.4, text: 'Yeah, just like Dog' }],
  },

  // Instrumental Outro (01:37.45 -> 01:50.16): vocals stop completely, full guitar animates
  {
    id: 'outro-guitar',
    startSec: 97.45,
    endSec: 112.0,
    english: "Instrumental outro — I'm so crazy for youuu </3",
    portuguese: 'Guitarra final',
    mode: 'guitar',
    expression: 'tender',
    symbol: 'guitar',
    warmth: 0.6,
    intensity: 0.72,
  },
];

export function selectTimelineForDuration(_durationSec: number): LyricCue[] {
  return SONG_TIMELINE;
}

function charClusterToViseme(token: string): MouthViseme {
  const w = token.toLowerCase().replace(/[^a-z']/g, '');
  if (!w) return 'parted';
  if (/^(you|you're|to|too|dog|so|no|know|go|going|throw|show|molecules|bored|warm|love|on|come|your)$/.test(w)) {
    return 'oo';
  }
  if (/oo|ou|ow|or|aw|oh|o$/.test(w)) {
    return 'oo';
  }
  if (/^(me|see|feel|girl|really|bpd|test|unsteady|crazy|dead|red|head|dirt|skirt|church|neck|here|in|it|lick|till|with|inside|spilled)$/.test(w)) {
    return 'ee';
  }
  if (/ee|ea|ey|ie|i$|y$/.test(w)) {
    return 'ee';
  }
  if (/^(i|i'm|i'll|am|are|heart|dark|hard|upset|obsessed|damage|wanna|gonna|kill|myself|yeah|just|like|wait|where|what|fuck|fucking|fucked|up|and|wanted|cute|then|without|voice|stuck|blood|right|sun's)$/.test(w)) {
    return 'ah';
  }
  if (/a|ah|ar|u/.test(w)) {
    return 'ah';
  }
  return 'parted';
}

export interface ComputedFrameChoreography {
  cue: LyricCue;
  viseme: MouthViseme;
  isSingingNow: boolean;
  isGuitarMoment: boolean;
  expression: FacialExpression;
  symbol: SongSymbolKind;
  warmth: number;
  intensity: number;
  tiltDeg: number;
  bobY: number;
}

export function evaluateSongChoreography(
  timeSec: number,
  durationSec: number,
  isPlaying: boolean,
  audioOverride?: {
    hasLiveAudioAnalysis: boolean;
    vocalEnergy: number;
    guitarEnergy: number;
    isGuitarDominant: boolean;
  }
): ComputedFrameChoreography {
  const timeline = selectTimelineForDuration(durationSec);
  const cue =
    timeline.find((c) => timeSec >= c.startSec && timeSec < c.endSec) ??
    timeline[timeline.length - 1];

  if (!isPlaying && timeSec < 0.2) {
    return {
      cue: timeline[0],
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: false,
      expression: 'neutral',
      symbol: 'none',
      warmth: 0,
      intensity: 0,
      tiltDeg: 0,
      bobY: 0,
    };
  }

  // Strictly close mouth and show animated guitar on instrumental intro/outro
  if (cue.mode !== 'vocals') {
    const liveBoost = audioOverride?.hasLiveAudioAnalysis ? audioOverride.guitarEnergy * 1.25 : 0;
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: true,
      expression: cue.expression,
      symbol: 'guitar',
      warmth: cue.warmth ?? 0.35,
      intensity: Math.max(cue.intensity ?? 0.65, liveBoost),
      tiltDeg: Math.sin(timeSec * 1.6) * 1.15,
      bobY: Math.sin(timeSec * 3.1) * 1.35,
    };
  }

  const activeWin = cue.sungWindows?.find((w) => timeSec >= w.start && timeSec <= w.end);

  if (!activeWin) {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: false,
      expression: cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.45,
      intensity: cue.intensity ?? 0.3,
      tiltDeg: Math.sin(timeSec * 1.0) * 0.65,
      bobY: Math.sin(timeSec * 1.8) * 0.85,
    };
  }

  // If live audio detects silence inside a vocal window, keep mouth closed
  if (audioOverride?.hasLiveAudioAnalysis && audioOverride.vocalEnergy < 0.01) {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: false,
      expression: cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.45,
      intensity: cue.intensity ?? 0.3,
      tiltDeg: Math.sin(timeSec * 0.9) * 0.5,
      bobY: 0,
    };
  }

  const words = activeWin.text.split(/\s+/).filter(Boolean);
  const progress = Math.max(
    0,
    Math.min(0.999, (timeSec - activeWin.start) / Math.max(0.22, activeWin.end - activeWin.start))
  );
  const wordPos = progress * words.length;
  const wordIndex = Math.min(words.length - 1, Math.floor(wordPos));
  const withinWord = wordPos - wordIndex;
  const word = words[wordIndex] ?? '';

  let viseme: MouthViseme;
  if (withinWord < 0.12 && /^[mbp]/i.test(word)) {
    viseme = 'closed';
  } else if (withinWord > 0.88) {
    viseme = 'parted';
  } else {
    viseme = charClusterToViseme(word);
  }

  const swayBase = cue.swayAmt ?? 1.05;
  return {
    cue,
    viseme,
    isSingingNow: true,
    isGuitarMoment: false,
    expression: cue.expression,
    symbol: cue.symbol,
    warmth: cue.warmth ?? 0.55,
    intensity: cue.intensity ?? 0.5,
    tiltDeg: Math.sin(timeSec * 1.55) * swayBase,
    bobY: Math.sin(timeSec * 3.0) * 1.15,
  };
}
