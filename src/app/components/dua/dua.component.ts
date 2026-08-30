import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-dua',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dua.component.html',
  styleUrl: './dua.component.scss'
})
export class DuaComponent {
  private langService = inject(LanguageService);
  readonly content = this.langService.content;
}
