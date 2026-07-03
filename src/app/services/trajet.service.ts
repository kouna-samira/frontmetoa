import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trajet } from '../models/trajet';

@Injectable({ providedIn: 'root' })
export class TrajetService {
  private base = 'http://localhost:8081/api/trajets';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Trajet[]> {
    return this.http.get<Trajet[]>(`${this.base}/get_all_trajet`);
  }
}