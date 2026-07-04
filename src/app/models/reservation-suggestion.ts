export interface TrajetSuggestion {
  idTrajet: string;
  dateTrajet: string;
  depart: string;
  destination: string;
  prix: number;
  vehiculeNom: string;
  vehiculeTelephone: string;
}

export interface ReservationSuggestion {
  message: string;
  idReservation: string;
  suggestions: TrajetSuggestion[];
}