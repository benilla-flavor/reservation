import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../reservation/reservation.service';
import { RoomType, SeasonalPricing } from '../../models/reservation';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html'
})
export class PricingComponent implements OnInit {
  rooms: RoomType[] = [];
  seasonal: SeasonalPricing[] = [];
  saveIndicator = '';
  saveVisible = false;
  private saveTimer: any;

  // Editable price rows — keyed by room id
  editedPrices: Record<string, { base: number; weekend: number; surge: number }> = {};

  kpis = [
    { label: 'Active Multiplier', value: '1.25x', sub: 'High Season (June–Aug)', icon: 'trending_up', color: 'text-primary' },
    { label: 'Avg. ADR',          value: '$1,420', sub: '+8% from last month',   icon: 'payments',    color: 'text-tertiary' },
    { label: 'Weekend Peak',      value: '+15%',   sub: 'Automatic Fri–Sun',     icon: 'event_busy',  color: 'text-secondary' },
    { label: 'Dynamic Yield',     value: 'ON',     sub: 'AI-automated adj.',     icon: 'bolt',        color: 'text-primary' }
  ];

  holidayOverride = true;

  constructor(private reservationService: ReservationService) {}

  ngOnInit() {
    this.rooms   = this.reservationService.getRoomTypes();
    this.seasonal = this.reservationService.getSeasonalPricing();
    // Populate editable prices from current data
    this.rooms.forEach(r => {
      this.editedPrices[r.id] = {
        base:    r.basePrice,
        weekend: r.weekendPrice ?? r.basePrice,
        surge:   25
      };
    });
  }

  getBase(id: string): number    { return this.editedPrices[id]?.base    ?? 0; }
  getWeekend(id: string): number { return this.editedPrices[id]?.weekend ?? 0; }
  getSurge(id: string): number   { return this.editedPrices[id]?.surge   ?? 0; }

  onBaseChange(id: string, val: string) {
    this.editedPrices[id].base = +val;
    this.triggerSave();
  }

  onWeekendChange(id: string, val: string) {
    this.editedPrices[id].weekend = +val;
    this.triggerSave();
  }

  onSurgeChange(id: string, val: string) {
    this.editedPrices[id].surge = +val;
    this.triggerSave();
  }

  triggerSave() {
    this.saveIndicator = 'Saving changes...';
    this.saveVisible   = true;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveIndicator = 'All changes saved ✓';
      setTimeout(() => this.saveVisible = false, 2000);
    }, 900);
  }

  multiplierWidth(id: string): string {
    const base = this.editedPrices[id]?.base ?? 0;
    return `${Math.min((base / 3000) * 100, 100)}%`;
  }

  toggleHoliday() {
    this.holidayOverride = !this.holidayOverride;
  }
}
