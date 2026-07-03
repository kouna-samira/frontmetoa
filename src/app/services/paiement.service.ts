import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Paiement } from '../models/paiement';

@Injectable({ providedIn: 'root' })
export class PaiementService {
  private base = 'http://localhost:8081/paiements';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Paiement[]> {
    return this.http.get<Paiement[]>(`${this.base}/get_all`);
  }

  add(reservationId: string, montant: number): Observable<void> {
    const params = new HttpParams()
      .set('reservationId', reservationId)
      .set('montant', montant.toString());
    return this.http.post<void>(`${this.base}/add`, null, { params });
  }
}