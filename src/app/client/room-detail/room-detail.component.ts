import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../reservation/reservation.service';
import { RoomType } from '../../models/reservation';

@Component({
  selector: 'app-room-detail',
  templateUrl: './room-detail.component.html'
})
export class RoomDetailComponent implements OnInit {
  room: RoomType | undefined;
  checkIn = '';
  checkOut = '';
  adults = 2;
  children = 0;

  // Stepper state
  adultOptions = [1, 2, 3, 4, 5, 6];
  childrenOptions = [0, 1, 2, 3, 4];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private reservationService: ReservationService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.room = this.reservationService.getRoomType(id);

    // Pre-fill dates from query params if coming from home search
    const qIn = this.route.snapshot.queryParamMap.get('checkIn');
    const qOut = this.route.snapshot.queryParamMap.get('checkOut');
    if (qIn) this.checkIn = qIn;
    if (qOut) this.checkOut = qOut;
  }

  // ---------- computed properties ----------

  get nights(): number {
    if (!this.checkIn || !this.checkOut) return 1;
    const d1 = new Date(this.checkIn);
    const d2 = new Date(this.checkOut);
    const diff = Math.round((d2.getTime() - d1.getTime()) / 86400000);
    return diff > 0 ? diff : 1;
  }

  get nightlyTotal(): number {
    return (this.room?.basePrice ?? 0) * this.nights;
  }

  get resortFee(): number { return 180; }

  get taxes(): number {
    return Math.round(this.nightlyTotal * 0.14);
  }

  get grandTotal(): number {
    return this.nightlyTotal + this.resortFee + this.taxes;
  }

  get today(): string {
    return new Date().toISOString().split('T')[0];
  }

  get minCheckout(): string {
    if (!this.checkIn) return this.today;
    const d = new Date(this.checkIn);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }

  get canBook(): boolean {
    return !!this.checkIn && !!this.checkOut && this.nights > 0;
  }

  // ---------- actions ----------

  onCheckInChange() {
    // If checkout is before new checkin, reset it
    if (this.checkOut && this.checkOut <= this.checkIn) {
      const d = new Date(this.checkIn);
      d.setDate(d.getDate() + 1);
      this.checkOut = d.toISOString().split('T')[0];
    }
  }

  incrementAdults() {
    if (!this.room) return;
    if (this.adults < this.room.maxAdults) this.adults++;
  }
  decrementAdults() { if (this.adults > 1) this.adults--; }

  incrementChildren() {
    if (!this.room) return;
    if (this.children < this.room.maxChildren) this.children++;
  }
  decrementChildren() { if (this.children > 0) this.children--; }

  confirmReservation() {
    if (!this.canBook) return;
    this.router.navigate(['/booking'], {
      queryParams: {
        roomId: this.room?.id,
        checkIn: this.checkIn,
        checkOut: this.checkOut,
        adults: this.adults,
        children: this.children
      }
    });
  }
}
