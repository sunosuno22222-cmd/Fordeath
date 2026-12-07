/**
 * Background romantic music controller playing Rebzyyx - I'm so crazy for youuu <3
 * at a soft background volume with synchronous mobile-safe playback on tap.
 */

class BackgroundMusicController {
  private audioEl: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private targetVolume = 0.14;

  start(): void {
    if (this.isPlaying) return;
    this.isPlaying = true;

    const audio = new Audio('/audio/rebzyyx.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    this.audioEl = audio;

    // Synchronous play() call inside user click gesture for iOS/Android
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.isPlaying = false;
      });
    }

    // Smooth fade-in to low background volume
    let current = 0;
    this.fadeTimer = window.setInterval(() => {
      if (!this.audioEl || this.isMuted) return;
      current = Math.min(this.targetVolume, current + 0.014);
      this.audioEl.volume = current;
      if (current >= this.targetVolume && this.fadeTimer !== null) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 120);
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;

    if (this.audioEl) {
      this.audioEl.volume = this.isMuted ? 0 : this.targetVolume;
      if (!this.isMuted && this.audioEl.paused) {
        void this.audioEl.play();
      }
    }

    return this.isMuted;
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  getMuted(): boolean {
    return this.isMuted;
  }
}

export const backgroundMusic = new BackgroundMusicController();
