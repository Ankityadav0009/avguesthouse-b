import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { BookingService, Booking } from '../booking.service';

@Component({
  selector: 'app-check-out',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  templateUrl: './check-out.component.html',
  styleUrl: './check-out.component.scss'
})
export class CheckOutComponent implements OnInit {
  bookings: Booking[] = [];
  loading = false;

  constructor(public bookingService: BookingService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.bookingService.getBookings({ status: 'checked_in' }).subscribe(b => (this.bookings = b));
  }

  getRoomInfo(b: Booking): string {
    return b.room ? `${(b.room as any).room_number}` : '-';
  }

  getBalance(b: Booking): number {
    return Math.max(0, b.totalAmount - b.advancePaid);
  }

  checkOut(b: Booking) {
    const balance = this.getBalance(b);
    const msg = balance > 0
      ? `Check-out ${b.guestName}. Outstanding balance: ₹${balance}. Proceed?`
      : `Check-out ${b.guestName}?`;
    if (!confirm(msg)) return;
    this.loading = true;
    this.bookingService.checkOut(b.id).subscribe({
      next: () => {
        alert('Check-out successful!');
        this.load();
      },
      error: err => {
        this.loading = false;
        alert(err.error?.message || 'Check-out failed');
      },
      complete: () => (this.loading = false)
    });
  }
}
