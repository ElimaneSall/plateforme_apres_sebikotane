import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { DonService } from '../../service/don.service';
import {
  Affectation, AffectationOption, DonResult, MontantPredefini,
  MoyenPaiement, PaiementOption
} from '../../models/don.model';
import { CampagneFinancement } from '../../models/campagne.model';

@Component({
  selector: 'app-make-don',
  templateUrl: './make-don.component.html',
  styleUrls: ['./make-don.component.scss'],
})
export class MakeDonComponent implements OnInit, OnDestroy {
  // Config
  montants: MontantPredefini[] = [];
  affectations: AffectationOption[] = [];
  paiements: PaiementOption[] = [];

  // Campagnes
  campagnes: CampagneFinancement[] = [];

  // Formulaire
  donForm!: FormGroup;
  montantSelectionne: number | null = 10000;

  submitting = false;
  donResult: DonResult | null = null;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private service: DonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.montants = this.service.getMontantsPredefinis();
    this.affectations = this.service.getAffectations();
    this.paiements = this.service.getPaiements();

    this.initForm();

    this.service.getCampagnes()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => this.campagnes = list);
  }

  public initForm(): void {
    this.donForm = this.fb.group({
      montant: [10000, [Validators.required, Validators.min(500)]],
      affectation: ['general' as Affectation, Validators.required],
      moyenPaiement: ['wave' as MoyenPaiement, Validators.required],
      anonyme: [false]
    });
  }

  // Sélection d'un montant prédéfini
  selectMontant(m: MontantPredefini): void {
    this.montantSelectionne = m.valeur;
    this.donForm.patchValue({ montant: m.valeur });
  }

  // « Montant libre » → focus sur l'input
  focusCustom(input: HTMLInputElement): void {
    this.montantSelectionne = null;
    input.focus();
    input.select();
  }

  // Mise à jour manuelle du montant
  onMontantChange(value: string): void {
    const n = Number(value);
    this.donForm.patchValue({ montant: isNaN(n) ? 0 : n });
    this.montantSelectionne = this.montants.find(m => m.valeur === n)?.valeur ?? null;
  }

  selectAffectation(a: Affectation): void {
    this.donForm.patchValue({ affectation: a });
  }

  selectPaiement(p: MoyenPaiement): void {
    this.donForm.patchValue({ moyenPaiement: p });
  }

  // Soumission
  onValider(): void {
    if (this.donForm.invalid) {
      this.donForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.error = null;

    this.service.soumettreDon(this.donForm.value)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (r) => {
          this.submitting = false;
          this.donResult = r;
          // Option A : naviguer vers une page de confirmation dédiée
          // this.router.navigate(['/faire-don/confirmation'], { state: { don: r } });
          // Option B : afficher une confirmation inline (par défaut ici)
        },
        error: (e) => {
          this.submitting = false;
          this.error = 'Une erreur est survenue. Réessayez plus tard.';
          console.error(e);
        }
      });
  }

  // Helpers template
  isSelectedMontant(m: MontantPredefini): boolean {
    return this.montantSelectionne === m.valeur;
  }
  isSelectedAffectation(a: Affectation): boolean {
    return this.donForm.get('affectation')?.value === a;
  }
  isSelectedPaiement(p: MoyenPaiement): boolean {
    return this.donForm.get('moyenPaiement')?.value === p;
  }
  formatMontant(n: number): string {
    return new Intl.NumberFormat('fr-FR').format(n);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

