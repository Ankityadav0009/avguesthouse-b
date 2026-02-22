import { Component } from '@angular/core';
import { PageHeaderComponent } from '../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Billing" subtitle="Invoice, tax, discount, payment (Cash/Card/UPI), print"></app-page-header>
    <div class="card"><p class="placeholder">Billing - Add services, calculate tax/discount, payment methods</p></div>
  `,
  styles: [`.card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
  .placeholder { color: #718096; margin: 0; }`]
})
export class BillingComponent {}
