export type UserRole = 'admin' | 'receptionist' | 'manager';

export interface User {
  id: number;
  name: string;
  email: string;
  role?: UserRole;
}
