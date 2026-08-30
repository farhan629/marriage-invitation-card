import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';
import { CalendarService } from '../../core/services/calendar.service';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent {
  private langService = inject(LanguageService);
  private calendarService = inject(CalendarService);

  readonly content = this.langService.content;

  addToGoogleCalendar(): void {
    const url = this.calendarService.getGoogleCalendarUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  downloadIcs(): void {
    this.calendarService.downloadIcsFile();
  }

  scrollToVenue(): void {
    if (typeof document !== 'undefined') {
      const venueEl = document.getElementById('venue');
      if (venueEl) {
        venueEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
