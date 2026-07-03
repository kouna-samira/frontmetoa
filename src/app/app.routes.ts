import { Routes } from '@angular/router';
import { ReservationListComponent }    from './reservation-list/reservation-list.component';
import { ReservationAddComponent }     from './reservation-add/reservation-add.component';
import { ReservationDetailsComponent } from './reservation-details/reservation-details.component';
import { ReservationModifiComponent }  from './reservation-modifi/reservation-modifi.component';

export const routes: Routes = [
  { path: 'reservations',              component: ReservationListComponent },
  { path: 'reservations/ajouter',      component: ReservationAddComponent },
  { path: 'reservations/modifier/:id', component: ReservationModifiComponent },
  { path: 'reservations/:id',          component: ReservationDetailsComponent },
  { path: '**',                        redirectTo: '' }
];