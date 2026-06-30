import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../reservation/reservation.service';
import { RoomType } from '../../models/reservation';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html'
})
export class RoomsComponent implements OnInit {
  allRooms: RoomType[] = [];
  filteredRooms: RoomType[] = [];

  // Filters
  maxPrice = 2000;
  sortBy: 'default' | 'price-asc' | 'price-desc' | 'guests' = 'default';
  selectedAmenities: string[] = [];

  amenityFilters = [
    { icon: 'pool', label: 'Private Pool' },
    { icon: 'spa', label: 'Spa Services' },
    { icon: 'balcony', label: 'Terrace' }
  ];

  roomTypeFilters = [
    { label: 'Suites & Penthouses', ids: ['1', '3'] },
    { label: 'Garden Villas', ids: ['2'] },
    { label: 'Oceanfront Studios', ids: ['4'] }
  ];
  selectedTypes: string[] = [];

  constructor(private reservationService: ReservationService, private router: Router) {}

  ngOnInit() {
    this.allRooms = this.reservationService.getRoomTypes();
    this.applyFilters();
  }

  onPriceChange(event: Event) {
    this.maxPrice = +(event.target as HTMLInputElement).value;
    this.applyFilters();
  }

  toggleAmenity(icon: string) {
    const idx = this.selectedAmenities.indexOf(icon);
    if (idx > -1) this.selectedAmenities.splice(idx, 1);
    else this.selectedAmenities.push(icon);
    this.applyFilters();
  }

  toggleType(ids: string[]) {
    const key = ids.join(',');
    const idx = this.selectedTypes.indexOf(key);
    if (idx > -1) this.selectedTypes.splice(idx, 1);
    else this.selectedTypes.push(key);
    this.applyFilters();
  }

  isTypeSelected(ids: string[]): boolean {
    return this.selectedTypes.includes(ids.join(','));
  }

  onSortChange(value: string) {
    this.sortBy = value as typeof this.sortBy;
    this.applyFilters();
  }

  applyFilters() {
    let rooms = [...this.allRooms];

    // Price filter
    rooms = rooms.filter(r => r.basePrice <= this.maxPrice);

    // Room type filter
    if (this.selectedTypes.length > 0) {
      const allowedIds = this.selectedTypes.flatMap(k => k.split(','));
      rooms = rooms.filter(r => allowedIds.includes(r.id));
    }

    // Amenity filter
    if (this.selectedAmenities.length > 0) {
      rooms = rooms.filter(r =>
        this.selectedAmenities.every(a => r.amenities.includes(a))
      );
    }

    // Sort
    if (this.sortBy === 'price-asc') rooms.sort((a, b) => a.basePrice - b.basePrice);
    else if (this.sortBy === 'price-desc') rooms.sort((a, b) => b.basePrice - a.basePrice);
    else if (this.sortBy === 'guests') rooms.sort((a, b) => (b.maxAdults + b.maxChildren) - (a.maxAdults + a.maxChildren));

    this.filteredRooms = rooms;
  }

  bookRoom(roomId: string) {
    this.router.navigate(['/rooms', roomId]);
  }
}
