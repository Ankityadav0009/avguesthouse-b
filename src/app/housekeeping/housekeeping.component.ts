import { Component } from '@angular/core';
import { PageHeaderComponent } from '../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-housekeeping',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Housekeeping" subtitle="Room status: Dirty, Clean, Occupied. Maintenance requests"></app-page-header>
    <div class="card"><p class="placeholder">Housekeeping - Room cleaning status, maintenance tracking</p></div>
  `,
  styles: [`.card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
  .placeholder { color: #718096; margin: 0; }`]
})
export class HousekeepingComponent {}
