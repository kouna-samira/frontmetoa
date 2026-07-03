import { Client } from './client';
import { Trajet } from './trajet';

export interface Reservation {
  idReservation: string;
  dateReservation: string;
  nombrePlaces: number;
  prix: number;
  statut?: string;
  trajet: Trajet;
  client?: Client;
}