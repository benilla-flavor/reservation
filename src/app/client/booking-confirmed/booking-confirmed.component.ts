import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-booking-confirmed',
  templateUrl: './booking-confirmed.component.html'
})
export class BookingConfirmedComponent implements OnInit {
  bookingRef = '#PT-' + Math.floor(10000 + Math.random() * 90000);
  guestName = '';
  roomName = '';
  checkIn = '';
  checkOut = '';
  total = 0;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const q = this.route.snapshot.queryParamMap;
    this.guestName = q.get('name')    || 'Valued Guest';
    this.roomName  = q.get('room')    || 'Luxury Suite';
    this.checkIn   = q.get('checkIn') || '';
    this.checkOut  = q.get('checkOut')|| '';
    this.total     = +(q.get('total') || 0);
  }

  goHome()           { this.router.navigate(['/']); }
  goMyReservations() { this.router.navigate(['/my-reservations']); }
}
