import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Reservation, RoomType, Amenity, SeasonalPricing } from '../models/reservation';

// ── Mockoon base URL (change port if yours is different) ──
const MOCK_API = 'http://localhost:3001';

// Standard JSON headers for every request
const JSON_HEADERS = new HttpHeaders({
  'Content-Type': 'application/json',
  'Accept': 'application/json'
});

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservations: Reservation[] = [];

  // Mock room types — Unsplash images (no hotlink block)
  private roomTypes: RoomType[] = [
    {
      id: '1',
      name: 'Oceanfront Suite',
      description: 'Experience the pinnacle of Mediterranean minimalism. Floor-to-ceiling windows frame the Aegean Sea with pristine white linens and a private plunge pool.',
      basePrice: 450,
      weekendPrice: 520,
      maxAdults: 2,
      maxChildren: 1,
      amenities: ['wifi', 'ac_unit', 'pool', 'spa', 'coffee_maker'],
      images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&auto=format&fit=crop'],
      sqft: 85,
      status: 'available'
    },
    {
      id: '2',
      name: 'Garden Deluxe',
      description: 'A lush garden sanctuary with polished concrete floors, warm walnut cabinetry, and oversized glass doors that merge indoor and outdoor spaces seamlessly.',
      basePrice: 380,
      weekendPrice: 440,
      maxAdults: 3,
      maxChildren: 2,
      amenities: ['wifi', 'ac_unit', 'balcony'],
      images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&auto=format&fit=crop'],
      sqft: 110,
      status: 'available'
    },
    {
      id: '3',
      name: 'Master Penthouse',
      description: 'The height of grandeur — a circular skylight above a volcanic stone bathtub, Italian furniture, and panoramic mountain views from the wraparound terrace.',
      basePrice: 1200,
      weekendPrice: 1400,
      maxAdults: 4,
      maxChildren: 2,
      amenities: ['wifi', 'ac_unit', 'pool', 'local_bar', 'spa', 'coffee_maker'],
      images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&auto=format&fit=crop'],
      sqft: 240,
      status: 'available'
    },
    {
      id: '4',
      name: 'Cliffside Studio',
      description: 'A minimalist retreat with raw natural materials, a floating bed overlooking the ocean, and woven raffia lighting. Perfect for a solo or couples escape.',
      basePrice: 320,
      weekendPrice: 370,
      maxAdults: 2,
      maxChildren: 0,
      amenities: ['wifi', 'ac_unit', 'coffee_maker'],
      images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&auto=format&fit=crop'],
      sqft: 60,
      status: 'available'
    }
  ];

  private amenities: Amenity[] = [
    { id: '1',  name: 'Infinity Pool',    icon: 'pool',         category: 'property' },
    { id: '2',  name: 'Fiber WiFi',       icon: 'wifi',         category: 'room' },
    { id: '3',  name: 'Private Spa',      icon: 'spa',          category: 'service' },
    { id: '4',  name: 'Butler Service',   icon: 'restaurant',   category: 'service' },
    { id: '5',  name: 'Climate Control',  icon: 'ac_unit',      category: 'room' },
    { id: '6',  name: 'Private Bar',      icon: 'local_bar',    category: 'room' },
    { id: '7',  name: 'Nespresso',        icon: 'coffee_maker', category: 'room' },
    { id: '8',  name: 'Smart TV',         icon: 'tv',           category: 'room' },
    { id: '9',  name: 'Private Balcony',  icon: 'balcony',      category: 'room' },
    { id: '10', name: 'Electronic Safe',  icon: 'lock',         category: 'room' }
  ];

  private seasonalPricing: SeasonalPricing[] = [
    { id: '1', label: 'Winter Gala',     startDate: '2024-12-15', endDate: '2025-01-05', multiplier: 1.45 },
    { id: '2', label: 'Spring Refresh',  startDate: '2025-03-01', endDate: '2025-04-15', multiplier: 0.85 }
  ];

  constructor(private http: HttpClient) {
    const saved = localStorage.getItem('papatantan_reservations');
    this.reservations = saved ? JSON.parse(saved) : this.getMockReservations();
  }

  // ── HTTP methods (Mockoon) ──────────────────────────────

  /** GET all reservations from Mockoon */
  getReservationsHttp(): Observable<Reservation[]> {
    console.log('%c[API] GET /reservations', 'color:#4f378a;font-weight:bold');
    return this.http.get<Reservation[]>(`${MOCK_API}/reservations`, { headers: JSON_HEADERS }).pipe(
      catchError(err => {
        console.warn('Mockoon not reachable, using local data:', err.message);
        return of(this.reservations);
      })
    );
  }

  /** GET single reservation from Mockoon */
  getReservationHttp(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${MOCK_API}/reservations/${id}`, { headers: JSON_HEADERS }).pipe(
      catchError(() => of(this.reservations.find(r => r.id === id) as Reservation))
    );
  }

  /** POST create reservation to Mockoon */
  createReservationHttp(reservation: Omit<Reservation, 'id'>): Observable<Reservation> {
    return this.http.post<Reservation>(`${MOCK_API}/reservations`, reservation, { headers: JSON_HEADERS }).pipe(
      catchError(() => {
        const r = { ...reservation, id: Date.now().toString() } as Reservation;
        this.addReservation(r);
        return of(r);
      })
    );
  }

  /** PUT update reservation on Mockoon */
  updateReservationHttp(id: string, data: Partial<Reservation>): Observable<Reservation> {
    console.log(`%c[API] PUT /reservations/${id}`, 'color:#6750a4;font-weight:bold', data);
    return this.http.put<Reservation>(`${MOCK_API}/reservations/${id}`, data, { headers: JSON_HEADERS }).pipe(
      catchError(() => {
        console.warn(`[API] PUT /reservations/${id} — Mockoon offline, updating locally`);
        const r = this.reservations.find(r => r.id === id)!;
        return of({ ...r, ...data });
      })
    );
  }

  /** DELETE reservation on Mockoon */
  deleteReservationHttp(id: string): Observable<any> {
    console.log(`%c[API] DELETE /reservations/${id}`, 'color:#ba1a1a;font-weight:bold');
    return this.http.delete(`${MOCK_API}/reservations/${id}`, { headers: JSON_HEADERS }).pipe(
      catchError(() => {
        console.warn(`[API] DELETE /reservations/${id} — Mockoon offline, deleting locally`);
        this.deleteReservation(id);
        return of({ message: 'Deleted locally' });
      })
    );
  }

  private getMockReservations(): Reservation[] {
    return [
      {
        id: '1001',
        checkInDate:  '2026-10-14',
        checkOutDate: '2026-10-19',
        guestName:   'Alexander Smith',
        guestEmail:  'a.smith@example.com',
        guestPhone:  '+1 555-0100',
        roomNumber:   402,
        roomType:    'Oceanfront Suite',
        adultNumber:  2,
        childNumber:  0,
        totalPrice:   4250,
        status:      'confirmed',
        createdAt:    new Date().toISOString()
      },
      {
        id: '1002',
        checkInDate:  '2026-12-22',
        checkOutDate: '2026-12-27',
        guestName:   'Maria Lopez',
        guestEmail:  'm.lopez@corporate.com',
        guestPhone:  '+1 555-0200',
        roomNumber:   105,
        roomType:    'Garden Deluxe',
        adultNumber:  2,
        childNumber:  1,
        totalPrice:   3100,
        status:      'pending',
        createdAt:    new Date().toISOString()
      },
      {
        id: '1003',
        checkInDate:  '2026-11-01',
        checkOutDate: '2026-11-05',
        guestName:   'James Kang',
        guestEmail:  'jkang@mail.org',
        guestPhone:  '+1 555-0300',
        roomNumber:   211,
        roomType:    'Cliffside Studio',
        adultNumber:  1,
        childNumber:  0,
        totalPrice:   1400,
        status:      'cancelled',
        createdAt:    new Date().toISOString()
      },
      {
        id: '1004',
        checkInDate:  '2026-10-30',
        checkOutDate: '2026-11-06',
        guestName:   'Sarah Chen',
        guestEmail:  'schen@design.co',
        guestPhone:  '+1 555-0400',
        roomNumber:   501,
        roomType:    'Master Penthouse',
        adultNumber:  2,
        childNumber:  2,
        totalPrice:   9800,
        status:      'confirmed',
        createdAt:    new Date().toISOString()
      }
    ];
  }

  private save(): void {
    localStorage.setItem('papatantan_reservations', JSON.stringify(this.reservations));
  }

  // ── Reservations ────────────────────────────────────────
  getReservations(): Reservation[] { return this.reservations; }

  getReservation(id: string): Reservation | undefined {
    return this.reservations.find(r => r.id === id);
  }

  addReservation(reservation: Reservation): void {
    reservation.id        = Date.now().toString();
    reservation.createdAt = new Date().toISOString();
    reservation.status    = reservation.status || 'pending';
    this.reservations.push(reservation);
    this.save();
  }

  updateReservation(id: string, updated: Reservation): void {
    const idx = this.reservations.findIndex(r => r.id === id);
    if (idx > -1) { this.reservations[idx] = updated; this.save(); }
  }

  updateReservationStatus(id: string, status: Reservation['status']): void {
    const r = this.reservations.find(r => r.id === id);
    if (r) { r.status = status; this.save(); }
  }

  deleteReservation(id: string): void {
    this.reservations = this.reservations.filter(r => r.id !== id);
    this.save();
  }

  cancelReservation(id: string): void {
    this.updateReservationStatus(id, 'cancelled');
  }

  // ── KPI helpers ─────────────────────────────────────────
  getTotalRevenue(): number {
    return this.reservations
      .filter(r => r.status !== 'cancelled')
      .reduce((sum, r) => sum + (r.totalPrice || 0), 0);
  }

  getPendingCount(): number {
    return this.reservations.filter(r => r.status === 'pending').length;
  }

  getConfirmedCount(): number {
    return this.reservations.filter(r => r.status === 'confirmed' || r.status === 'checked_in').length;
  }

  // ── Room Types ──────────────────────────────────────────
  getRoomTypes(): RoomType[]                 { return this.roomTypes; }
  getRoomType(id: string): RoomType | undefined {
    return this.roomTypes.find(r => r.id === id);
  }

  // ── Amenities ───────────────────────────────────────────
  getAmenities(): Amenity[] { return this.amenities; }

  // ── Seasonal Pricing ────────────────────────────────────
  getSeasonalPricing(): SeasonalPricing[] { return this.seasonalPricing; }
}
