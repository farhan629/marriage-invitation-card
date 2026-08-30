import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LanguageService } from '../../core/services/language.service';
import { ShareService } from '../../core/services/share.service';

@Component({
  selector: 'app-venue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './venue.component.html',
  styleUrl: './venue.component.scss'
})
export class VenueComponent {
  private langService = inject(LanguageService);
  private shareService = inject(ShareService);
  private sanitizer = inject(DomSanitizer);

  readonly content = this.langService.content;
  readonly mapEmbedUrl: SafeResourceUrl;
  readonly mapsDirectUrl = 'https://maps.google.com/?q=Raja+Praba+Mahal,+Gomathipuram,+Melamadai,+Madurai';

  constructor() {
    const rawUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.0728465835127!2d78.1568089!3d9.927891299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c44d29f3fce1%3A0xc82cff5bdd8418e!2sRaja%20Praba%20Mahal!5e0!3m2!1sen!2sin!4v1788100902605!5m2!1sen!2sin';
    this.mapEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  }

  openGoogleMaps(): void {
    window.open(this.mapsDirectUrl, '_blank', 'noopener,noreferrer');
  }

  copyVenueAddress(): void {
    const addressText = 'Raja Prabha Mahal, Gomathipuram, 5th Main Road, Melamadai, Madurai – 625020';
    this.shareService.copyToClipboard(addressText, this.content().venue.addressCopied);
  }
}
