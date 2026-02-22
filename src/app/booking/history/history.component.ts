import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { BookingService, Booking } from '../booking.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeaderComponent],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent implements OnInit {
  bookings: Booking[] = [];
  filterStatus = '';
  showIdModal = false;
  selectedBooking: Booking | null = null;
  currentImageIndex = 0;
  private storageBase = `${environment.apiUrl}/storage`;

  get idProofCount(): number {
    return this.selectedBooking?.idProofPaths?.length ?? 0;
  }

  get currentPath(): string | null {
    const paths = this.selectedBooking?.idProofPaths ?? [];
    return paths[this.currentImageIndex] ?? null;
  }

  constructor(public bookingService: BookingService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    const params = this.filterStatus ? { status: this.filterStatus } : {};
    this.bookingService.getBookings(params).subscribe(b => (this.bookings = b));
  }

  onFilterChange() {
    this.load();
  }

  getRoomInfo(b: Booking): string {
    return b.room ? `${(b.room as any).room_number} - ${(b.room as any).room_type?.name}` : '-';
  }

  openIdModal(b: Booking) {
    this.selectedBooking = b;
    this.currentImageIndex = 0;
    this.showIdModal = true;
  }

  closeIdModal() {
    this.showIdModal = false;
    this.selectedBooking = null;
    this.currentImageIndex = 0;
  }

  getImageUrl(path: string): string {
    return `${this.storageBase}/${path}`;
  }

  isImage(path: string): boolean {
    const ext = path.split('.').pop()?.toLowerCase() ?? '';
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
  }

  prevImage() {
    if (this.currentImageIndex > 0) this.currentImageIndex--;
  }

  nextImage() {
    if (this.currentImageIndex < this.idProofCount - 1) this.currentImageIndex++;
  }

  onImageError(e: Event) {
    (e.target as HTMLImageElement).style.display = 'none';
  }

  getStatusClass(s: string): string {
    const m: Record<string, string> = {
      pending: 'badge-pending',
      confirmed: 'badge-confirmed',
      checked_in: 'badge-checkedin',
      checked_out: 'badge-checkedout',
      cancelled: 'badge-cancelled'
    };
    return m[s] || '';
  }
}
