import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { Reservation } from '../models/reservation';
import { ReservationSuggestion } from '../models/reservation-suggestion';

@Component({
  selector: 'app-reservation-details',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './reservation-details.component.html',
  styleUrl: './reservation-details.component.css'
})
export class ReservationDetailsComponent implements OnInit {
  reservation: Reservation | null = null;
  loading      = false;
  message      = '';
  messageType  = '';
  showConfirm  = false;
  suggestion: ReservationSuggestion | null = null;

  constructor(
    private route: ActivatedRoute,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.reservationService.getById(id).subscribe({
      next: data => { this.reservation = data; this.loading = false; },
      error: ()  => { this.showToast('Réservation introuvable', 'error'); this.loading = false; }
    });
  }

  initiales(): string {
    return this.reservation?.trajet?.depart?.[0]?.toUpperCase() ?? '?';
  }

  confirmerAnnulation() { this.showConfirm = true; }
  annulerAction()       { this.showConfirm = false; }

  annulerReservation() {
    if (!this.reservation) return;
    this.loading = true;
    this.reservationService.annulerEtSuggere(this.reservation.idReservation)
      .subscribe({
        next: data => {
          this.suggestion  = data;
          this.showConfirm = false;
          this.loading     = false;
          this.showToast('Réservation annulée avec succès', 'info');
        },
        error: () => {
          this.showToast('Erreur annulation', 'error');
          this.loading     = false;
          this.showConfirm = false;
        }
      });
  }

  showToast(msg: string, type: string) {
    this.message     = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 4000);
  }
}