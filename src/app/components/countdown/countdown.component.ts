import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';
import { CountdownService } from '../../core/services/countdown.service';

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './countdown.component.html',
  styleUrl: './countdown.component.scss'
})
export class CountdownComponent {
  private langService = inject(LanguageService);
  private countdownService = inject(CountdownService);

  readonly content = this.langService.content;
  readonly timer = this.countdownService.countdown;
}
