import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { TrajetService }      from '../services/trajet.service';
import { Trajet }             from '../models/trajet';

@Component({
  selector: 'app-reservation-modifi',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './reservation-modifi.component.html',
  styleUrl: './reservation-modifi.component.css'
})
export class ReservationModifiComponent implements OnInit {

  // ✅ APPROCHE 2 : Reactive Form
  form!: FormGroup;
  trajets:    Trajet[] = [];
  loading     = false;
  resaId      = '';
  message     = '';
  messageType = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private reservationService: ReservationService,
    private trajetService: TrajetService
  ) {}

  ngOnInit(): void {
    this.resaId = this.route.snapshot.paramMap.get('id')!;

    this.form = this.fb.group({
      trajetId:     ['', Validators.required],
      nombrePlaces: [1,  [Validators.required, Validators.min(1), Validators.max(10)]],
      statut:       ['', Validators.required]
    });

    this.trajetService.getAll().subscribe({
      next: data => this.trajets = data,
      error: ()  => this.showToast('Erreur chargement trajets', 'error')
    });

    this.loading = true;
    this.reservationService.getById(this.resaId).subscribe({
      next: r => {
        this.form.patchValue({
          trajetId:     r.trajet?.idTrajet ?? '',
          nombrePlaces: r.nombrePlaces,
          statut:       r.statut ?? 'En attente'
        });
        this.loading = false;
      },
      error: () => {
        this.showToast('Erreur chargement réservation', 'error');
        this.loading = false;
      }
    });
  }

  get f() { return this.form.controls; }

  get prixEstime(): number {
    const t = this.trajets.find(t => t.idTrajet === this.form.value.trajetId);
    return t ? t.prix * (this.form.value.nombrePlaces || 1) : 0;
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.reservationService.update(this.resaId, this.form.value).subscribe({
      next: () => {
        this.showToast('Réservation modifiée avec succès !', 'success');
        this.loading = false;
        setTimeout(() => this.router.navigate(['/reservations']), 1500);
      },
      error: (err: any) => {
        this.showToast(err.error?.message || 'Erreur modification', 'error');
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