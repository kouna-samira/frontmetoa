import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css'
})
export class ReservationListComponent implements OnInit {
  reservations: Reservation[] = [];
  filtered:     Reservation[] = [];
  loading       = false;
  message       = '';
  messageType   = '';
  search        = '';
  filtreStatut  = 'Tous les statuts';
  showConfirmId: string | null = null;

  constructor(private reservationService: ReservationService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.reservationService.getAll().subscribe({
      next: data => {
        this.reservations = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.showToast('Erreur lors du chargement', 'error');
        this.loading = false;
      }
    });
  }

  applyFilter() {
    this.filtered = this.reservations.filter(r => {
      const client = `${r.client?.prenom ?? ''} ${r.client?.nom ?? ''}`.toLowerCase();
      const trajet = `${r.trajet?.depart ?? ''} ${r.trajet?.destination ?? ''}`.toLowerCase();
      const matchS  = this.search === '' ||
        client.includes(this.search.toLowerCase()) ||
        trajet.includes(this.search.toLowerCase());
      const matchSt = this.filtreStatut === 'Tous les statuts' ||
        r.statut === this.filtreStatut;
      return matchS && matchSt;
    });
  }

  onSearch(val: string)  { this.search = val;       this.applyFilter(); }
  onStatut(val: string)  { this.filtreStatut = val; this.applyFilter(); }

  confirmerSuppr(id: string) { this.showConfirmId = id; }
  annulerSuppr()             { this.showConfirmId = null; }

  supprimer() {
    if (!this.showConfirmId) return;
    this.reservationService.delete(this.showConfirmId).subscribe({
      next: () => {
        this.showToast('Réservation supprimée avec succès', 'info');
        this.showConfirmId = null;
        this.load();
      },
      error: () => this.showToast('Erreur lors de la suppression', 'error')
    });
  }

  showToast(msg: string, type: string) {
    this.message     = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 4000);
  }

  initiales(r: Reservation): string {
    const p = r.client?.prenom?.[0] ?? '?';
    const n = r.client?.nom?.[0]    ?? '';
    return (p + n).toUpperCase();
  }

  couleurAvatar(r: Reservation): string {
    const colors = ['#e91e8c','#7c3aed','#2563eb','#059669','#d97706'];
    const code   = r.client?.nom?.charCodeAt(0) ?? 0;
    return colors[code % colors.length];
  }
}