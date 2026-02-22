import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingService } from '../booking.service';
import { MastersService } from '../../masters/masters.service';
import type { Room, RoomType, Floor } from '../../masters/masters.service';
import { Router } from '@angular/router';

const ID_TYPES = ['Aadhar', 'Passport', 'Voter ID', 'Driving License', 'Other'];

@Component({
  selector: 'app-new-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './new-booking.component.html',
  styleUrl: './new-booking.component.scss'
})
export class NewBookingComponent implements OnInit {
  form: FormGroup;
  rooms: Room[] = [];
  roomTypes: RoomType[] = [];
  floors: Floor[] = [];
  idTypes = ID_TYPES;
  idProofFiles: File[] = [];
  loading = false;
  availableRooms: Room[] = [];

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private masters: MastersService,
    private router: Router
  ) {
    this.form = this.fb.group({
      guestName: ['', Validators.required],
      guestPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{10,15}$/)]],
      guestEmail: [''],
      guestAddress: [''],
      idType: [''],
      idNumber: [''],
      roomId: [null, Validators.required],
      checkInDateTime: ['', Validators.required],
      checkOutDateTime: ['', Validators.required],
      adults: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
      children: [0, [Validators.min(0), Validators.max(10)]],
      roomRate: [null, Validators.required],
      advancePaid: [0],
      notes: ['']
    });
  }

  ngOnInit() {
    this.masters.getRooms().subscribe(r => (this.rooms = r));
    this.masters.getRoomTypes().subscribe(rt => (this.roomTypes = rt));
    this.masters.getFloors().subscribe(f => (this.floors = f));
    this.form.get('roomId')?.valueChanges.subscribe(roomId => {
      const room = this.rooms.find(r => r.id === roomId);
      if (room) {
        const rt = this.roomTypes.find(t => t.id === room.roomTypeId);
        this.form.patchValue({ roomRate: rt ? (room.customPrice ?? rt.basePrice) : null });
      }
    });
  }

  onIdProofChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.idProofFiles = Array.from(input.files);
    }
  }

  removeIdProof(index: number) {
    this.idProofFiles.splice(index, 1);
  }

  getRoomDisplay(r: Room): string {
    const rt = this.roomTypes.find(t => t.id === r.roomTypeId);
    const fl = this.floors.find(f => f.id === r.floorId);
    const price = r.customPrice ?? rt?.basePrice ?? 0;
    return `${r.roomNumber} - ${rt?.name ?? '-'} (${fl?.floorName ?? '-'}) - ₹${price}`;
  }

  splitDateTime(dt: string): { date: string; time: string } {
    if (!dt || !dt.includes('T')) return { date: '', time: '14:00' };
    const [date, time] = dt.split('T');
    return { date, time: (time || '14:00').substring(0, 5) };
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    const val = this.form.value;
    const checkIn = this.splitDateTime(val.checkInDateTime);
    const checkOut = this.splitDateTime(val.checkOutDateTime);
    const formData = new FormData();
    formData.append('guest_name', val.guestName);
    formData.append('guest_phone', val.guestPhone);
    if (val.guestEmail) formData.append('guest_email', val.guestEmail);
    if (val.guestAddress) formData.append('guest_address', val.guestAddress);
    if (val.idType) formData.append('id_type', val.idType);
    if (val.idNumber) formData.append('id_number', val.idNumber);
    formData.append('room_id', val.roomId);
    formData.append('check_in_date', checkIn.date);
    formData.append('check_out_date', checkOut.date);
    formData.append('check_in_time', checkIn.time || '14:00');
    formData.append('check_out_time', checkOut.time || '11:00');
    formData.append('adults', val.adults);
    formData.append('children', val.children);
    formData.append('room_rate', val.roomRate);
    formData.append('advance_paid', val.advancePaid ?? 0);
    if (val.notes) formData.append('notes', val.notes);
    this.idProofFiles.forEach((f, i) => formData.append('id_proofs[]', f));

    this.bookingService.createBooking(formData).subscribe({
      next: () => {
        alert('Booking created successfully!');
        this.router.navigate(['/booking/history']);
      },
      error: err => {
        this.loading = false;
        alert(err.error?.message || JSON.stringify(err.error) || 'Failed to create booking');
      },
      complete: () => (this.loading = false)
    });
  }
}
