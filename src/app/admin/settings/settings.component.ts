import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  activeTab: 'hotel-profile' | 'notifications' | 'user-management' = 'hotel-profile';
  profileSaved = false;
  private saveTimer: any;

  profileForm: FormGroup;

  notifications = [
    { id: 'res',    label: 'New Reservation Alert',   desc: 'Receive an instant alert and email for every new booking.', checked: true  },
    { id: 'checkin',label: 'Guest Check-In/Out',       desc: 'Notify front desk when guests arrive or depart.',           checked: true  },
    { id: 'house',  label: 'Housekeeping Requests',    desc: 'Push alerts to mobile for urgent room service calls.',      checked: false },
    { id: 'audit',  label: 'Nightly Audit Reports',    desc: 'Email daily financial summaries at 3:00 AM.',              checked: true  }
  ];

  staffMembers = [
    { initials: 'JW', name: 'John Wickham',  email: 'j.wickham@papatantan.com', role: 'Admin',      roleClass: 'bg-slate-900 text-white',      lastLogin: 'Today, 08:45 AM',       active: true  },
    { initials: 'ML', name: 'Maria Lopez',   email: 'm.lopez@papatantan.com',   role: 'Manager',    roleClass: 'bg-secondary text-white',      lastLogin: 'Yesterday, 11:20 PM',   active: true  },
    { initials: 'TC', name: 'Tom Chen',      email: 't.chen@papatantan.com',    role: 'Front Desk', roleClass: 'bg-outline text-white',        lastLogin: 'Sep 14, 2024',          active: true  },
    { initials: 'AK', name: 'Anna Kouris',   email: 'a.kouris@papatantan.com',  role: 'Front Desk', roleClass: 'bg-outline text-white',        lastLogin: 'Sep 10, 2024',          active: false }
  ];

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      hotelName: ['Papatantan Luxury Resorts', Validators.required],
      email:     ['management@papatantan.com', [Validators.required, Validators.email]],
      address:   ['128 Ocean View Drive, Luxury Bay'],
      phone:     ['+1 (555) 0123-4567'],
      website:   ['www.papatantan.com']
    });
  }

  saveProfile() {
    if (this.profileForm.valid) {
      this.profileSaved = true;
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(() => this.profileSaved = false, 3000);
    } else {
      this.profileForm.markAllAsTouched();
    }
  }
}
