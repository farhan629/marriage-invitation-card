import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  message: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  readonly toast = signal<ToastMessage | null>(null);
  private timeoutId: any = null;

  show(message: string, icon = '♥', durationMs = 3200): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.toast.set({ message, icon });
    this.timeoutId = setTimeout(() => {
      this.toast.set(null);
    }, durationMs);
  }

  hide(): void {
    this.toast.set(null);
  }
}
