import { Injectable, signal, NgZone } from '@angular/core';

export interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalSecondsLeft: number;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CountdownService {
  // Target Nikah date: 29 November 2026 at 10:30 AM IST (Asia/Kolkata UTC+05:30)
  readonly targetDate = new Date('2026-11-29T10:30:00+05:30').getTime();

  readonly countdown = signal<CountdownState>(this.calculateTimeLeft());
  private timerId: any = null;

  constructor(private ngZone: NgZone) {
    this.startTimer();
  }

  private startTimer(): void {
    this.update();
    // Run outside angular zone for optimal performance, update signal inside zone
    this.ngZone.runOutsideAngular(() => {
      this.timerId = setInterval(() => {
        const nextState = this.calculateTimeLeft();
        this.ngZone.run(() => {
          this.countdown.set(nextState);
        });
      }, 1000);
    });
  }

  private update(): void {
    this.countdown.set(this.calculateTimeLeft());
  }

  private calculateTimeLeft(): CountdownState {
    const now = Date.now();
    const difference = this.targetDate - now;

    if (difference <= 0) {
      return {
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
        totalSecondsLeft: 0,
        isCompleted: true
      };
    }

    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      days: days < 10 ? `0${days}` : `${days}`,
      hours: hours < 10 ? `0${hours}` : `${hours}`,
      minutes: minutes < 10 ? `0${minutes}` : `${minutes}`,
      seconds: seconds < 10 ? `0${seconds}` : `${seconds}`,
      totalSecondsLeft: totalSeconds,
      isCompleted: false
    };
  }

  destroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }
}
