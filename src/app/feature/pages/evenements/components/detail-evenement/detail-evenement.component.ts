import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, switchMap, map, takeUntil } from 'rxjs';
import {
  Evenement, InscriptionResult
} from '../../models/evenement.model';
import { EvenementService } from '../../service/evenement.service';

@Component({
  selector: 'app-detail-evenement',
  templateUrl: './detail-evenement.component.html',
  styleUrls: ['./detail-evenement.component.scss']
})
export class DetailEvenementComponent implements OnInit, OnDestroy {
  evenement?: Evenement;
  evenementId: string | null = null;

  inscriptionForm!: FormGroup;
  submitting = false;
  inscriptionResult: InscriptionResult | null = null;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private service: EvenementService
  ) {}

  ngOnInit(): void {
    this.initForm();

    this.route.paramMap.pipe(
      map(p => p.get('id')),
      switchMap(id => {
        this.evenementId = id;
        return this.service.getById(id ?? '');
      }),
      takeUntil(this.destroy$)
    ).subscribe(e => this.evenement = e);
  }

  private initForm(): void {
    this.inscriptionForm = this.fb.group({
      nomComplet: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{8,}$/)]],
      email: ['', [Validators.required, Validators.email]],
      quartier: ['', Validators.required],
      nombreParticipants: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      accepteConditions: [false, Validators.requiredTrue]
    });
  }

  onSubmit(): void {
    if (!this.evenement) return;
    if (this.inscriptionForm.invalid) {
      this.inscriptionForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.error = null;

    this.service.inscrire(this.evenement.id, this.inscriptionForm.value)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (r) => {
          this.submitting = false;
          this.inscriptionResult = r;
        },
        error: (e) => {
          this.submitting = false;
          this.error = 'Une erreur est survenue. Réessayez.';
          console.error(e);
        }
      });
  }

  isFieldInvalid(field: string): boolean {
    const c = this.inscriptionForm.get(field);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}