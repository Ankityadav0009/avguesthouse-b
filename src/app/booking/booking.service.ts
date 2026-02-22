import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from '../service/api.service';

export interface Booking {
  id: number;
  bookingNumber: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  guestAddress?: string;
  idType?: string;
  idNumber?: string;
  idProofPaths?: string[];
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  adults: number;
  children: number;
  roomRate: number;
  totalAmount: number;
  advancePaid: number;
  status: string;
  notes?: string;
  room?: any;
  createdAt?: string;
}

function toDateOnly(val: any): string {
  if (!val) return '';
  const s = String(val);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : s;
}

function toBooking(r: any): Booking {
  return {
    id: r.id,
    bookingNumber: r.booking_number ?? r.bookingNumber,
    guestName: r.guest_name ?? r.guestName,
    guestPhone: r.guest_phone ?? r.guestPhone,
    guestEmail: r.guest_email ?? r.guestEmail,
    guestAddress: r.guest_address ?? r.guestAddress,
    idType: r.id_type ?? r.idType,
    idNumber: r.id_number ?? r.idNumber,
    idProofPaths: r.id_proof_paths ?? r.idProofPaths ?? [],
    roomId: r.room_id ?? r.roomId,
    checkInDate: toDateOnly(r.check_in_date ?? r.checkInDate),
    checkOutDate: toDateOnly(r.check_out_date ?? r.checkOutDate),
    checkInTime: r.check_in_time ?? r.checkInTime ?? '14:00',
    checkOutTime: r.check_out_time ?? r.checkOutTime ?? '11:00',
    checkedInAt: r.checked_in_at ?? r.checkedInAt,
    checkedOutAt: r.checked_out_at ?? r.checkedOutAt,
    adults: r.adults ?? 1,
    children: r.children ?? 0,
    roomRate: Number(r.room_rate ?? r.roomRate ?? 0),
    totalAmount: Number(r.total_amount ?? r.totalAmount ?? 0),
    advancePaid: Number(r.advance_paid ?? r.advancePaid ?? 0),
    status: r.status ?? 'pending',
    notes: r.notes,
    room: r.room,
    createdAt: r.created_at ?? r.createdAt
  };
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  constructor(private api: ApiService) {}

  getBookings(params?: { status?: string; from_date?: string; to_date?: string }): Observable<Booking[]> {
    let endpoint = 'bookings';
    if (params && Object.keys(params).length) {
      const q = new URLSearchParams(params as any).toString();
      endpoint += '?' + q;
    }
    return this.api.get(endpoint).pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toBooking))
    );
  }

  getBooking(id: number): Observable<Booking> {
    return this.api.get(`bookings/${id}`).pipe(map((r: any) => toBooking(r)));
  }

  createBooking(formData: FormData): Observable<Booking> {
    return this.api.postFormData('bookings', formData).pipe(map((r: any) => toBooking(r)));
  }

  updateBooking(id: number, data: any): Observable<Booking> {
    return this.api.put(`bookings/${id}`, data).pipe(map((r: any) => toBooking(r)));
  }

  deleteBooking(id: number): Observable<void> {
    return this.api.delete(`bookings/${id}`).pipe(map(() => undefined));
  }

  checkIn(id: number): Observable<Booking> {
    return this.api.post(`bookings/${id}/check-in`, {}).pipe(map((r: any) => toBooking(r)));
  }

  checkOut(id: number): Observable<Booking> {
    return this.api.post(`bookings/${id}/check-out`, {}).pipe(map((r: any) => toBooking(r)));
  }

  getAvailability(date: string): Observable<any[]> {
    return this.api.get(`availability/rooms?date=${date}`);
  }

  formatCheckIn(b: Booking): string {
    if (b.checkedInAt) return b.checkedInAt;
    return (b.checkInDate || '') + 'T' + (b.checkInTime || '14:00') + ':00';
  }

  formatCheckOut(b: Booking): string {
    if (b.checkedOutAt) return b.checkedOutAt;
    return (b.checkOutDate || '') + 'T' + (b.checkOutTime || '11:00') + ':00';
  }

  getOverdueCheckouts(): Observable<Booking[]> {
    return this.api.get('bookings/overdue-checkouts').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toBooking))
    );
  }
}
