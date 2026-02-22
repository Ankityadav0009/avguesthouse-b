import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HmsDataService, DashboardStats } from '../shared/services/hms-data.service';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalRooms: 0,
    availableRooms: 0,
    occupiedRooms: 0,
    todayCheckIns: 0,
    todayCheckOuts: 0,
    todayRevenue: 0,
    monthlyRevenue: 0
  };
  loading = true;

  constructor(
    private hmsData: HmsDataService,
    public auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (!this.auth.isAuthenticated) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadStats();
  }

  get canShowRevenue(): boolean {
    const role = this.auth.userRole;
    return role === 'admin' || role === 'manager';
  }

  get greeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  get statCards(): { type: string; icon: string; label: string; value: number }[] {
    return [
      { type: 'rooms', icon: 'door_front', label: 'Total Rooms', value: this.stats.totalRooms },
      { type: 'available', icon: 'check_circle', label: 'Available', value: this.stats.availableRooms },
      { type: 'occupied', icon: 'person', label: 'Occupied', value: this.stats.occupiedRooms },
      { type: 'checkin', icon: 'login', label: 'Today Check-ins', value: this.stats.todayCheckIns },
      { type: 'checkout', icon: 'logout', label: 'Today Check-outs', value: this.stats.todayCheckOuts }
    ];
  }

  quickActions = [
    { icon: 'add_circle', label: 'New Booking', route: '/booking/new' },
    { icon: 'login', label: 'Check-in', route: '/booking/check-in' },
    { icon: 'logout', label: 'Check-out', route: '/booking/check-out' },
    { icon: 'bed', label: 'Room Availability', route: '/booking/availability' },
    { icon: 'receipt', label: 'Generate Invoice', route: '/billing' }
  ];

  loadStats() {
    this.loading = true;
    this.hmsData.getDashboardStats().subscribe({
      next: s => (this.stats = s),
      error: () => (this.stats = { totalRooms: 0, availableRooms: 0, occupiedRooms: 0, todayCheckIns: 0, todayCheckOuts: 0, todayRevenue: 0, monthlyRevenue: 0 }),
      complete: () => (this.loading = false)
    });
  }
}
