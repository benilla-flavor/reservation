import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservation-list',
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.css']
})
export class ReservationListComponent implements OnInit {
  reservations: Reservation[] = [];
  loading = false;
  errorMsg = '';

  constructor(
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFromApi();
  }

  /** Fetches reservations from Mockoon (GET /reservations) */
  loadFromApi(): void {
    this.loading = true;
    this.errorMsg = '';

    this.reservationService.getReservationsHttp().subscribe({
      next: (data) => {
        this.reservations = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = 'Failed to load reservations.';
        this.loading = false;
        // Fallback to local data
        this.reservations = this.reservationService.getReservations();
      }
    });
  }

  editReservation(id: string): void {
    if (!id) return;
    this.router.navigate(['/edit', id]);
  }

  deleteReservation(id: string): void {
    if (!confirm('Delete this reservation?')) return;

    // Call DELETE /reservations/:id on Mockoon
    this.reservationService.deleteReservationHttp(id).subscribe({
      next: () => {
        // Also remove from local state
        this.reservationService.deleteReservation(id);
        this.reservations = this.reservations.filter(r => r.id !== id);
      },
      error: () => {
        // Fallback: delete locally anyway
        this.reservationService.deleteReservation(id);
        this.reservations = this.reservations.filter(r => r.id !== id);
      }
    });
  }
}
