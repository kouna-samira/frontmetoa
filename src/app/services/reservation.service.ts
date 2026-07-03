import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation';
import { ReservationSuggestion } from '../models/reservation-suggestion';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private base = 'http://localhost:8081/reservations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.base}/get_all_reservation`);
  }

  getById(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.base}/get_reservation_by_id/${id}`);
  }

  add(clientId: string, trajetId: string): Observable<void> {
    const params = new HttpParams()
      .set('clientId', clientId)
      .set('trajetId', trajetId);
    return this.http.post<void>(`${this.base}/add`, null, { params });
  }


  update(id: string, payload: any): Observable<any> {
    return this.http.put<any>(`${this.base}/update/${id}`, payload);
  }


  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/delete_/${id}`);
  }

  annulerEtSuggere(id: string): Observable<ReservationSuggestion> {
    return this.http.patch<ReservationSuggestion>(
      `${this.base}/annuler suggestion/${id}`, {}
    );
  }
}