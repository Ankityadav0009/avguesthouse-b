import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../service/api.service';
import type { UserRole } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  get userName(): string {
    const auth = this.api.getAuth();
    if (auth?.user) {
      const u = auth.user as { name?: string; email?: string };
      return u.name || u.email || '';
    }
    return '';
  }

  get userEmail(): string {
    const auth = this.api.getAuth();
    if (auth?.user) {
      return (auth.user as { email?: string }).email || '';
    }
    return '';
  }

  get userRole(): UserRole {
    const auth = this.api.getAuth();
    if (auth?.user) {
      return ((auth.user as { role?: UserRole }).role as UserRole) || 'receptionist';
    }
    return 'receptionist';
  }

  get isAuthenticated(): boolean {
    return !!this.api.getAuth();
  }

  canAccess(roles: UserRole[]): boolean {
    return roles.includes(this.userRole) || this.userRole === 'admin';
  }

  logout() {
    this.api.logout().subscribe({
      complete: () => {
        this.api.clearAuth();
        this.router.navigate(['/login']);
      },
      error: () => {
        this.api.clearAuth();
        this.router.navigate(['/login']);
      }
    });
  }
}
