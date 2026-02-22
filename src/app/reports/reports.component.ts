import { Component } from '@angular/core';
import { PageHeaderComponent } from '../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Reports" subtitle="Daily check-in/out, Occupancy, Revenue, Pending payments"></app-page-header>
    <div class="card"><p class="placeholder">Reports - Daily Check-in, Check-out, Occupancy, Revenue, Pending Payment</p></div>
  `,
  styles: [`.card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
  .placeholder { color: #718096; margin: 0; }`]
})
export class ReportsComponent {}
