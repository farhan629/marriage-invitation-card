import { Component, AfterViewInit, inject, signal, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from './core/services/language.service';
import { OpeningComponent } from './components/opening/opening.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { InvitationMessageComponent } from './components/invitation-message/invitation-message.component';
import { CoupleComponent } from './components/couple/couple.component';
import { EventDetailsComponent } from './components/event-details/event-details.component';
import { CountdownComponent } from './components/countdown/countdown.component';
import { VenueComponent } from './components/venue/venue.component';
import { TamilInvitationComponent } from './components/tamil-invitation/tamil-invitation.component';
import { DuaComponent } from './components/dua/dua.component';
import { FamilyBlessingsComponent } from './components/family/family.component';
import { FooterComponent } from './components/footer/footer.component';
import { BottomActionBarComponent } from './components/bottom-bar/bottom-bar.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    OpeningComponent,
    NavbarComponent,
    HeroComponent,
    InvitationMessageComponent,
    CoupleComponent,
    EventDetailsComponent,
    CountdownComponent,
    VenueComponent,
    TamilInvitationComponent,
    DuaComponent,
    FamilyBlessingsComponent,
    FooterComponent,
    BottomActionBarComponent,
    ToastComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  private el = inject(ElementRef);
  private langService = inject(LanguageService);

  readonly hasOpened = signal<boolean>(false);

  ngAfterViewInit(): void {
    this.initIntersectionObserver();
  }

  onInvitationOpened(): void {
    this.hasOpened.set(true);
    // Smooth scroll to top of hero
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Re-trigger observer scan for elements
    setTimeout(() => {
      this.initIntersectionObserver();
    }, 100);
  }

  private initIntersectionObserver(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Fallback for environments without IntersectionObserver
      const elements = this.el.nativeElement.querySelectorAll('.animate-fade-up');
      elements.forEach((elem: HTMLElement) => elem.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const elements = this.el.nativeElement.querySelectorAll('.animate-fade-up');
    elements.forEach((elem: HTMLElement) => observer.observe(elem));
  }
}
