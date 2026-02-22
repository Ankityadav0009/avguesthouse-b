import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { UserService, UserMaster } from '../../service/user.service';
import type { UserRole } from '../../shared/models/user.model';

const ROLES: UserRole[] = ['admin', 'receptionist', 'manager'];

@Component({
  selector: 'app-user-master',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserMasterComponent implements OnInit {
  users: UserMaster[] = [];
  form: FormGroup;
  editingId: number | null = null;
  roles = ROLES;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      role: ['receptionist', Validators.required]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.userService.getUsers().subscribe(list => (this.users = list));
  }

  get passwordRequired(): boolean {
    return this.editingId === null;
  }

  onSubmit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    if (this.editingId === null && !val.password) {
      alert('Password is required for new user');
      return;
    }
    if (this.editingId !== null && !val.password?.trim()) {
      delete val.password;
    }
    const req =
      this.editingId !== null
        ? this.userService.updateUser(this.editingId, val)
        : this.userService.addUser({
            name: val.name,
            email: val.email,
            password: val.password,
            role: val.role
          });
    req.subscribe({
      next: () => {
        this.editingId = null;
        this.resetForm();
        this.load();
      },
      error: err => alert(err.error?.message || 'Failed to save user')
    });
  }

  onEdit(u: UserMaster) {
    this.editingId = u.id;
    this.form.patchValue({
      name: u.name,
      email: u.email,
      password: '',
      role: u.role
    });
  }

  onDelete(id: number) {
    if (confirm('Delete this user? They will no longer be able to log in.')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          if (this.editingId === id) this.editingId = null;
          this.load();
        },
        error: err => alert(err.error?.message || err.error?.message || 'Failed to delete user')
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
      password: '',
      role: 'receptionist'
    });
  }
}
