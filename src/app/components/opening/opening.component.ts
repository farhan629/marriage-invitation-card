import { Component, Output, EventEmitter, inject, HostListener } from '@angular/core';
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
  isOpened = false;
  isDisposed = false;

  // 3D Card Perspective Tilt
  cardRotateX = 0;
  cardRotateY = 0;

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isOpening || this.isDisposed) return;
    const { innerWidth, innerHeight } = window;
    const x = (event.clientX / innerWidth - 0.5) * 16; // -8deg to +8deg
    const y = (event.clientY / innerHeight - 0.5) * -16; // -8deg to +8deg
    this.cardRotateX = y;
    this.cardRotateY = x;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.cardRotateX = 0;
    this.cardRotateY = 0;
  }

  openInvitation(): void {
    if (this.isOpening) return;
    this.isOpening = true;

    // Trigger gentle ambient audio upon user interaction
    this.audioService.play();

    // Trigger 3D Gatefold Card Doors Opening Sequence
    setTimeout(() => {
      this.isOpened = true;
      this.opened.emit();

      // Smooth fadeout of opening overlay after 3D animation finishes
      setTimeout(() => {
        this.isDisposed = true;
      }, 1400);
    }, 600);
  }
}
