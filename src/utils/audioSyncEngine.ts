export interface AudioSpectralTelemetry {
  hasLiveAudioAnalysis: boolean;
  bassEnergy: number;
  vocalEnergy: number;
  guitarEnergy: number;
  isGuitarDominant: boolean;
  overallLevel: number;
}

const EMPTY_TELEMETRY: AudioSpectralTelemetry = {
  hasLiveAudioAnalysis: false,
  bassEnergy: 0,
  vocalEnergy: 0,
  guitarEnergy: 0,
  isGuitarDominant: false,
  overallLevel: 0,
};

/**
 * Real-time Web Audio FFT analyzer that separates Peter Steele's deep baritone vocal cadence
 * (~105-320 Hz fundamental + 750-1900 Hz formants) from distorted electric guitar harmonics
 * (~380-3600 Hz sustained energy) when an audio file (.mp3/.aac/.wav) is loaded.
 */
export class AudioSyncEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private prevVocalEnergy = 0;
  private smoothGuitar = 0;
  private smoothVocal = 0;
  private smoothBass = 0;

  public attachAudioElement(audioEl: HTMLAudioElement): boolean {
    if (this.sourceNode) {
      return true;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.72;

      this.sourceNode = this.ctx.createMediaElementSource(audioEl);
      this.sourceNode.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.freqBins = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
      return true;
    } catch {
      return false;
    }
  }

  public async resumeIfSuspended(): Promise<void> {
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume failure prior to gesture
      }
    }
  }

  public sample(): AudioSpectralTelemetry {
    if (!this.analyser || !this.freqBins || !this.ctx) {
      return EMPTY_TELEMETRY;
    }

    this.analyser.getByteFrequencyData(this.freqBins);
    const nyquist = this.ctx.sampleRate / 2;
    const binHz = nyquist / this.freqBins.length;

    const bandAvg = (lowHz: number, highHz: number): number => {
      const start = Math.max(0, Math.floor(lowHz / binHz));
      const end = Math.min(this.freqBins!.length - 1, Math.ceil(highHz / binHz));
      if (end <= start) return 0;
      let sum = 0;
      for (let i = start; i <= end; i++) {
        sum += this.freqBins![i];
      }
      return sum / ((end - start + 1) * 255);
    };

    const bass = bandAvg(42, 120);
    const baritoneFundamental = bandAvg(115, 310);
    const guitarCrunch = bandAvg(380, 1450);
    const vocalFormant = bandAvg(900, 2100);
    const guitarHarmonics = bandAvg(1600, 3800);

    // Syllable modulation favors transient vocal syllable drops/rises over steady guitar wall
    const rawVocal = baritoneFundamental * 0.55 + vocalFormant * 0.45;
    const rawGuitar = guitarCrunch * 0.55 + guitarHarmonics * 0.45;

    this.smoothBass = this.smoothBass * 0.65 + bass * 0.35;
    this.smoothVocal = this.smoothVocal * 0.55 + rawVocal * 0.45;
    this.smoothGuitar = this.smoothGuitar * 0.68 + rawGuitar * 0.32;

    const vocalTransient = Math.abs(rawVocal - this.prevVocalEnergy);
    this.prevVocalEnergy = rawVocal;

    const effectiveVocal = Math.min(1, this.smoothVocal * 1.1 + vocalTransient * 1.4);
    const isGuitarDominant =
      this.smoothGuitar > 0.19 &&
      (this.smoothGuitar > effectiveVocal * 1.18 || guitarHarmonics > vocalFormant * 1.12);

    return {
      hasLiveAudioAnalysis: true,
      bassEnergy: this.smoothBass,
      vocalEnergy: effectiveVocal,
      guitarEnergy: this.smoothGuitar,
      isGuitarDominant,
      overallLevel: (this.smoothBass + this.smoothVocal + this.smoothGuitar) / 3,
    };
  }
}
