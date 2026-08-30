import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';
import { AudioService } from '../../core/services/audio.service';
import { ShareService } from '../../core/services/share.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private langService = inject(LanguageService);
  private audioService = inject(AudioService);
  private shareService = inject(ShareService);

  readonly content = this.langService.content;
  readonly isTamil = () => this.langService.isTamil();
  readonly isMusicPlaying = this.audioService.isPlaying;

  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  toggleLanguage(): void {
    this.langService.toggleLanguage();
  }

  toggleAudio(): void {
    this.audioService.togglePlay();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  scrollTo(sectionId: string): void {
    this.closeMobileMenu();
    if (typeof document !== 'undefined') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  share(): void {
    this.shareService.shareInvitation();
  }
}
