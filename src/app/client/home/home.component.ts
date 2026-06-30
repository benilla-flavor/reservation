import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  checkIn  = '';
  checkOut = '';
  adults   = 2;
  children = 1;
  guestDropOpen = false;

  get today(): string {
    return new Date().toISOString().split('T')[0];
  }

  get minCheckout(): string {
    if (!this.checkIn) return this.today;
    const d = new Date(this.checkIn);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }

  get guestLabel(): string {
    const parts = [];
    parts.push(`${this.adults} Adult${this.adults !== 1 ? 's' : ''}`);
    if (this.children > 0) parts.push(`${this.children} Child${this.children !== 1 ? 'ren' : ''}`);
    return parts.join(', ');
  }

  constructor(private router: Router) {}

  searchRooms() {
    this.router.navigate(['/rooms'], {
      queryParams: {
        checkIn:   this.checkIn  || undefined,
        checkOut:  this.checkOut || undefined,
        adults:    this.adults,
        children:  this.children
      }
    });
  }
}
