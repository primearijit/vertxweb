import { MusicTrack } from '../data/appData';

/**
 * Silent visual-only preview engine.
 * Intentionally emits zero audio — strictly drives visual UI demo timers,
 * lyric choreography previews, and visualizer bar heights.
 */
class SilentPreviewEngine {
  private isPlaying = false;
  private eqGains: number[] = [2, 1, 0, 1.5, 2.5];
  private phase = 0;

  public play(_track: MusicTrack): void {
    this.isPlaying = true;
  }

  public pause(): void {
    this.isPlaying = false;
  }

  public setVolume(_v: number): void {
    // Visual-only slider state; no audio output
  }

  public setEqBand(index: number, db: number): void {
    this.eqGains[index] = db;
  }

  public getEqGains(): number[] {
    return [...this.eqGains];
  }

  public getFrequencyBars(count: number): number[] {
    const mid = (count - 1) / 2;
    if (!this.isPlaying) {
      return Array.from({ length: count }, (_, i) => {
        const dist = Math.abs(i - mid) / Math.max(mid, 1);
        return Math.max(0.14, 0.35 * (1 - dist * 0.65));
      });
    }

    this.phase += 0.38;
    return Array.from({ length: count }, (_, i) => {
      const dist = Math.abs(i - mid) / Math.max(mid, 1);
      const envelope = 1 - dist * 0.55;
      const wave = 0.5 + 0.35 * Math.sin(this.phase + i * 0.6) + 0.15 * Math.cos(this.phase * 1.4 - i * 0.35);
      return Math.max(0.16, Math.min(1, wave * envelope));
    });
  }
}

export const audioEngine = new SilentPreviewEngine();
