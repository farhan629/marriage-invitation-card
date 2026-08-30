import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-family-blessings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './family.component.html',
  styleUrl: './family.component.scss'
})
export class FamilyBlessingsComponent {
  private langService = inject(LanguageService);
  readonly content = this.langService.content;
}
