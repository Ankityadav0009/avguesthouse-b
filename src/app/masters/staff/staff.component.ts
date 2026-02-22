import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { MastersService, Staff } from '../masters.service';

const DEPARTMENTS = ['Reception', 'Housekeeping', 'Kitchen', 'Management', 'Security', 'Maintenance', 'Front Desk', 'Other'];
const DESIGNATIONS = ['Receptionist', 'Housekeeping Staff', 'Manager', 'Supervisor', 'Chef', 'Security Guard', 'Maintenance Staff', 'Front Desk Agent', 'Other'];

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.scss'
})
export class StaffComponent implements OnInit {
  staffList: Staff[] = [];
  form: FormGroup;
  editingId: number | null = null;
  departments = DEPARTMENTS;
  designations = DESIGNATIONS;

  constructor(
    private fb: FormBuilder,
    private masters: MastersService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      department: [''],
      designation: [''],
      address: [''],
      joinDate: [''],
      salary: [null, Validators.min(0)],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.masters.getStaff().subscribe(list => (this.staffList = list));
  }

  onSubmit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    const req =
      this.editingId !== null
        ? this.masters.updateStaff(this.editingId, val)
        : this.masters.addStaff(val);
    req.subscribe({
      next: () => {
        this.editingId = null;
        this.resetForm();
        this.load();
      },
      error: err => alert(err.error?.message || 'Failed to save staff')
    });
  }

  onEdit(s: Staff) {
    this.editingId = s.id;
    this.form.patchValue({
      name: s.name,
      email: s.email,
      phone: s.phone,
      department: s.department,
      designation: s.designation,
      address: s.address,
      joinDate: s.joinDate || '',
      salary: s.salary,
      isActive: s.isActive
    });
  }

  onDelete(id: number) {
    if (confirm('Delete this staff member?')) {
      this.masters.deleteStaff(id).subscribe({
        next: () => {
          if (this.editingId === id) this.editingId = null;
          this.load();
        },
        error: err => alert(err.error?.message || 'Failed to delete staff')
      });
    }
  }

  onCancel() {
    this.editingId = null;
    this.resetForm();
  }

  private resetForm() {
    this.form.reset({
      name: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      address: '',
      joinDate: '',
      salary: null,
      isActive: true
    });
  }
}
