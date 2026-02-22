import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../shared/services/auth.service';
import { BookingService, Booking } from '../../booking/booking.service';
import type { UserRole } from '../../shared/models/user.model';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  userName = '';
  userRole = '';
  sidebarCollapsed = false;
  overdueCheckouts: Booking[] = [];

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard', roles: ['admin', 'receptionist', 'manager'] },
    { label: 'New Booking', icon: 'book', route: '/booking/new', roles: ['admin', 'receptionist'] },
    { label: 'Check-in', icon: 'login', route: '/booking/check-in', roles: ['admin', 'receptionist'] },
    { label: 'Check-out', icon: 'logout', route: '/booking/check-out', roles: ['admin', 'receptionist'] },
    { label: 'Room Availability', icon: 'bed', route: '/booking/availability', roles: ['admin', 'receptionist', 'manager'] },
    { label: 'Booking History', icon: 'history', route: '/booking/history', roles: ['admin', 'receptionist', 'manager'] },
    { label: 'Billing', icon: 'receipt', route: '/billing', roles: ['admin', 'receptionist', 'manager'] },
    { label: 'Housekeeping', icon: 'cleaning', route: '/housekeeping', roles: ['admin', 'manager'] },
    { label: 'Room Type Master', icon: 'category', route: '/masters/room-type', roles: ['admin'] },
    { label: 'Room Master', icon: 'door_front', route: '/masters/room', roles: ['admin'] },
    { label: 'Floor Master', icon: 'layers', route: '/masters/floor', roles: ['admin'] },
    { label: 'Customer Master', icon: 'people', route: '/masters/customer', roles: ['admin', 'receptionist'] },
    { label: 'Staff Master', icon: 'badge', route: '/masters/staff', roles: ['admin'] },
    { label: 'User Master', icon: 'person_add', route: '/masters/user', roles: ['admin'] },
    { label: 'Service Master', icon: 'room_service', route: '/masters/service', roles: ['admin'] },
    { label: 'Tax Master', icon: 'percent', route: '/masters/tax', roles: ['admin'] },
    { label: 'Discount Master', icon: 'local_offer', route: '/masters/discount', roles: ['admin'] },
    { label: 'Reports', icon: 'assessment', route: '/reports', roles: ['admin', 'manager'] }
  ];

  constructor(
    private auth: AuthService,
    private router: Router,
    private bookingService: BookingService
  ) {}

  ngOnInit() {
    if (!this.auth.isAuthenticated) {
      this.router.navigate(['/login']);
      return;
    }
    this.userName = this.auth.userName || this.auth.userEmail;
    this.userRole = this.auth.userRole.charAt(0).toUpperCase() + this.auth.userRole.slice(1);
    this.loadOverdueCheckouts();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.loadOverdueCheckouts());
  }

  loadOverdueCheckouts() {
    this.bookingService.getOverdueCheckouts().subscribe(list => (this.overdueCheckouts = list));
  }

  get overdueNames(): string {
    return this.overdueCheckouts.map(b => b.guestName).join(', ');
  }

  get overdueRoomNumbers(): string {
    return this.overdueCheckouts.map(b => b.room?.room_number ?? b.room?.roomNumber ?? '-').join(', ');
  }

  get visibleNavItems(): NavItem[] {
    return this.navItems.filter(item => this.auth.canAccess(item.roles));
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  onLogout() {
    this.auth.logout();
  }
}
