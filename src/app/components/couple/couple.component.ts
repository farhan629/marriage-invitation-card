import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-couple',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './couple.component.html',
  styleUrl: './couple.component.scss'
})
export class CoupleComponent {
  private langService = inject(LanguageService);
  readonly content = this.langService.content;
}
