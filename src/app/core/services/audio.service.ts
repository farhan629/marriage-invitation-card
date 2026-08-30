import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  readonly isPlaying = signal<boolean>(false);
  readonly isMuted = signal<boolean>(false);

  private audioCtx: AudioContext | null = null;
  private synthTimer: any = null;
  private gainNode: GainNode | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private hasAudioFile = false;

  constructor() {
    this.initAudioElement();
  }

  private initAudioElement(): void {
    if (typeof window !== 'undefined') {
      try {
        this.audioEl = new Audio('/assets/audio/wedding-ambient.mp3');
        this.audioEl.loop = true;
        this.audioEl.volume = 0.4;
        this.audioEl.addEventListener('canplaythrough', () => {
          this.hasAudioFile = true;
        });
      } catch {
        this.hasAudioFile = false;
      }
    }
  }

  togglePlay(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  play(): void {
    if (this.isPlaying()) return;

    if (this.hasAudioFile && this.audioEl) {
      this.audioEl.play().then(() => {
        this.isPlaying.set(true);
      }).catch(() => {
        this.startGentleSynthMusic();
      });
    } else {
      this.startGentleSynthMusic();
    }
  }

  pause(): void {
    this.isPlaying.set(false);
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.stopGentleSynthMusic();
  }

  /**
   * Soothing, soft pentatonic chime/harp sound generator using Web Audio API
   * Generates peaceful ambient backdrop without requiring external mp3 downloads
   */
  private startGentleSynthMusic(): void {
    if (typeof window === 'undefined') return;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextClass();
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.gainNode = this.audioCtx.createGain();
    this.gainNode.gain.setValueAtTime(0.045, this.audioCtx.currentTime); // Very soft ambient volume
    this.gainNode.connect(this.audioCtx.destination);

    this.isPlaying.set(true);

    // Warm, peaceful Islamic pentatonic/oriental scale notes (Frequencies in Hz: C4, D4, F4, G4, A4, C5, D5)
    const scale = [261.63, 293.66, 349.23, 392.00, 440.00, 523.25, 587.33, 698.46];
    let noteIndex = 0;

    const playNextNote = () => {
      if (!this.isPlaying() || !this.audioCtx || !this.gainNode) return;

      const osc = this.audioCtx.createOscillator();
      const noteGain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      // Soft sine & triangle blend
      osc.type = Math.random() > 0.5 ? 'sine' : 'triangle';
      const freq = scale[Math.floor(Math.random() * scale.length)];
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      // Warm low-pass filter for delicate harp/oud resonance
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.audioCtx.currentTime);

      const now = this.audioCtx.currentTime;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.08, now + 0.15);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.gainNode);

      osc.start(now);
      osc.stop(now + 3.0);

      noteIndex++;
      const nextDelay = 800 + Math.random() * 1200; // Natural organic rhythm
      this.synthTimer = setTimeout(playNextNote, nextDelay);
    };

    playNextNote();
  }

  private stopGentleSynthMusic(): void {
    if (this.synthTimer) {
      clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
  }
}
