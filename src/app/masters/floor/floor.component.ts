import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { MastersService, Floor } from '../masters.service';

@Component({
  selector: 'app-floor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './floor.component.html',
  styleUrl: './floor.component.scss'
})
export class FloorComponent implements OnInit {
  floors: Floor[] = [];
  form: FormGroup;
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private masters: MastersService
  ) {
    this.form = this.fb.group({
      floorNumber: [null, [Validators.required, Validators.min(0)]],
      floorName: ['', Validators.required],
      description: [''],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.masters.getFloors().subscribe(floors => (this.floors = floors));
  }

  onSubmit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    const req =
      this.editingId !== null
        ? this.masters.updateFloor(this.editingId, val)
        : this.masters.addFloor(val);
    req.subscribe({
      next: () => {
        this.editingId = null;
        this.form.reset({ floorNumber: null, floorName: '', description: '', isActive: true });
        this.load();
      },
      error: err => alert(err.error?.message || 'Failed to save floor')
    });
  }

  onEdit(f: Floor) {
    this.editingId = f.id;
    this.form.patchValue({
      floorNumber: f.floorNumber,
      floorName: f.floorName,
      description: f.description,
      isActive: f.isActive
    });
  }

  onDelete(id: number) {
    if (confirm('Delete this floor?')) {
      this.masters.deleteFloor(id).subscribe({
        next: () => {
          if (this.editingId === id) this.editingId = null;
          this.load();
        },
        error: err => alert(err.error?.message || 'Failed to delete floor')
      });
    }
  }

  onCancel() {
    this.editingId = null;
    this.form.reset({ floorNumber: null, floorName: '', description: '', isActive: true });
  }
}
