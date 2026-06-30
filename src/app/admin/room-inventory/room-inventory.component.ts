import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../reservation/reservation.service';
import { RoomType } from '../../models/reservation';

@Component({
  selector: 'app-room-inventory',
  templateUrl: './room-inventory.component.html'
})
export class RoomInventoryComponent implements OnInit {
  rooms: RoomType[] = [];

  constructor(private reservationService: ReservationService, private router: Router) {}

  ngOnInit() {
    this.rooms = this.reservationService.getRoomTypes();
  }

  editRoom(id: string) {
    this.router.navigate(['/admin/rooms/edit', id]);
  }

  addRoom() {
    this.router.navigate(['/admin/rooms/edit']);
  }

  parseInt(v: string): number { return parseInt(v, 10); }

  statusBadge(status: string): string {
    const m: Record<string, string> = {
      available: 'bg-green-100 text-green-800',
      occupied: 'bg-blue-100 text-blue-800',
      maintenance: 'bg-red-100 text-red-800'
    };
    return m[status] || 'bg-surface-variant text-on-surface-variant';
  }
}
