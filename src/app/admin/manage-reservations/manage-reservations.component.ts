import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../reservation/reservation.service';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-manage-reservations',
  templateUrl: './manage-reservations.component.html'
})
export class ManageReservationsComponent implements OnInit {
  reservations: Reservation[] = [];
  filtered: Reservation[] = [];
  searchQuery = '';
  activeStatus = 'all';
  loading = false;
  toast = '';
  toastVisible = false;
  private toastTimer: any;

  // ── Edit modal state ─────────────────────────────────────
  editingRes: Reservation | null = null;
  editSaving = false;

  statusOptions = ['pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled'];
  roomTypeOptions = ['Oceanfront Suite', 'Garden Deluxe', 'Master Penthouse', 'Cliffside Studio'];

  constructor(private reservationService: ReservationService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.reservationService.getReservationsHttp().subscribe({
      next: (data) => {
        this.reservations = data;
        this.loading = false;
        this.applyFilters();
      },
      error: () => {
        this.reservations = this.reservationService.getReservations();
        this.loading = false;
        this.applyFilters();
      }
    });
  }

  filter(status: string) { this.activeStatus = status; this.applyFilters(); }
  search(q: string)      { this.searchQuery = q;       this.applyFilters(); }

  applyFilters() {
    this.filtered = this.reservations.filter(r => {
      const matchStatus = this.activeStatus === 'all' || r.status === this.activeStatus;
      const matchSearch = !this.searchQuery ||
        r.guestName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        r.guestEmail.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        r.id.includes(this.searchQuery);
      return matchStatus && matchSearch;
    });
  }

  // ── Edit modal ───────────────────────────────────────────
  openEdit(res: Reservation) {
    // Deep copy so we don't mutate the list directly
    this.editingRes = { ...res };
  }

  closeEdit() {
    this.editingRes = null;
    this.editSaving = false;
  }

  saveEdit() {
    if (!this.editingRes) return;
    this.editSaving = true;

    const updated = { ...this.editingRes };

    // Call PUT /reservations/:id on Mockoon
    this.reservationService.updateReservationHttp(updated.id, updated).subscribe({
      next: () => {
        // Update local array
        const idx = this.reservations.findIndex(r => r.id === updated.id);
        if (idx > -1) this.reservations[idx] = updated;
        this.reservationService.updateReservation(updated.id, updated);
        this.applyFilters();
        this.closeEdit();
        this.showToast('Reservation updated successfully');
      },
      error: () => {
        // Fallback: update locally
        const idx = this.reservations.findIndex(r => r.id === updated.id);
        if (idx > -1) this.reservations[idx] = updated;
        this.reservationService.updateReservation(updated.id, updated);
        this.applyFilters();
        this.closeEdit();
        this.showToast('Reservation updated (local)');
      }
    });
  }

  // ── Status actions ───────────────────────────────────────
  checkIn(id: string)  { this.setStatus(id, 'checked_in',  'Guest checked in successfully'); }
  checkOut(id: string) { this.setStatus(id, 'checked_out', 'Guest checked out successfully'); }
  confirm(id: string)  { this.setStatus(id, 'confirmed',   'Reservation confirmed'); }

  cancel(id: string) {
    if (!confirm('Cancel this reservation?')) return;
    this.setStatus(id, 'cancelled', 'Reservation cancelled');
  }

  private setStatus(id: string, status: Reservation['status'], msg: string) {
    this.reservationService.updateReservationStatus(id, status);
    const r = this.reservations.find(r => r.id === id);
    if (r) r.status = status;
    this.applyFilters();
    this.showToast(msg);
  }

  deleteReservation(id: string) {
    if (!confirm('Permanently delete this reservation?')) return;
    this.reservationService.deleteReservationHttp(id).subscribe({
      next: () => this.afterDelete(id),
      error: () => this.afterDelete(id)
    });
  }

  private afterDelete(id: string) {
    this.reservationService.deleteReservation(id);
    this.reservations = this.reservations.filter(r => r.id !== id);
    this.applyFilters();
    this.showToast('Reservation deleted');
  }

  showToast(msg: string) {
    this.toast = msg;
    this.toastVisible = true;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastVisible = false, 3000);
  }

  statusClass(status: string): string {
    const m: Record<string, string> = {
      confirmed:   'bg-green-100 text-green-700',
      pending:     'bg-amber-100 text-amber-700',
      checked_in:  'bg-blue-100 text-blue-700',
      checked_out: 'bg-surface-variant text-on-surface-variant',
      cancelled:   'bg-red-100 text-red-700'
    };
    return m[status] || 'bg-surface-variant text-on-surface-variant';
  }

  nextAction(res: Reservation): { label: string; action: string } | null {
    switch (res.status) {
      case 'pending':    return { label: 'Confirm',   action: 'confirm' };
      case 'confirmed':  return { label: 'Check-in',  action: 'checkin' };
      case 'checked_in': return { label: 'Check-out', action: 'checkout' };
      default:           return null;
    }
  }

  runAction(action: string, id: string) {
    if (action === 'confirm')  this.confirm(id);
    if (action === 'checkin')  this.checkIn(id);
    if (action === 'checkout') this.checkOut(id);
  }
}
