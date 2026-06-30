import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reservation-form',
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.css']
})
export class ReservationFormComponent implements OnInit {
  reservationForm: FormGroup = new FormGroup({});
  submitting = false;

  get editId(): string | null {
    return this.activatedRoute.snapshot.paramMap.get('id');
  }

  constructor(
    private formBuilder: FormBuilder,
    private reservationService: ReservationService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.reservationForm = this.formBuilder.group({
      checkInDate:  ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName:    ['', Validators.required],
      guestEmail:   ['', [Validators.required, Validators.email]],
      roomNumber:   ['', Validators.required],
      adultNumber:  ['', Validators.required],
      childNumber:  ['', Validators.required],
    });

    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        // Edit mode — load from Mockoon GET /reservations/:id
        this.reservationService.getReservationHttp(id).subscribe({
          next: (reservation) => {
            if (reservation) this.reservationForm.patchValue(reservation);
          },
          error: () => {
            // Fallback to local
            const local = this.reservationService.getReservation(id);
            if (local) this.reservationForm.patchValue(local);
          }
        });
      } else {
        this.reservationForm.reset();
      }
    });
  }

  onSubmit(): void {
    if (!this.reservationForm.valid) return;

    this.submitting = true;
    const formValue: Reservation = this.reservationForm.value;
    const id = this.editId;

    if (id) {
      // UPDATE — PUT /reservations/:id
      formValue.id = id;
      this.reservationService.updateReservationHttp(id, formValue).subscribe({
        next: () => {
          this.reservationService.updateReservation(id, formValue);
          this.submitting = false;
          this.router.navigate(['/list']);
        },
        error: () => {
          // Fallback to local update
          this.reservationService.updateReservation(id, formValue);
          this.submitting = false;
          this.router.navigate(['/list']);
        }
      });
    } else {
      // CREATE — POST /reservations
      this.reservationService.createReservationHttp(formValue).subscribe({
        next: () => {
          this.reservationService.addReservation(formValue);
          this.submitting = false;
          this.router.navigate(['/list']);
        },
        error: () => {
          // Fallback to local add
          this.reservationService.addReservation(formValue);
          this.submitting = false;
          this.router.navigate(['/list']);
        }
      });
    }
  }
}
