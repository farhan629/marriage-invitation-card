import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  private readonly eventDetails = {
    title: 'Nikah Ceremony: Aslam & Sumaiya',
    description: 'With the blessings of Allah, you are cordially invited to the Nikah of Er. I. Mohamed Aslam Bava and Er. A. Sumaiya Munavara.\\n\\nVenue: Raja Prabha Mahal, Gomathipuram, Melamadai, Madurai - 625020\\nTime: 10:30 AM Onwards',
    location: 'Raja Prabha Mahal, Gomathipuram, 5th Main Road, Melamadai, Madurai - 625020',
    // 29 Nov 2026 10:30 AM IST = 2026-11-29T05:00:00Z
    startTimeUtc: '20261129T050000Z',
    // 29 Nov 2026 03:30 PM IST = 2026-11-29T10:00:00Z
    endTimeUtc: '20261129T100000Z'
  };

  /**
   * Generates Google Calendar Add Event URL
   */
  getGoogleCalendarUrl(): string {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: this.eventDetails.title,
      dates: `${this.eventDetails.startTimeUtc}/${this.eventDetails.endTimeUtc}`,
      details: this.eventDetails.description.replace(/\\n/g, '\n'),
      location: this.eventDetails.location
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  /**
   * Generates and triggers download of .ics calendar file for Apple/Outlook/Mobile
   */
  downloadIcsFile(): void {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nikah Invitation//Aslam and Sumaiya//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:nikah-aslam-sumaiya-20261129@wedding.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${this.eventDetails.startTimeUtc}`,
      `DTEND:${this.eventDetails.endTimeUtc}`,
      `SUMMARY:${this.eventDetails.title}`,
      `DESCRIPTION:${this.eventDetails.description}`,
      `LOCATION:${this.eventDetails.location}`,
      'STATUS:CONFIRMED',
      'TRANSP:OPAQUE',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Nikah-Aslam-and-Sumaiya.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(link.href);
  }
}
