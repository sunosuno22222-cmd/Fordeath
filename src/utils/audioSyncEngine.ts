export type LiveAltVoice = 'normal' | 'high' | 'deep';

export interface AudioSpectralTelemetry {
  hasLiveAudioAnalysis: boolean;
  bassEnergy: number;
  vocalEnergy: number;
  instantVocalEnergy: number;
  guitarEnergy: number;
  isGuitarDominant: boolean;
  overallLevel: number;
  screamStrain: number;
  liveAltVoice: LiveAltVoice;
  liveDualScream: boolean;
  outputLatencySec: number;
}

const EMPTY_TELEMETRY: AudioSpectralTelemetry = {
  hasLiveAudioAnalysis: false,
  bassEnergy: 0,
  vocalEnergy: 0,
  instantVocalEnergy: 0,
  guitarEnergy: 0,
  isGuitarDominant: false,
  overallLevel: 0,
  screamStrain: 0,
  liveAltVoice: 'normal',
  liveDualScream: false,
  outputLatencySec: 0.045,
};

/**
 * Low-latency Web Audio FFT analyzer calibrated for Ado / Kikuo's "Aishite Aishite Aishite"
 * (male cover): separates chest voice (125-340 Hz), mid vocal formants (350-1150 Hz),
 * high/falsetto alternate voice & screams (1150-2800 Hz), and vocal harshness (2300-4100 Hz).
 */
export class AudioSyncEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private prevVocalEnergy = 0;
  private smoothVocal = 0;
  private smoothBass = 0;
  private smoothStrain = 0;
  private lastSampleMs = -100;
  private lastTelemetry: AudioSpectralTelemetry = EMPTY_TELEMETRY;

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
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.3;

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

  public getOutputLatencySec(): number {
    if (!this.ctx) return 0.045;
    const rawLatency =
      (this.ctx as AudioContext & { outputLatency?: number }).outputLatency ??
      this.ctx.baseLatency ??
      0.045;
    if (!Number.isFinite(rawLatency) || rawLatency <= 0) return 0.045;
    return Math.max(0.02, Math.min(0.12, rawLatency + 0.018));
  }

  public sample(): AudioSpectralTelemetry {
    if (!this.analyser || !this.freqBins || !this.ctx) {
      return EMPTY_TELEMETRY;
    }

    const now = performance.now();
    if (now - this.lastSampleMs < 22) {
      return this.lastTelemetry;
    }
    this.lastSampleMs = now;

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

    const bass = bandAvg(45, 120);
    const lowChest = bandAvg(125, 340);
    const midFormant = bandAvg(350, 1150);
    const highBelt = bandAvg(1150, 2800);
    const harshScream = bandAvg(2300, 4100);

    const instantVocal = Math.min(
      1,
      lowChest * 0.32 + midFormant * 0.44 + highBelt * 0.36
    );
    const vocalTransient = Math.max(0, instantVocal - this.prevVocalEnergy);
    this.prevVocalEnergy = instantVocal;

    this.smoothBass = this.smoothBass * 0.45 + bass * 0.55;
    this.smoothVocal =
      instantVocal > this.smoothVocal
        ? this.smoothVocal * 0.25 + instantVocal * 0.75
        : this.smoothVocal * 0.55 + instantVocal * 0.45;

    const rawStrain = Math.max(
      0,
      Math.min(
        1,
        (highBelt - 0.16) * 2.2 + (harshScream - 0.09) * 3.1 + vocalTransient * 0.65
      )
    );
    this.smoothStrain =
      rawStrain > this.smoothStrain
        ? this.smoothStrain * 0.35 + rawStrain * 0.65
        : this.smoothStrain * 0.72 + rawStrain * 0.28;

    let liveAltVoice: LiveAltVoice = 'normal';
    if (highBelt > 0.26 && highBelt > lowChest * 1.12 && midFormant > 0.14) {
      liveAltVoice = 'high';
    } else if (lowChest > 0.38 && highBelt < 0.19) {
      liveAltVoice = 'deep';
    }

    const liveDualScream =
      lowChest > 0.26 && highBelt > 0.28 && harshScream > 0.13;

    this.lastTelemetry = {
      hasLiveAudioAnalysis: true,
      bassEnergy: this.smoothBass,
      vocalEnergy: Math.min(1, this.smoothVocal + vocalTransient * 0.5),
      instantVocalEnergy: instantVocal,
      guitarEnergy: midFormant * 0.5 + highBelt * 0.5,
      isGuitarDominant: false,
      overallLevel: (this.smoothBass + this.smoothVocal + highBelt) / 3,
      screamStrain: this.smoothStrain,
      liveAltVoice,
      liveDualScream,
      outputLatencySec: this.getOutputLatencySec(),
    };

    return this.lastTelemetry;
  }
}
