import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../reservation/reservation.service';
import { Amenity } from '../../models/reservation';

@Component({
  selector: 'app-amenities',
  templateUrl: './amenities.component.html'
})
export class AmenitiesComponent implements OnInit {
  amenities: Amenity[] = [];

  constructor(private reservationService: ReservationService) {}

  ngOnInit() {
    this.amenities = this.reservationService.getAmenities();
  }
}
