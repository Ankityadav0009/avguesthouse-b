import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import type { UserRole } from '../shared/models/user.model';

export interface UserMaster {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private api: ApiService) {}

  getUsers(): Observable<UserMaster[]> {
    return this.api.get('users').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toUserMaster))
    );
  }

  addUser(data: { name: string; email: string; password: string; role: UserRole }): Observable<UserMaster> {
    return this.api.post('users', data).pipe(map((r: any) => toUserMaster(r)));
  }

  updateUser(id: number, data: Partial<{ name: string; email: string; password: string; role: UserRole }>): Observable<UserMaster> {
    return this.api.put(`users/${id}`, data).pipe(map((r: any) => toUserMaster(r)));
  }

  deleteUser(id: number): Observable<void> {
    return this.api.delete(`users/${id}`).pipe(map(() => undefined));
  }
}

function toUserMaster(r: any): UserMaster {
  return {
    id: r.id,
    name: r.name ?? '',
    email: r.email ?? '',
    role: (r.role ?? 'receptionist') as UserRole,
    createdAt: r.created_at ?? r.createdAt
  };
}
