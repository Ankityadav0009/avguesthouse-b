import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from '../service/api.service';

export interface RoomType {
  id: number;
  name: string;
  code: string;
  basePrice: number;
  maxOccupancy: number;
  bedType: string;
  description: string;
  isActive: boolean;
}

export interface Floor {
  id: number;
  floorNumber: number;
  floorName: string;
  description: string;
  isActive: boolean;
}

export interface Room {
  id: number;
  roomNumber: string;
  roomTypeId: number;
  floorId: number;
  status: 'available' | 'occupied' | 'maintenance' | 'cleaning';
  customPrice?: number;
  notes: string;
  isActive: boolean;
}

export interface Staff {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  address: string;
  joinDate: string;
  salary: number | null;
  isActive: boolean;
}

function toFloor(r: any): Floor {
  return {
    id: r.id,
    floorNumber: r.floor_number ?? r.floorNumber,
    floorName: r.floor_name ?? r.floorName,
    description: r.description ?? '',
    isActive: r.is_active ?? r.isActive ?? true
  };
}

function toRoomType(r: any): RoomType {
  return {
    id: r.id,
    name: r.name,
    code: r.code,
    basePrice: Number(r.base_price ?? r.basePrice ?? 0),
    maxOccupancy: r.max_occupancy ?? r.maxOccupancy ?? 1,
    bedType: r.bed_type ?? r.bedType ?? 'Single',
    description: r.description ?? '',
    isActive: r.is_active ?? r.isActive ?? true
  };
}

function toRoom(r: any): Room {
  return {
    id: r.id,
    roomNumber: r.room_number ?? r.roomNumber,
    roomTypeId: r.room_type_id ?? r.roomTypeId,
    floorId: r.floor_id ?? r.floorId,
    status: r.status ?? 'available',
    customPrice: r.custom_price ?? r.customPrice,
    notes: r.notes ?? '',
    isActive: r.is_active ?? r.isActive ?? true
  };
}

function floorToApi(f: Partial<Floor>): any {
  return {
    floor_number: f.floorNumber,
    floor_name: f.floorName,
    description: f.description ?? '',
    is_active: f.isActive ?? true
  };
}

function roomTypeToApi(rt: Partial<RoomType>): any {
  return {
    name: rt.name,
    code: rt.code,
    base_price: rt.basePrice,
    max_occupancy: rt.maxOccupancy,
    bed_type: rt.bedType,
    description: rt.description ?? '',
    is_active: rt.isActive ?? true
  };
}

function roomToApi(r: Partial<Room>): any {
  return {
    room_number: r.roomNumber,
    room_type_id: r.roomTypeId,
    floor_id: r.floorId,
    status: r.status ?? 'available',
    custom_price: r.customPrice ?? null,
    notes: r.notes ?? '',
    is_active: r.isActive ?? true
  };
}

function toStaff(r: any): Staff {
  return {
    id: r.id,
    name: r.name ?? '',
    email: r.email ?? '',
    phone: r.phone ?? '',
    department: r.department ?? '',
    designation: r.designation ?? '',
    address: r.address ?? '',
    joinDate: r.join_date ?? r.joinDate ?? '',
    salary: r.salary != null ? Number(r.salary) : null,
    isActive: r.is_active ?? r.isActive ?? true
  };
}

function staffToApi(s: Partial<Staff>): any {
  return {
    name: s.name,
    email: s.email,
    phone: s.phone ?? null,
    department: s.department ?? null,
    designation: s.designation ?? null,
    address: s.address ?? null,
    join_date: s.joinDate || null,
    salary: s.salary ?? null,
    is_active: s.isActive ?? true
  };
}

@Injectable({ providedIn: 'root' })
export class MastersService {
  constructor(private api: ApiService) {}

  // Floor CRUD
  getFloors(): Observable<Floor[]> {
    return this.api.get('floors').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toFloor))
    );
  }

  getFloor(id: number): Observable<Floor | undefined> {
    return this.api.get(`floors/${id}`).pipe(
      map((r: any) => (r ? toFloor(r) : undefined))
    );
  }

  addFloor(floor: Omit<Floor, 'id'>): Observable<Floor> {
    return this.api.post('floors', floorToApi(floor)).pipe(
      map((r: any) => toFloor(r))
    );
  }

  updateFloor(id: number, floor: Partial<Floor>): Observable<Floor> {
    return this.api.put(`floors/${id}`, floorToApi(floor)).pipe(
      map((r: any) => toFloor(r))
    );
  }

  deleteFloor(id: number): Observable<void> {
    return this.api.delete(`floors/${id}`).pipe(map(() => undefined));
  }

  // Room Type CRUD
  getRoomTypes(): Observable<RoomType[]> {
    return this.api.get('room-types').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toRoomType))
    );
  }

  getRoomType(id: number): Observable<RoomType | undefined> {
    return this.api.get(`room-types/${id}`).pipe(
      map((r: any) => (r ? toRoomType(r) : undefined))
    );
  }

  addRoomType(rt: Omit<RoomType, 'id'>): Observable<RoomType> {
    return this.api.post('room-types', roomTypeToApi(rt)).pipe(
      map((r: any) => toRoomType(r))
    );
  }

  updateRoomType(id: number, rt: Partial<RoomType>): Observable<RoomType> {
    return this.api.put(`room-types/${id}`, roomTypeToApi(rt)).pipe(
      map((r: any) => toRoomType(r))
    );
  }

  deleteRoomType(id: number): Observable<void> {
    return this.api.delete(`room-types/${id}`).pipe(map(() => undefined));
  }

  // Room CRUD
  getRooms(): Observable<Room[]> {
    return this.api.get('rooms').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toRoom))
    );
  }

  getRoom(id: number): Observable<Room | undefined> {
    return this.api.get(`rooms/${id}`).pipe(
      map((r: any) => (r ? toRoom(r) : undefined))
    );
  }

  addRoom(room: Omit<Room, 'id'>): Observable<Room> {
    return this.api.post('rooms', roomToApi(room)).pipe(
      map((r: any) => toRoom(r))
    );
  }

  updateRoom(id: number, room: Partial<Room>): Observable<Room> {
    return this.api.put(`rooms/${id}`, roomToApi(room)).pipe(
      map((r: any) => toRoom(r))
    );
  }

  deleteRoom(id: number): Observable<void> {
    return this.api.delete(`rooms/${id}`).pipe(map(() => undefined));
  }

  // Staff CRUD
  getStaff(): Observable<Staff[]> {
    return this.api.get('staff').pipe(
      map((res: any) => (Array.isArray(res) ? res : []).map(toStaff))
    );
  }

  getStaffMember(id: number): Observable<Staff | undefined> {
    return this.api.get(`staff/${id}`).pipe(
      map((r: any) => (r ? toStaff(r) : undefined))
    );
  }

  addStaff(staff: Omit<Staff, 'id'>): Observable<Staff> {
    return this.api.post('staff', staffToApi(staff)).pipe(
      map((r: any) => toStaff(r))
    );
  }

  updateStaff(id: number, staff: Partial<Staff>): Observable<Staff> {
    return this.api.put(`staff/${id}`, staffToApi(staff)).pipe(
      map((r: any) => toStaff(r))
    );
  }

  deleteStaff(id: number): Observable<void> {
    return this.api.delete(`staff/${id}`).pipe(map(() => undefined));
  }
}
