import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from '../../service/api.service';

export interface DashboardStats {
  totalRooms: number;
  availableRooms: number;
  occupiedRooms: number;
  todayCheckIns: number;
  todayCheckOuts: number;
  todayRevenue: number;
  monthlyRevenue: number;
}

@Injectable({ providedIn: 'root' })
export class HmsDataService {
  constructor(private api: ApiService) {}

  getDashboardStats(): Observable<DashboardStats> {
    return this.api.get('dashboard/stats').pipe(
      map((r: any) => ({
        totalRooms: r.total_rooms ?? 0,
        availableRooms: r.available_rooms ?? 0,
        occupiedRooms: r.occupied_rooms ?? 0,
        todayCheckIns: r.today_check_ins ?? 0,
        todayCheckOuts: r.today_check_outs ?? 0,
        todayRevenue: Number(r.today_revenue ?? 0),
        monthlyRevenue: Number(r.monthly_revenue ?? 0)
      }))
    );
  }
}
