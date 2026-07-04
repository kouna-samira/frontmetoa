import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Paiement } from '../models/paiement';

@Injectable({
  providedIn: 'root'
})
export class PaiementService {

  private apiUrl = 'http://localhost:8081/api/paiements';

  constructor(private http: HttpClient) { }

  // Tous les paiements
  getAll(): Observable<Paiement[]> {
    return this.http.get<Paiement[]>(
      `${this.apiUrl}/get_all_paiement`
    );
  }

  // Paiement par ID
  getById(id: string): Observable<Paiement> {
    return this.http.get<Paiement>(
      `${this.apiUrl}/get_paiement_by_id/${id}`
    );
  }

  // Ajouter un paiement
  add(paiement: Paiement): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/add_paiement`,
      paiement,
      { responseType: 'text' }
    );
  }

  // Modifier un paiement
  update(id: string, paiement: Paiement): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/update_paiement_by_id/${id}`,
      paiement,
      { responseType: 'text' }
    );
  }

  // Supprimer un paiement
  delete(id: string): Observable<string> {
    return this.http.delete(
      `${this.apiUrl}/delete_paiement/${id}`,
      { responseType: 'text' }
    );
  }

}