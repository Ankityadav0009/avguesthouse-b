import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'receptionist', label: 'Receptionist' },
    { value: 'manager', label: 'Manager' }
  ];

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['receptionist', [Validators.required]]
  });

  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private api: ApiService
  ) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      const { email, password, role } = this.loginForm.value;
      if (!email || !password) return;

      this.api.login({ email, password }).subscribe({
        next: (res) => {
          const user = { ...res.user, role: role || 'receptionist' };
          this.api.saveAuth(res.token, user);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          if (err.status === 0) {
            this.errorMessage = 'Cannot connect to server. Please check if the API is running.';
          } else if (err.status === 401) {
            this.errorMessage = err.error?.message || 'Invalid email or password.';
          } else {
            this.errorMessage = err.error?.message || 'Login failed. Please try again.';
          }
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
