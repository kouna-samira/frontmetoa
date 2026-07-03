import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reservation-details.component.html',
  styleUrl: './reservation-details.component.css'
})
export class ReservationDetailsComponent implements OnInit {
  reservation: Reservation | null = null;
  loading     = false;
  message     = '';
  messageType = '';

  // Pour la suggestion après annulation
  suggestion: any = null;
  showConfirm = false;

  constructor(
    private route: ActivatedRoute,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.reservationService.getById(id).subscribe({
      next: data => {
        this.reservation = data;
        this.loading = false;
      },
      error: () => {
        this.showToast('Réservation introuvable', 'error');
        this.loading = false;
      }
    });
  }

  initiales(): string {
    const p = this.reservation?.client?.prenom?.[0] ?? '?';
    const n = this.reservation?.client?.nom?.[0]    ?? '';
    return (p + n).toUpperCase();
  }

  // Annuler + suggestion de trajet alternatif
  confirmerAnnulation() { this.showConfirm = true; }
  annulerAction()       { this.showConfirm = false; }

  annulerReservation() {
    if (!this.reservation) return;
    this.loading = true;
    this.reservationService.annulerEtSuggere(this.reservation.idReservation)
      .subscribe({
        next: (data) => {
          this.suggestion  = data;
          this.showConfirm = false;
          this.loading     = false;
          this.showToast('Réservation annulée avec succès', 'info');
        },
        error: () => {
          this.showToast('Erreur lors de l\'annulation', 'error');
          this.loading = false;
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