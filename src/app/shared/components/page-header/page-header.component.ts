import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <h1>{{ title }}</h1>
      <p class="subtitle" *ngIf="subtitle">{{ subtitle }}</p>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    h1 { font-size: 24px; font-weight: 700; color: #1a202c; margin: 0 0 4px; }
    .subtitle { font-size: 14px; color: #718096; margin: 0; }
  `]
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
