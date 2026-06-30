import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { ClientLayoutComponent } from './layout/client-layout.component';
import { HomeComponent } from './home/home.component';
import { AuthComponent } from './auth/auth.component';
import { RoomsComponent } from './rooms/rooms.component';
import { RoomDetailComponent } from './room-detail/room-detail.component';
import { BookingComponent } from './booking/booking.component';
import { BookingConfirmedComponent } from './booking-confirmed/booking-confirmed.component';
import { MyReservationsComponent } from './my-reservations/my-reservations.component';
import { DiningComponent } from './dining/dining.component';
import { WellnessComponent } from './wellness/wellness.component';
import { AuthGuard } from '../guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: ClientLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'rooms', component: RoomsComponent },
      { path: 'rooms/:id', component: RoomDetailComponent },
      { path: 'booking', component: BookingComponent },
      { path: 'booking/confirmed', component: BookingConfirmedComponent },
      { path: 'my-reservations', component: MyReservationsComponent, canActivate: [AuthGuard] },
      { path: 'dining', component: DiningComponent },
      { path: 'wellness', component: WellnessComponent }
    ]
  },
  { path: 'auth', component: AuthComponent }
];

@NgModule({
  declarations: [
    ClientLayoutComponent,
    HomeComponent,
    AuthComponent,
    RoomsComponent,
    RoomDetailComponent,
    BookingComponent,
    BookingConfirmedComponent,
    MyReservationsComponent,
    DiningComponent,
    WellnessComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ClientModule { }
