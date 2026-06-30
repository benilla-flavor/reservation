import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html'
})
export class ReportsComponent {
  activeRange: 'monthly' | 'weekly' = 'monthly';

  topCustomers = [
    { initials: 'SM', name: 'Sophia Miller', email: 'smiller.luxury@mail.com', stays: 12, badge: 'VIP Elite', badgeClass: 'bg-green-100 text-green-700', revenue: '$42,850.00' },
    { initials: 'JW', name: 'James White', email: 'j.white@corporate.co', stays: 8, badge: 'Corporate', badgeClass: 'bg-blue-100 text-blue-700', revenue: '$28,120.50' },
    { initials: 'RC', name: 'Robert Chen', email: 'robert.chen@techglobal.com', stays: 6, badge: 'Platinum', badgeClass: 'bg-secondary-container text-primary', revenue: '$19,400.00' },
    { initials: 'EK', name: 'Elena Kostic', email: 'elena.k@design.eu', stays: 4, badge: 'Standard', badgeClass: 'bg-surface-container-high text-on-surface-variant', revenue: '$12,200.00' }
  ];

  roomTypes = [
    { label: 'Presidential Suite', pct: 45, color: 'bg-primary' },
    { label: 'Deluxe Ocean', pct: 30, color: 'bg-secondary-container' },
    { label: 'Garden Villa', pct: 25, color: 'bg-luxury-gold' }
  ];

  // Fake bar chart data
  occupancyBars = [
    { day: 'M', pct: 80 }, { day: 'T', pct: 90 }, { day: 'W', pct: 60 },
    { day: 'T', pct: 85 }, { day: 'F', pct: 95 }, { day: 'S', pct: 100 }, { day: 'S', pct: 40 }
  ];
}
