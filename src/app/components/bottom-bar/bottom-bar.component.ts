import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';
import { CalendarService } from '../../core/services/calendar.service';
import { ShareService } from '../../core/services/share.service';

@Component({
  selector: 'app-bottom-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bottom-bar.component.html',
  styleUrl: './bottom-bar.component.scss'
})
export class BottomActionBarComponent {
  private langService = inject(LanguageService);
  private calendarService = inject(CalendarService);
  private shareService = inject(ShareService);

  readonly content = this.langService.content;

  scrollToVenue(): void {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('venue');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  addToCalendar(): void {
    this.calendarService.downloadIcsFile();
  }

  share(): void {
    this.shareService.shareInvitation();
  }

  toggleLanguage(): void {
    this.langService.toggleLanguage();
  }
}
