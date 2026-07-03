import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client } from '../models/client';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private base = 'http://localhost:8081/api/clients';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.base}/get_all_client`);
  }

  getById(id: string): Observable<Client> {
    return this.http.get<Client>(`${this.base}/get_client_by_id/${id}`);
  }

  add(client: any): Observable<string> {
    return this.http.post(`${this.base}/add`, client, { responseType: 'text' });
  }

  update(id: string, client: any): Observable<string> {
    return this.http.patch(`${this.base}/update_by_id/${id}`, client, { responseType: 'text' });
  }

  delete(id: string): Observable<string> {
    return this.http.delete(`${this.base}/delette_client/${id}`, { responseType: 'text' });
  }
}