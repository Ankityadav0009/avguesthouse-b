import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { BookingService, Booking } from '../booking.service';

@Component({
  selector: 'app-check-in',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  templateUrl: './check-in.component.html',
  styleUrl: './check-in.component.scss'
})
export class CheckInComponent implements OnInit {
  bookings: Booking[] = [];
  loading = false;

  constructor(public bookingService: BookingService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.bookingService.getBookings({ status: 'confirmed' }).subscribe(b => (this.bookings = b));
  }

  getRoomInfo(b: Booking): string {
    return b.room ? `${(b.room as any).room_number} - ${(b.room as any).room_type?.name}` : '-';
  }

  checkIn(b: Booking) {
    if (!confirm(`Check-in ${b.guestName} to room?`)) return;
    this.loading = true;
    this.bookingService.checkIn(b.id).subscribe({
      next: () => {
        alert('Check-in successful!');
        this.load();
      },
      error: err => {
        this.loading = false;
        alert(err.error?.message || 'Check-in failed');
      },
      complete: () => (this.loading = false)
    });
  }
}
