import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-invitation-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './invitation-message.component.html',
  styleUrl: './invitation-message.component.scss'
})
export class InvitationMessageComponent {
  private langService = inject(LanguageService);
  readonly content = this.langService.content;
}
