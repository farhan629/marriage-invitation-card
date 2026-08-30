import { Injectable, signal, computed, effect } from '@angular/core';
import { WEDDING_DATA, WeddingContent } from '../data/wedding-content';

export type Language = 'en' | 'ta';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  readonly currentLang = signal<Language>('en');

  readonly content = computed<WeddingContent>(() => {
    return WEDDING_DATA[this.currentLang()];
  });

  constructor() {
    // Sync HTML document title and lang attribute on change
    effect(() => {
      const data = this.content();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = this.currentLang();
        document.title = data.meta.title;
      }
    });
  }

  setLanguage(lang: Language): void {
    this.currentLang.set(lang);
  }

  toggleLanguage(): void {
    this.currentLang.update(prev => (prev === 'en' ? 'ta' : 'en'));
  }

  isTamil(): boolean {
    return this.currentLang() === 'ta';
  }
}
