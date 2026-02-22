import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { MastersService, Room, Floor, RoomType } from '../masters.service';

const STATUS_OPTIONS = [
  { value: 'available', label: 'Available' },
  { value: 'occupied', label: 'Occupied' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'cleaning', label: 'Cleaning' }
] as const;

@Component({
  selector: 'app-room',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './room.component.html',
  styleUrl: './room.component.scss'
})
export class RoomComponent implements OnInit {
  rooms: Room[] = [];
  floors: Floor[] = [];
  roomTypes: RoomType[] = [];
  form: FormGroup;
  editingId: number | null = null;
  statusOptions = STATUS_OPTIONS;

  constructor(
    private fb: FormBuilder,
    private masters: MastersService
  ) {
    this.form = this.fb.group({
      roomNumber: ['', Validators.required],
      roomTypeId: [null, Validators.required],
      floorId: [null, Validators.required],
      status: ['available', Validators.required],
      customPrice: [null as number | null],
      notes: [''],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.masters.getRooms().subscribe(rooms => (this.rooms = rooms));
    this.masters.getFloors().subscribe(floors => (this.floors = floors));
    this.masters.getRoomTypes().subscribe(roomTypes => (this.roomTypes = roomTypes));
  }

  getRoomTypeName(id: number): string {
    return this.roomTypes.find(rt => rt.id === id)?.name ?? '-';
  }

  getFloorName(id: number): string {
    return this.floors.find(f => f.id === id)?.floorName ?? '-';
  }

  getRoomTypeBasePrice(id: number): number {
    return this.roomTypes.find(rt => rt.id === id)?.basePrice ?? 0;
  }

  getStatusClass(s: string): string {
    return `badge-${s}`;
  }

  onSubmit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    val.customPrice = val.customPrice ? Number(val.customPrice) : undefined;
    const req =
      this.editingId !== null
        ? this.masters.updateRoom(this.editingId, val)
        : this.masters.addRoom(val);
    req.subscribe({
      next: () => {
        this.editingId = null;
        this.form.reset({
          roomNumber: '',
          roomTypeId: null,
          floorId: null,
          status: 'available',
          customPrice: null,
          notes: '',
          isActive: true
        });
        this.load();
      },
      error: err => alert(err.error?.message || 'Failed to save room')
    });
  }

  onEdit(r: Room) {
    this.editingId = r.id;
    this.form.patchValue({
      roomNumber: r.roomNumber,
      roomTypeId: r.roomTypeId,
      floorId: r.floorId,
      status: r.status,
      customPrice: r.customPrice ?? null,
      notes: r.notes,
      isActive: r.isActive
    });
  }

  onDelete(id: number) {
    if (confirm('Delete this room?')) {
      this.masters.deleteRoom(id).subscribe({
        next: () => {
          if (this.editingId === id) this.editingId = null;
          this.load();
        },
        error: err => alert(err.error?.message || 'Failed to delete room')
      });
    }
  }

  onCancel() {
    this.editingId = null;
    this.form.reset({
      roomNumber: '',
      roomTypeId: null,
      floorId: null,
      status: 'available',
      customPrice: null,
      notes: '',
      isActive: true
    });
  }
}
