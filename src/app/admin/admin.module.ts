import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AdminLayoutComponent } from './layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ManageReservationsComponent } from './manage-reservations/manage-reservations.component';
import { RoomInventoryComponent } from './room-inventory/room-inventory.component';
import { RoomEditorComponent } from './room-editor/room-editor.component';
import { AmenitiesComponent } from './amenities/amenities.component';
import { PricingComponent } from './pricing/pricing.component';
import { ReportsComponent } from './reports/reports.component';
import { SettingsComponent } from './settings/settings.component';
import { AdminGuard } from '../guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AdminGuard],   // ← protects entire admin portal
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',    component: DashboardComponent },
      { path: 'reservations', component: ManageReservationsComponent },
      { path: 'rooms',        component: RoomInventoryComponent },
      { path: 'rooms/edit',   component: RoomEditorComponent },
      { path: 'rooms/edit/:id', component: RoomEditorComponent },
      { path: 'amenities',    component: AmenitiesComponent },
      { path: 'pricing',      component: PricingComponent },
      { path: 'reports',      component: ReportsComponent },
      { path: 'settings',     component: SettingsComponent }
    ]
  }
];

@NgModule({
  declarations: [
    AdminLayoutComponent,
    DashboardComponent,
    ManageReservationsComponent,
    RoomInventoryComponent,
    RoomEditorComponent,
    AmenitiesComponent,
    PricingComponent,
    ReportsComponent,
    SettingsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule, ReactiveFormsModule, FormsModule]
})
export class AdminModule { }
