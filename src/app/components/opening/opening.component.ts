import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';
import { AudioService } from '../../core/services/audio.service';

@Component({
  selector: 'app-opening',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './opening.component.html',
  styleUrl: './opening.component.scss'
})
export class OpeningComponent {
  @Output() opened = new EventEmitter<void>();

  private langService = inject(LanguageService);
  private audioService = inject(AudioService);

  readonly content = this.langService.content;
  isOpening = false;
  isDisposed = false;

  openInvitation(): void {
    if (this.isOpening) return;
    this.isOpening = true;

    // Trigger gentle ambient audio upon user interaction
    this.audioService.play();

    // Trigger opening transition
    setTimeout(() => {
      this.opened.emit();
      setTimeout(() => {
        this.isDisposed = true;
      }, 950);
    }, 450);
  }
}
