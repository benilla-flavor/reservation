import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../reservation/reservation.service';
import { RoomType } from '../../models/reservation';

@Component({
  selector: 'app-room-editor',
  templateUrl: './room-editor.component.html'
})
export class RoomEditorComponent implements OnInit {
  roomForm: FormGroup;
  room: RoomType | undefined;
  isEdit = false;
  saveSuccess = false;
  isActive = true;

  amenityOptions = [
    { icon: 'wifi',         label: 'High-speed WiFi'  },
    { icon: 'ac_unit',      label: 'Climate Control'  },
    { icon: 'pool',         label: 'Private Pool'     },
    { icon: 'spa',          label: 'Spa Access'       },
    { icon: 'coffee_maker', label: 'Nespresso'        },
    { icon: 'tv',           label: 'Smart TV'         },
    { icon: 'balcony',      label: 'Private Balcony'  },
    { icon: 'lock',         label: 'Electronic Safe'  },
    { icon: 'local_bar',    label: 'Private Bar'      },
    { icon: 'bathtub',      label: 'Luxury Tub'       },
    { icon: 'restaurant',   label: 'Butler Service'   },
    { icon: 'local_parking',label: 'Valet Parking'    }
  ];

  floorOptions = ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor', 'Penthouse'];

  roomTypeOptions = [
    'Deluxe King Suite', 'Ocean View Villa',
    'Garden Sanctuary', 'Presidential Suite', 'Penthouse'
  ];

  selectedAmenities = new Set<string>();

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private reservationService: ReservationService
  ) {
    this.roomForm = this.fb.group({
      roomNumber:  ['', Validators.required],
      floor:       ['Ground Floor'],
      roomType:    ['Deluxe King Suite', Validators.required],
      description: [''],
      basePrice:   [null, [Validators.required, Validators.min(1)]],
      weekendPrice:[null],
      maxAdults:   [2,    Validators.required],
      maxChildren: [1]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.room   = this.reservationService.getRoomType(id);
      if (this.room) {
        this.roomForm.patchValue({
          roomType:     this.room.name,
          description:  this.room.description,
          basePrice:    this.room.basePrice,
          weekendPrice: this.room.weekendPrice,
          maxAdults:    this.room.maxAdults,
          maxChildren:  this.room.maxChildren
        });
        this.selectedAmenities = new Set(this.room.amenities);
        this.isActive = this.room.status === 'available';
      }
    }
  }

  toggleAmenity(icon: string) {
    this.selectedAmenities.has(icon)
      ? this.selectedAmenities.delete(icon)
      : this.selectedAmenities.add(icon);
  }

  isSelected(icon: string): boolean {
    return this.selectedAmenities.has(icon);
  }

  get selectedCount(): number {
    return this.selectedAmenities.size;
  }

  toggleStatus() {
    this.isActive = !this.isActive;
  }

  save() {
    if (this.roomForm.invalid) {
      this.roomForm.markAllAsTouched();
      return;
    }

    const v = this.roomForm.value;

    if (this.isEdit && this.room) {
      // Update existing room in service (mutates the in-memory array)
      const updated: RoomType = {
        ...this.room,
        name:         v.roomType,
        description:  v.description,
        basePrice:    +v.basePrice,
        weekendPrice: v.weekendPrice ? +v.weekendPrice : undefined,
        maxAdults:    +v.maxAdults,
        maxChildren:  +v.maxChildren,
        amenities:    Array.from(this.selectedAmenities),
        status:       this.isActive ? 'available' : 'maintenance'
      };
      // In a real app this calls service.updateRoomType(); for now mutate in-memory
      Object.assign(this.room, updated);
    }
    // Show success feedback then navigate back
    this.saveSuccess = true;
    setTimeout(() => this.router.navigate(['/admin/rooms']), 1200);
  }

  discard() {
    this.router.navigate(['/admin/rooms']);
  }
}
