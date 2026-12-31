/**
 * Gentle, dreamy ambient music-box synthesizer using the Web Audio API.
 * - Zero external audio files or broken links.
 * - Never auto-plays: starts strictly on explicit user interaction.
 * - Soft pentatonic chimes + warm low pad in F major / D minor feel.
 */
class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Dreamy Fmaj9 / Dm9 / Bbmaj7 / C6 arpeggio frequencies (Hz)
  private readonly chords: number[][] = [
    [174.61, 261.63, 329.63, 392.0], // Fmaj9
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [116.54, 233.08, 293.66, 349.23], // Bbmaj7
    [130.81, 196.0, 261.63, 329.63], // C6-ish
  ];

  private readonly melody: (number | null)[] = [
    523.25, 659.25, null, 587.33,
    523.25, null, 440.0, 523.25,
    587.33, 698.46, null, 659.25,
    523.25, null, 392.0, null,
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
  }

  private playChime(freq: number, duration: number, volume: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.14;

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  private playPad(freqs: number[], duration: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 1.2);
      gain.gain.linearRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  private tick = () => {
    if (!this.isPlaying) return;

    const melodyIndex = this.step % this.melody.length;
    if (melodyIndex % 4 === 0) {
      const chordIndex = Math.floor(melodyIndex / 4) % this.chords.length;
      this.playPad(this.chords[chordIndex], 4.2);
    }

    const note = this.melody[melodyIndex];
    if (note) {
      this.playChime(note, 2.4, 0.085);
    }

    this.step += 1;
  };

  public async start() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.9);

    this.tick();
    if (this.intervalId === null) {
      this.intervalId = window.setInterval(this.tick, 950);
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
