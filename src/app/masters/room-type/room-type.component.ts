import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { MastersService, RoomType } from '../masters.service';

const BED_TYPES = ['Single', 'Double', 'Queen', 'King', 'Twin', 'Bunk'];

@Component({
  selector: 'app-room-type',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './room-type.component.html',
  styleUrl: './room-type.component.scss'
})
export class RoomTypeComponent implements OnInit {
  roomTypes: RoomType[] = [];
  form: FormGroup;
  editingId: number | null = null;
  bedTypes = BED_TYPES;

  constructor(
    private fb: FormBuilder,
    private masters: MastersService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      code: ['', [Validators.required, Validators.maxLength(10)]],
      basePrice: [null, [Validators.required, Validators.min(0)]],
      maxOccupancy: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
      bedType: ['Single', Validators.required],
      description: [''],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.masters.getRoomTypes().subscribe(roomTypes => (this.roomTypes = roomTypes));
  }

  onSubmit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    const req =
      this.editingId !== null
        ? this.masters.updateRoomType(this.editingId, val)
        : this.masters.addRoomType(val);
    req.subscribe({
      next: () => {
        this.editingId = null;
        this.form.reset({
          name: '',
          code: '',
          basePrice: null,
          maxOccupancy: 1,
          bedType: 'Single',
          description: '',
          isActive: true
        });
        this.load();
      },
      error: err => alert(err.error?.message || 'Failed to save room type')
    });
  }

  onEdit(rt: RoomType) {
    this.editingId = rt.id;
    this.form.patchValue({
      name: rt.name,
      code: rt.code,
      basePrice: rt.basePrice,
      maxOccupancy: rt.maxOccupancy,
      bedType: rt.bedType,
      description: rt.description,
      isActive: rt.isActive
    });
  }

  onDelete(id: number) {
    if (confirm('Delete this room type? Rooms using it may be affected.')) {
      this.masters.deleteRoomType(id).subscribe({
        next: () => {
          if (this.editingId === id) this.editingId = null;
          this.load();
        },
        error: err => alert(err.error?.message || 'Failed to delete room type')
      });
    }
  }

  onCancel() {
    this.editingId = null;
    this.form.reset({
      name: '',
      code: '',
      basePrice: null,
      maxOccupancy: 1,
      bedType: 'Single',
      description: '',
      isActive: true
    });
  }
}
