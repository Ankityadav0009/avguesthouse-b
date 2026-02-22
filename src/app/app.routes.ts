import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'booking/new', loadComponent: () => import('./booking/new-booking/new-booking.component').then(m => m.NewBookingComponent) },
      { path: 'booking/check-in', loadComponent: () => import('./booking/check-in/check-in.component').then(m => m.CheckInComponent) },
      { path: 'booking/check-out', loadComponent: () => import('./booking/check-out/check-out.component').then(m => m.CheckOutComponent) },
      { path: 'booking/availability', loadComponent: () => import('./booking/availability/availability.component').then(m => m.AvailabilityComponent) },
      { path: 'booking/history', loadComponent: () => import('./booking/history/history.component').then(m => m.HistoryComponent) },
      { path: 'billing', loadComponent: () => import('./billing/billing.component').then(m => m.BillingComponent) },
      { path: 'housekeeping', loadComponent: () => import('./housekeeping/housekeeping.component').then(m => m.HousekeepingComponent) },
      { path: 'masters/room-type', loadComponent: () => import('./masters/room-type/room-type.component').then(m => m.RoomTypeComponent) },
      { path: 'masters/room', loadComponent: () => import('./masters/room/room.component').then(m => m.RoomComponent) },
      { path: 'masters/floor', loadComponent: () => import('./masters/floor/floor.component').then(m => m.FloorComponent) },
      { path: 'masters/customer', loadComponent: () => import('./masters/customer/customer.component').then(m => m.CustomerComponent) },
      { path: 'masters/staff', loadComponent: () => import('./masters/staff/staff.component').then(m => m.StaffComponent) },
      { path: 'masters/user', loadComponent: () => import('./masters/user/user.component').then(m => m.UserMasterComponent) },
      { path: 'masters/service', loadComponent: () => import('./masters/service/service.component').then(m => m.ServiceMasterComponent) },
      { path: 'masters/tax', loadComponent: () => import('./masters/tax/tax.component').then(m => m.TaxComponent) },
      { path: 'masters/discount', loadComponent: () => import('./masters/discount/discount.component').then(m => m.DiscountComponent) },
      { path: 'reports', loadComponent: () => import('./reports/reports.component').then(m => m.ReportsComponent) }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];
