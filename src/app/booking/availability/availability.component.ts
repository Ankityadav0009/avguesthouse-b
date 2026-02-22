import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { BookingService } from '../booking.service';

interface RoomWithAvailability {
  id: number;
  room_number: string;
  status: string;
  is_available: boolean;
  room_type?: { name: string };
  floor?: { floor_name: string };
}

@Component({
  selector: 'app-availability',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent],
  templateUrl: './availability.component.html',
  styleUrl: './availability.component.scss'
})
export class AvailabilityComponent implements OnInit {
  rooms: RoomWithAvailability[] = [];
  selectedDate: string = new Date().toISOString().slice(0, 10);

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.load();
  }

  onDateChange() {
    this.load();
  }

  load() {
    this.bookingService.getAvailability(this.selectedDate).subscribe(r => (this.rooms = r));
  }
}
