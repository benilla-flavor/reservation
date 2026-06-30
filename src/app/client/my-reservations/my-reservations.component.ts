import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SupabaseService, Profile } from '../../services/supabase.service';
import { ReservationService } from '../../reservation/reservation.service';
import { Reservation, RoomType } from '../../models/reservation';

@Component({
  selector: 'app-my-reservations',
  templateUrl: './my-reservations.component.html'
})
export class MyReservationsComponent implements OnInit, OnDestroy {
  reservations: Reservation[] = [];
  activeTab: 'upcoming' | 'past' = 'upcoming';
  loading = true;
  toast = '';
  toastVisible = false;
  userName = '';
  private sub: Subscription | null = null;
  private toastTimer: any;

  // Edit modal state
  editingId: string | null = null;
  editCheckIn = '';
  editCheckOut = '';
  editAdults = 1;
  editChildren = 0;
  editLoading = false;

  constructor(
    private supabase: SupabaseService,
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit() {
    // Get user display name
    this.sub = this.supabase.profile$.subscribe(p => {
      this.userName = p?.full_name || this.supabase.currentUser?.email?.split('@')[0] || 'Guest';
    });
    this.load();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  async load() {
    this.loading = true;
    const { data, error } = await this.supabase.getMyReservations();
    this.loading = false;

    if (error) {
      // Fallback to localStorage if Supabase fails (dev mode)
      this.reservations = this.reservationService.getReservations();
    } else if (data && data.length > 0) {
      // Map Supabase data to local Reservation shape
      this.reservations = data.map((r: any) => ({
        id:           r.id,
        checkInDate:  r.check_in_date,
        checkOutDate: r.check_out_date,
        guestName:    r.guest_name || '',
        guestEmail:   r.guest_email || '',
        guestPhone:   r.guest_phone || '',
        roomNumber:   0,
        roomType:     r.rooms?.room_types?.name || 'Suite',
        adultNumber:  r.adult_count,
        childNumber:  r.child_count,
        totalPrice:   r.total_price,
        status:       r.status,
        createdAt:    r.created_at,
        notes:        r.notes
      }));
    } else {
      // New user — no reservations yet
      this.reservations = [];
    }
  }

  get upcoming(): Reservation[] {
    return this.reservations.filter(r =>
      r.status === 'pending' || r.status === 'confirmed' || r.status === 'checked_in'
    );
  }

  get past(): Reservation[] {
    return this.reservations.filter(r =>
      r.status === 'checked_out' || r.status === 'cancelled'
    );
  }

  get displayed(): Reservation[] {
    return this.activeTab === 'upcoming' ? this.upcoming : this.past;
  }

  getRoomImage(res: Reservation): string {
    const roomTypes = this.reservationService.getRoomTypes();
    const match = roomTypes.find(rt => rt.name === res.roomType);
    return match?.images[0] ??
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&auto=format&fit=crop';
  }

  getNights(res: Reservation): number {
    if (!res.checkInDate || !res.checkOutDate) return 0;
    return Math.round(
      (new Date(res.checkOutDate).getTime() - new Date(res.checkInDate).getTime()) / 86400000
    );
  }

  // ── Edit reservation ─────────────────────────────────────
  canEdit(res: Reservation): boolean {
    return res.status === 'pending' || res.status === 'confirmed';
  }

  openEdit(res: Reservation) {
    this.editingId   = res.id;
    this.editCheckIn = res.checkInDate;
    this.editCheckOut = res.checkOutDate;
    this.editAdults  = res.adultNumber;
    this.editChildren = res.childNumber;
  }

  closeEdit() { this.editingId = null; }

  async saveEdit() {
    if (!this.editingId) return;
    this.editLoading = true;
    const { error } = await this.supabase.updateReservation(this.editingId, {
      check_in_date:  this.editCheckIn,
      check_out_date: this.editCheckOut,
      adult_count:    this.editAdults,
      child_count:    this.editChildren
    });
    this.editLoading = false;
    if (error) {
      this.showToast('Failed to update. Please try again.');
    } else {
      this.closeEdit();
      this.showToast('Reservation updated successfully');
      this.load();
    }
  }

  // ── Cancel reservation ───────────────────────────────────
  async cancelReservation(id: string, checkIn: string) {
    // Enforce 48h cancellation window
    const hoursUntilCheckIn = (new Date(checkIn).getTime() - Date.now()) / 3600000;
    if (hoursUntilCheckIn < 48) {
      this.showToast('Cancellations must be made at least 48 hours before check-in.');
      return;
    }
    if (!confirm('Are you sure you want to cancel this reservation?')) return;

    const { error } = await this.supabase.cancelReservation(id);
    if (error) {
      // Fallback to local service
      this.reservationService.cancelReservation(id);
    }
    await this.load();
    this.showToast('Reservation cancelled');
  }

  bookAgain(res: Reservation) {
    const roomTypes = this.reservationService.getRoomTypes();
    const match = roomTypes.find(rt => rt.name === res.roomType);
    this.router.navigate([match ? '/rooms/' + match.id : '/rooms']);
  }

  async signOut() {
    await this.supabase.signOut();
    this.router.navigate(['/']);
  }

  showToast(msg: string) {
    this.toast = msg;
    this.toastVisible = true;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastVisible = false, 3500);
  }

  statusBadge(status: string): string {
    const map: Record<string, string> = {
      confirmed:   'bg-green-100 text-green-800',
      pending:     'bg-amber-100 text-amber-800',
      checked_in:  'bg-blue-100 text-blue-800',
      checked_out: 'bg-surface-variant text-on-surface-variant',
      cancelled:   'bg-error-container text-error'
    };
    return map[status] || 'bg-surface-variant text-on-surface-variant';
  }
}
