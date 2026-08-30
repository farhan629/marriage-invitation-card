import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-tamil-invitation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tamil-invitation.component.html',
  styleUrl: './tamil-invitation.component.scss'
})
export class TamilInvitationComponent {
  private langService = inject(LanguageService);
  readonly content = this.langService.content;
}
