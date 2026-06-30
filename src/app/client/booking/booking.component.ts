import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../reservation/reservation.service';
import { SupabaseService } from '../../services/supabase.service';
import { RoomType, Reservation } from '../../models/reservation';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html'
})
export class BookingComponent implements OnInit {
  room: RoomType | undefined;
  checkIn = '';
  checkOut = '';
  adults = 2;
  children = 0;
  submitting = false;
  errorMsg = '';
  guestForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private reservationService: ReservationService,
    private supabase: SupabaseService
  ) {
    this.guestForm = this.fb.group({
      firstName:  ['', Validators.required],
      lastName:   ['', Validators.required],
      email:      ['', [Validators.required, Validators.email]],
      phone:      ['', Validators.required],
      cardName:   ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.minLength(16)]],
      expiry:     ['', Validators.required],
      cvc:        ['', [Validators.required, Validators.minLength(3)]],
      terms:      [false, Validators.requiredTrue]
    });
  }

  ngOnInit() {
    const q = this.route.snapshot.queryParamMap;
    const roomId    = q.get('roomId');
    this.checkIn    = q.get('checkIn')   || '';
    this.checkOut   = q.get('checkOut')  || '';
    this.adults     = +(q.get('adults')  || 2);
    this.children   = +(q.get('children')|| 0);
    if (roomId) this.room = this.reservationService.getRoomType(roomId);

    // Pre-fill email if user is logged in
    const user = this.supabase.currentUser;
    if (user?.email) {
      this.guestForm.patchValue({ email: user.email });
    }
    const profile = this.supabase.currentProfile;
    if (profile?.full_name) {
      const parts = profile.full_name.split(' ');
      this.guestForm.patchValue({
        firstName: parts[0] || '',
        lastName:  parts.slice(1).join(' ') || ''
      });
      if (profile.phone) this.guestForm.patchValue({ phone: profile.phone });
    }
  }

  get nights(): number {
    if (!this.checkIn || !this.checkOut) return 1;
    const diff = Math.round(
      (new Date(this.checkOut).getTime() - new Date(this.checkIn).getTime()) / 86400000
    );
    return diff > 0 ? diff : 1;
  }

  get nightsTotal(): number  { return (this.room?.basePrice ?? 0) * this.nights; }
  get resortFee(): number    { return 250; }
  get taxes(): number        { return Math.round(this.nightsTotal * 0.1); }
  get totalPrice(): number   { return this.nightsTotal + this.resortFee + this.taxes; }

  async onSubmit() {
    if (this.guestForm.invalid) { this.guestForm.markAllAsTouched(); return; }
    if (!this.room) return;

    this.submitting = true;
    this.errorMsg = '';

    const v = this.guestForm.value;
    const guestName  = `${v.firstName} ${v.lastName}`;
    const guestEmail = v.email;
    const guestPhone = v.phone;

    // Try Supabase first — uses a placeholder room_id UUID for now
    // In production you'd look up the actual rooms.id by room_type
    const payload = {
      room_id:        '00000000-0000-0000-0000-000000000001', // placeholder
      check_in_date:  this.checkIn,
      check_out_date: this.checkOut,
      adult_count:    this.adults,
      child_count:    this.children,
      total_price:    this.totalPrice,
      guest_name:     guestName,
      guest_email:    guestEmail,
      guest_phone:    guestPhone,
      notes:          this.room.name
    };

    const { data, error } = await this.supabase.createReservation(payload);

    // Also save to localStorage as fallback
    const localReservation: Reservation = {
      id:           data?.id || '',
      checkInDate:  this.checkIn,
      checkOutDate: this.checkOut,
      guestName,
      guestEmail,
      guestPhone,
      roomNumber:   +this.room.id * 100 + 2,
      roomType:     this.room.name,
      adultNumber:  this.adults,
      childNumber:  this.children,
      totalPrice:   this.totalPrice,
      status:       'confirmed'
    };
    this.reservationService.addReservation(localReservation);

    this.submitting = false;

    if (error) {
      console.warn('Supabase insert failed, using local storage:', error.message);
    }

    this.router.navigate(['/booking/confirmed'], {
      queryParams: {
        name:    guestName,
        room:    this.room.name,
        checkIn: this.checkIn,
        checkOut: this.checkOut,
        total:   this.totalPrice,
        ref:     data?.id || localReservation.id
      }
    });
  }
}
