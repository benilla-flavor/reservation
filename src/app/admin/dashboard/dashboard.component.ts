import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../reservation/reservation.service';
import { SupabaseService } from '../../services/supabase.service';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  reservations: Reservation[] = [];
  today = new Date();

  // Live KPI values
  totalBookings  = 0;
  totalRevenue   = 0;
  pendingCount   = 0;
  confirmedCount = 0;
  occupiedRooms  = 0;
  availableRooms = 0;

  get kpis() {
    return [
      {
        label: 'Total Bookings',    value: this.totalBookings.toString(),
        delta: '+' + this.confirmedCount + ' confirmed',
        icon: 'book_online', bg: 'bg-primary-fixed', color: 'text-tertiary'
      },
      {
        label: 'Occupancy Rate',    value: this.availableRooms + this.occupiedRooms > 0
          ? Math.round(this.occupiedRooms / (this.availableRooms + this.occupiedRooms) * 100) + '%'
          : '—',
        delta: 'Live',
        icon: 'percent', bg: 'bg-secondary-fixed', color: 'text-on-surface-variant'
      },
      {
        label: 'Total Revenue',     value: '$' + this.totalRevenue.toLocaleString(),
        delta: 'All bookings',
        icon: 'payments', bg: 'bg-tertiary-fixed', color: 'text-primary'
      },
      {
        label: 'Pending Check-ins', value: this.pendingCount.toString(),
        delta: this.pendingCount > 0 ? 'Action needed' : 'All clear',
        icon: 'pending_actions', bg: 'bg-error-container',
        color: this.pendingCount > 0 ? 'text-error' : 'text-on-surface-variant'
      }
    ];
  }

  roomReadiness = [
    { label: 'Available Rooms', count: 0,  color: 'bg-primary' },
    { label: 'Occupied',        count: 0,  color: 'bg-luxury-gold' },
    { label: 'Dirty / Cleaning',count: 14, color: 'bg-error' },
    { label: 'Out of Order',    count: 2,  color: 'bg-outline' }
  ];

  constructor(
    private reservationService: ReservationService,
    private supabase: SupabaseService
  ) {}

  async ngOnInit() {
    // Pull live stats from Supabase
    try {
      const stats = await this.supabase.getDashboardStats();
      this.totalBookings  = stats.totalBookings;
      this.totalRevenue   = stats.totalRevenue;
      this.pendingCount   = stats.pendingCount;
      this.confirmedCount = stats.confirmedCount;
      this.occupiedRooms  = stats.occupiedRooms;
      this.availableRooms = stats.availableRooms;
      this.roomReadiness[0].count = stats.availableRooms;
      this.roomReadiness[1].count = stats.occupiedRooms;
    } catch {
      // Fallback to local data
      const local = this.reservationService.getReservations();
      this.totalBookings  = local.length;
      this.totalRevenue   = this.reservationService.getTotalRevenue();
      this.pendingCount   = this.reservationService.getPendingCount();
      this.confirmedCount = this.reservationService.getConfirmedCount();
    }

    // Load recent reservations — try Mockoon first, then Supabase, then local
    this.reservationService.getReservationsHttp().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.reservations = data;
          // Recalculate KPIs from Mockoon data if Supabase isn't available
          if (this.totalBookings === 0) {
            this.totalBookings  = data.length;
            this.totalRevenue   = data.filter(r => r.status !== 'cancelled').reduce((s, r) => s + (r.totalPrice || 0), 0);
            this.pendingCount   = data.filter(r => r.status === 'pending').length;
            this.confirmedCount = data.filter(r => r.status === 'confirmed').length;
          }
        }
      },
      error: async () => {
        // Mockoon not running — try Supabase
        const { data } = await this.supabase.getAllReservations();
        if (data && data.length > 0) {
          this.reservations = data.map((r: any) => ({
            id:          r.id,
            checkInDate: r.check_in_date,
            checkOutDate:r.check_out_date,
            guestName:   r.guest_name || 'Guest',
            guestEmail:  r.guest_email || '',
            roomNumber:  0,
            roomType:    r.notes || 'Suite',
            adultNumber: r.adult_count,
            childNumber: r.child_count,
            totalPrice:  r.total_price,
            status:      r.status,
            createdAt:   r.created_at
          }));
        } else {
          this.reservations = this.reservationService.getReservations();
        }
      }
    });
  }

  statusClass(status: string): string {
    const m: Record<string, string> = {
      confirmed:   'bg-tertiary-fixed text-on-tertiary-fixed',
      pending:     'bg-error-container text-on-error-container',
      checked_in:  'bg-primary-fixed text-on-primary-fixed',
      checked_out: 'bg-surface-variant text-on-surface-variant',
      cancelled:   'bg-error-container text-error'
    };
    return m[status] || 'bg-surface-variant text-on-surface-variant';
  }
}
