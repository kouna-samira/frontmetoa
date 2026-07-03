import { Reservation } from './reservation';
import { Trajet } from './trajet';

export interface ReservationSuggestion {
  reservationAnnulee: Reservation;
  trajetSuggere: Trajet;
}