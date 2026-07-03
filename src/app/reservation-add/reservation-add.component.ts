import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { ClientService }      from '../services/client.service';
import { TrajetService }      from '../services/trajet.service';
import { Client }             from '../models/client';
import { Trajet }             from '../models/trajet';

@Component({
  selector: 'app-reservation-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reservation-add.component.html',
  styleUrl: './reservation-add.component.css'
})
export class ReservationAddComponent implements OnInit {

  clients:  Client[] = [];
  trajets:  Trajet[] = [];
  loading   = false;
  message   = '';
  messageType = '';

  // Modèle du formulaire — APPROCHE 1 : Template-driven
  formModel = {
    clientId:    '',
    trajetId:    '',
    nombrePlaces: 1
  };

  constructor(
    private router: Router,
    private reservationService: ReservationService,
    private clientService: ClientService,
    private trajetService: TrajetService
  ) {}

  ngOnInit(): void {
    // Charger les clients depuis l'API
    this.clientService.getAll().subscribe({
      next: data  => this.clients = data,
      error: ()   => this.showToast('Erreur chargement clients', 'error')
    });
    // Charger les trajets depuis l'API
    this.trajetService.getAll().subscribe({
      next: data  => this.trajets = data,
      error: ()   => this.showToast('Erreur chargement trajets', 'error')
    });
  }

  // Calcul automatique du prix estimé
  get trajetSelectionne(): Trajet | undefined {
    return this.trajets.find(t => t.idTrajet === this.formModel.trajetId);
  }

  get prixEstime(): number {
    return this.trajetSelectionne
      ? this.trajetSelectionne.prix * this.formModel.nombrePlaces
      : 0;
  }

  decrementer() {
    if (this.formModel.nombrePlaces > 1) this.formModel.nombrePlaces--;
  }
  incrementer() {
    this.formModel.nombrePlaces++;
  }

  // Soumission du formulaire
  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.loading = true;
    this.reservationService.add(
      this.formModel.clientId,
      this.formModel.trajetId
    ).subscribe({
      next: () => {
        this.showToast('Réservation créée avec succès !', 'success');
        form.resetForm({ nombrePlaces: 1 });
        this.loading = false;
        setTimeout(() => this.router.navigate(['/reservations']), 1500);
      },
      error: (err: any) => {
        this.showToast(err.error?.message || 'Erreur lors de la création', 'error');
        this.loading = false;
      }
    });
  }

  showToast(msg: string, type: string) {
    this.message     = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 4000);
  }
}