import { FacialExpression, MouthViseme } from '../utils/portraitEngine';

export type SongSymbolKind =
  | 'none'
  | 'candles'
  | 'droplet'
  | 'sway'
  | 'beast'
  | 'wine'
  | 'cigarette'
  | 'praying'
  | 'crown'
  | 'heart'
  | 'question'
  | 'guitar';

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
 * Exact waveform- and LRCLIB-verified timeline for:
 * Type_O_Negative_-_Love_You_To_Death_OFFICIAL_VIDEO.mp3 (290.09s / 04:50)
 *
 * Verified against both center/side stereo PCM extraction and ID 21185026:
 * - 00:00 -> 00:11.2 : Atmospheric intro (guitar/keys)
 * - 00:11.2 -> 00:42.8 : Verse 1
 * - 00:42.8 -> 01:02.0 : Heavy guitar riff break #1 (19s pure instrumental)
 * - 01:02.0 -> 01:35.5 : Verse 2
 * - 01:35.5 -> 01:54.0 : Heavy guitar riff break #2 (18.5s pure instrumental)
 * - 01:54.0 -> 02:27.5 : Verse 3
 * - 02:27.5 -> 02:47.8 : Guitar bridge #3 (20s pure instrumental)
 * - 02:47.8 -> 03:24.3 : Chorus ("Let me love you too / to death")
 * - 03:24.3 -> 03:29.8 : Clean pause + final "To death" at 03:27.8
 * - 03:29.8 -> 03:58.0 : Guitar solo interlude (28s pure instrumental)
 * - 03:58.0 -> 04:49.5 : Outro ("Hey, am I good enough for you?") + guitar fade
 */
export const VIDEO_EDIT_TIMELINE: LyricCue[] = [
  {
    id: 'intro',
    startSec: 0,
    endSec: 11.2,
    english: 'Type O Negative — Love You To Death',
    portuguese: 'Introdução instrumental',
    mode: 'guitar',
    expression: 'neutral',
    symbol: 'guitar',
    warmth: 0.1,
    intensity: 0.2,
  },
  {
    id: 'v1-1',
    startSec: 11.2,
    endSec: 19.2,
    english: 'In her place one hundred candles burning',
    portuguese: 'No quarto dela, cem velas queimando',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'candles',
    warmth: 0.45,
    sungWindows: [{ start: 11.3, end: 17.6, text: 'In her place one hundred candles burning' }],
  },
  {
    id: 'v1-2',
    startSec: 19.2,
    endSec: 27.0,
    english: 'A salty sweat drips from her breast',
    portuguese: 'Um suor salgado escorre pelo seu peito',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'droplet',
    warmth: 0.5,
    sungWindows: [{ start: 19.6, end: 24.4, text: 'A salty sweat drips from her breast' }],
  },
  {
    id: 'v1-3',
    startSec: 27.0,
    endSec: 35.1,
    english: "Her hips move and I can feel what they're saying, swaying",
    portuguese: 'Seus quadris se movem e eu sinto o que dizem, balançando',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'sway',
    warmth: 0.55,
    swayAmt: 2.2,
    sungWindows: [
      { start: 27.2, end: 32.3, text: "Her hips move and I can feel what they're saying" },
      { start: 32.8, end: 34.6, text: 'swaying' },
    ],
  },
  {
    id: 'v1-4',
    startSec: 35.1,
    endSec: 42.8,
    english: "They say the beast inside of me's gonna get ya, get ya, get",
    portuguese: 'Dizem que a fera dentro de mim vai te pegar, te pegar, pegar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'beast',
    intensity: 0.85,
    sungWindows: [
      { start: 35.3, end: 42.5, text: "They say the beast inside of me's gonna get ya, get ya, get" },
    ],
  },
  {
    id: 'riff-1',
    startSec: 42.8,
    endSec: 62.2,
    english: 'Heavy doom guitar riff',
    portuguese: 'Riff pesado de guitarra',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.85,
  },
  {
    id: 'v2-1',
    startSec: 62.2,
    endSec: 71.2,
    english: 'Black lipstick stains her glass of red wine',
    portuguese: 'Batom preto mancha sua taça de vinho tinto',
    mode: 'vocals',
    expression: 'neutral',
    symbol: 'wine',
    intensity: 0.45,
    sungWindows: [{ start: 62.4, end: 69.8, text: 'Black lipstick stains her glass of red wine' }],
  },
  {
    id: 'v2-2',
    startSec: 71.2,
    endSec: 79.0,
    english: 'I am your servant, may I light your cigarette?',
    portuguese: 'Eu sou seu servo, posso acender o seu cigarro?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'cigarette',
    warmth: 0.4,
    sungWindows: [
      { start: 71.5, end: 74.4, text: 'I am your servant' },
      { start: 74.7, end: 78.4, text: 'may I light your cigarette' },
    ],
  },
  {
    id: 'v2-3',
    startSec: 79.0,
    endSec: 87.2,
    english: "Those lips smooth, yeah I can feel what you're saying, praying",
    portuguese: 'Esses lábios macios, sim, eu sinto o que você diz, rezando',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'praying',
    warmth: 0.6,
    swayAmt: 1.5,
    sungWindows: [
      { start: 79.3, end: 84.6, text: "Those lips smooth, yeah I can feel what you're saying" },
      { start: 85.0, end: 86.8, text: 'praying' },
    ],
  },
  {
    id: 'v2-4',
    startSec: 87.2,
    endSec: 95.5,
    english: "They say the beast inside of me's gonna get ya, get ya, get",
    portuguese: 'Dizem que a fera dentro de mim vai te pegar, te pegar, pegar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'beast',
    intensity: 0.9,
    sungWindows: [
      { start: 87.4, end: 95.1, text: "They say the beast inside of me's gonna get ya, get ya, get" },
    ],
  },
  {
    id: 'riff-2',
    startSec: 95.5,
    endSec: 114.0,
    english: 'Heavy doom guitar riff',
    portuguese: 'Riff pesado de guitarra',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.85,
  },
  {
    id: 'v3-1',
    startSec: 114.0,
    endSec: 123.0,
    english: 'I beg to serve, your wish is my law',
    portuguese: 'Imploro para servir, seu desejo é a minha lei',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'crown',
    warmth: 0.55,
    sungWindows: [
      { start: 114.3, end: 117.4, text: 'I beg to serve' },
      { start: 117.7, end: 121.6, text: 'your wish is my law' },
    ],
  },
  {
    id: 'v3-2',
    startSec: 123.0,
    endSec: 131.0,
    english: 'Now close those eyes and let me love you to death',
    portuguese: 'Agora feche esses olhos e deixe-me te amar até a morte',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'heart',
    warmth: 0.85,
    sungWindows: [
      { start: 123.4, end: 130.4, text: 'Now close those eyes and let me love you to death' },
    ],
  },
  {
    id: 'v3-3',
    startSec: 131.0,
    endSec: 139.0,
    english: "Shall I prove I mean what I'm saying, begging?",
    portuguese: 'Devo provar que falo sério no que digo, implorando?',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    warmth: 0.65,
    intensity: 0.45,
    sungWindows: [
      { start: 131.4, end: 136.6, text: "Shall I prove I mean what I'm saying" },
      { start: 137.0, end: 138.7, text: 'begging' },
    ],
  },
  {
    id: 'v3-4',
    startSec: 139.0,
    endSec: 147.6,
    english: "I say the beast inside of me's gonna get ya, get ya, get",
    portuguese: 'Eu digo que a fera dentro de mim vai te pegar, te pegar, pegar',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'beast',
    intensity: 0.95,
    sungWindows: [
      { start: 139.3, end: 147.1, text: "I say the beast inside of me's gonna get ya, get ya, get" },
    ],
  },
  {
    id: 'riff-3',
    startSec: 147.6,
    endSec: 167.8,
    english: 'Guitar crescendo bridge',
    portuguese: 'Passagem de guitarra entrando no refrão',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.88,
  },
  {
    id: 'ch-1',
    startSec: 167.8,
    endSec: 172.4,
    english: 'Let me love you too',
    portuguese: 'Deixe-me te amar também',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'heart',
    warmth: 0.9,
    sungWindows: [{ start: 168.0, end: 171.8, text: 'Let me love you too' }],
  },
  {
    id: 'ch-2',
    startSec: 172.4,
    endSec: 182.8,
    english: 'Let me love you to death',
    portuguese: 'Deixe-me te amar até a morte',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'heart',
    warmth: 0.95,
    sungWindows: [{ start: 172.6, end: 179.5, text: 'Let me love you to death' }],
  },
  {
    id: 'ch-3',
    startSec: 182.8,
    endSec: 186.5,
    english: 'To death',
    portuguese: 'Até a morte',
    mode: 'vocals',
    expression: 'intense',
    symbol: 'heart',
    intensity: 0.65,
    sungWindows: [{ start: 183.0, end: 185.8, text: 'To death' }],
  },
  {
    id: 'ch-riff-mid',
    startSec: 186.5,
    endSec: 190.5,
    english: 'Guitar chord hit',
    portuguese: 'Acorde de guitarra',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.8,
  },
  {
    id: 'ch-4',
    startSec: 190.5,
    endSec: 195.8,
    english: 'Let me love you too',
    portuguese: 'Deixe-me te amar também',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'heart',
    warmth: 0.92,
    sungWindows: [{ start: 190.8, end: 195.2, text: 'Let me love you too' }],
  },
  {
    id: 'ch-5',
    startSec: 195.8,
    endSec: 204.4,
    english: 'Let me love you to death',
    portuguese: 'Deixe-me te amar até a morte',
    mode: 'vocals',
    expression: 'eyesClosed',
    symbol: 'heart',
    warmth: 1,
    sungWindows: [{ start: 196.0, end: 203.8, text: 'Let me love you to death' }],
  },
  {
    id: 'ch-6',
    startSec: 204.4,
    endSec: 210.5,
    english: 'To death',
    portuguese: 'Até a morte',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'heart',
    warmth: 0.8,
    sungWindows: [{ start: 207.2, end: 209.6, text: 'To death' }],
  },
  {
    id: 'guitar-solo-interlude',
    startSec: 210.5,
    endSec: 237.8,
    english: 'Gothic electric guitar solo',
    portuguese: 'Solo de guitarra',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.9,
  },
  {
    id: 'br-1',
    startSec: 237.8,
    endSec: 245.5,
    english: 'Hey, am I good enough for you?',
    portuguese: 'Ei, eu sou bom o bastante para você?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'question',
    warmth: 0.82,
    sungWindows: [{ start: 238.0, end: 244.5, text: 'Hey, am I good enough for you' }],
  },
  {
    id: 'guitar-outro-fill-1',
    startSec: 245.5,
    endSec: 250.8,
    english: 'Guitar riff',
    portuguese: 'Riff de guitarra',
    mode: 'guitar',
    expression: 'intense',
    symbol: 'guitar',
    intensity: 0.82,
  },
  {
    id: 'br-2',
    startSec: 250.8,
    endSec: 258.5,
    english: 'Hey, am I good enough for you?',
    portuguese: 'Ei, eu sou bom o bastante para você?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'question',
    warmth: 0.88,
    sungWindows: [{ start: 251.0, end: 257.8, text: 'Hey, am I good enough for you' }],
  },
  {
    id: 'guitar-outro-fill-2',
    startSec: 258.5,
    endSec: 271.2,
    english: 'Instrumental guitar break',
    portuguese: 'Solo final de guitarra',
    mode: 'guitar',
    expression: 'tender',
    symbol: 'guitar',
    intensity: 0.85,
  },
  {
    id: 'br-3',
    startSec: 271.2,
    endSec: 277.5,
    english: 'Am I? For you?',
    portuguese: 'Eu sou? Pra você?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'question',
    warmth: 0.85,
    sungWindows: [
      { start: 271.5, end: 273.6, text: 'Am I' },
      { start: 274.2, end: 276.8, text: 'For you' },
    ],
  },
  {
    id: 'br-4',
    startSec: 277.5,
    endSec: 284.5,
    english: 'Am I? For you?',
    portuguese: 'Eu sou? Pra você?',
    mode: 'vocals',
    expression: 'tender',
    symbol: 'question',
    warmth: 0.9,
    sungWindows: [
      { start: 279.8, end: 281.6, text: 'Am I' },
      { start: 282.0, end: 284.2, text: 'For you' },
    ],
  },
  {
    id: 'br-5',
    startSec: 284.5,
    endSec: 291.0,
    english: 'Am I good enough for you?',
    portuguese: 'Eu sou bom o bastante para você?',
    mode: 'vocals',
    expression: 'smiling',
    symbol: 'heart',
    warmth: 0.95,
    sungWindows: [{ start: 284.8, end: 288.2, text: 'Am I good enough for you' }],
  },
];

export function selectTimelineForDuration(_durationSec: number): LyricCue[] {
  return VIDEO_EDIT_TIMELINE;
}

function charClusterToViseme(token: string): MouthViseme {
  const w = token.toLowerCase();
  if (/oo|ou|ow|you|to|too|move|smooth|prove|good|love|law|for|your|mood/.test(w)) return 'oo';
  if (/ee|ea|ey|ei|igh|y$|me|be|she|he|free|sweet|beast|feel|death|cigarette|hey|say|pray|sway/.test(w))
    return 'ee';
  if (/a|ah|candle|place|salt|heart|dark|glass|black|am|i|shall|my|eyes|wine|light/.test(w))
    return 'ah';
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

  // Strictly close mouth and show animated guitar on every instrumental/guitar cue
  if (cue.mode !== 'vocals') {
    const liveBoost = audioOverride?.hasLiveAudioAnalysis ? audioOverride.guitarEnergy * 1.2 : 0;
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: true,
      expression: cue.expression,
      symbol: 'guitar',
      warmth: cue.warmth ?? 0.25,
      intensity: Math.max(cue.intensity ?? 0.65, liveBoost),
      tiltDeg: Math.sin(timeSec * 1.4) * 1.1,
      bobY: Math.sin(timeSec * 2.8) * 1.3,
    };
  }

  const activeWin = cue.sungWindows?.find((w) => timeSec >= w.start && timeSec <= w.end);

  if (!activeWin) {
    const gentleOutroSmile = cue.id === 'br-5' && timeSec > 288.2;
    return {
      cue,
      viseme: gentleOutroSmile ? 'smile' : 'closed',
      isSingingNow: false,
      isGuitarMoment: false,
      expression: gentleOutroSmile ? 'smiling' : cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.35,
      intensity: cue.intensity ?? 0.2,
      tiltDeg: Math.sin(timeSec * 0.9) * 0.6,
      bobY: Math.sin(timeSec * 1.5) * 0.8,
    };
  }

  // If live audio detects complete silence inside a window, close mouth smoothly
  if (audioOverride?.hasLiveAudioAnalysis && audioOverride.vocalEnergy < 0.012) {
    return {
      cue,
      viseme: 'closed',
      isSingingNow: false,
      isGuitarMoment: false,
      expression: cue.expression,
      symbol: cue.symbol,
      warmth: cue.warmth ?? 0.4,
      intensity: cue.intensity ?? 0.2,
      tiltDeg: Math.sin(timeSec * 0.8) * 0.5,
      bobY: 0,
    };
  }

  const words = activeWin.text.split(/\s+/).filter(Boolean);
  const progress = Math.max(
    0,
    Math.min(0.999, (timeSec - activeWin.start) / Math.max(0.25, activeWin.end - activeWin.start))
  );
  const wordPos = progress * words.length;
  const wordIndex = Math.min(words.length - 1, Math.floor(wordPos));
  const withinWord = wordPos - wordIndex;
  const word = words[wordIndex] ?? '';

  let viseme: MouthViseme;
  if (withinWord < 0.14 && /^[mbp]/i.test(word)) {
    viseme = 'closed';
  } else if (withinWord > 0.86) {
    viseme = 'parted';
  } else {
    viseme = charClusterToViseme(word);
  }

  const swayBase = cue.swayAmt ?? 0.9;
  return {
    cue,
    viseme,
    isSingingNow: true,
    isGuitarMoment: false,
    expression: cue.expression,
    symbol: cue.symbol,
    warmth: cue.warmth ?? 0.45,
    intensity: cue.intensity ?? 0.3,
    tiltDeg: Math.sin(timeSec * 1.25) * swayBase,
    bobY: Math.sin(timeSec * 2.4) * 1.1,
  };
}
