import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { AdhesionService } from '../../service/adhesion.service';
import { AvantageAdhesion, EtapeAdhesion } from '../../models/adhesion.model';

@Component({
  selector: 'app-adhesion',
  templateUrl: './adhesion.component.html',
  styleUrls: ['./adhesion.component.scss']
})
export class DevenirMembreComponent implements OnInit, OnDestroy {
  // Config statique
  avantages: AvantageAdhesion[] = [];
  etapes: EtapeAdhesion[] = [];
  domainesInteret: string[] = [];
  disponibilites: string[] = [];
  preferences: string[] = [];

  // État du formulaire
  stepCourante = 1;
  adhesionForm!: FormGroup;
  benevolatForm!: FormGroup;

  mineur = false;
  submittingAdhesion = false;
  submittingBenevolat = false;
  adhesionOk = false;
  benevolatOk = false;
  adhesionError: string | null = null;
  benevolatError: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private service: AdhesionService) {}

  ngOnInit(): void {
    this.avantages = this.service.getAvantages();
    this.etapes = this.service.getEtapes();
    this.domainesInteret = this.service.getDomainesInteret();
    this.disponibilites = this.service.getDisponibilites();
    this.preferences = this.service.getPreferences();

    this.initForms();
  }

  private initForms(): void {
    this.adhesionForm = this.fb.group({
      // Étape 1
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{8,}$/)]],
      email: ['', [Validators.required, Validators.email]],
      quartier: ['', Validators.required],
      statut: ['', Validators.required],
      mineur: [false],
      tuteurNom: [''],
      tuteurTelephone: [''],

      // Étape 2
      competences: [''],
      domaineInteret: [this.domainesInteret[0] ?? ''],
      experiences: [''],

      // Étape 3
      motivation: [''],
      disponibilites: [this.disponibilites[0] ?? ''],
      preference: [this.preferences[0] ?? ''],

      // Étape 4
      accepteStatuts: [false, Validators.requiredTrue],
      accepteDonnees: [false, Validators.requiredTrue]
    });

    this.benevolatForm = this.fb.group({
      nomComplet: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{8,}$/)]],
      competence: ['', Validators.required]
    });

    // Synchronise le flag mineur
    this.adhesionForm.get('mineur')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(v => this.mineur = !!v);
  }

  // ---------- Navigation étapes ----------
  goStep(n: number): void {
    if (n < 1 || n > 4) return;

    // Empêche d'aller plus loin si l'étape courante est invalide
    if (n > this.stepCourante && !this.etapeEstValide(this.stepCourante)) {
      this.marquerTouchedEtape(this.stepCourante);
      return;
    }
    this.stepCourante = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private etapeEstValide(step: number): boolean {
    const f = this.adhesionForm;
    switch (step) {
      case 1:
        const baseOk = ['nom', 'prenom', 'telephone', 'email', 'quartier', 'statut']
          .every(k => f.get(k)?.valid);
        if (!baseOk) return false;
        if (this.mineur) {
          const tuteurOk = f.get('tuteurNom')?.value && f.get('tuteurTelephone')?.value;
          if (!tuteurOk) return false;
        }
        return true;
      case 2:
        return true; // champs facultatifs
      case 3:
        return true; // champs facultatifs
      case 4:
        return !!f.get('accepteStatuts')?.value && !!f.get('accepteDonnees')?.value;
      default:
        return false;
    }
  }

  private marquerTouchedEtape(step: number): void {
    const map: Record<number, string[]> = {
      1: ['nom', 'prenom', 'telephone', 'email', 'quartier', 'statut', 'tuteurNom', 'tuteurTelephone'],
      4: ['accepteStatuts', 'accepteDonnees']
    };
    map[step]?.forEach(k => this.adhesionForm.get(k)?.markAsTouched());
  }

  isFieldInvalid(form: FormGroup, field: string): boolean {
    const c = form.get(field);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  // ---------- Soumission adhésion ----------
  onSubmitAdhesion(): void {
    if (this.adhesionForm.invalid) {
      this.adhesionForm.markAllAsTouched();
      return;
    }
    this.submittingAdhesion = true;
    this.adhesionError = null;

    const payload = this.adhesionForm.value;

    this.service.soumettreAdhesion(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.submittingAdhesion = false;
          this.adhesionOk = true;
          this.adhesionForm.reset();
          this.mineur = false;
          this.stepCourante = 1;
        },
        error: (e) => {
          this.submittingAdhesion = false;
          this.adhesionError = 'Une erreur est survenue. Réessayez plus tard.';
          console.error(e);
        }
      });
  }

  // ---------- Soumission bénévolat ----------
  onSubmitBenevolat(): void {
    if (this.benevolatForm.invalid) {
      this.benevolatForm.markAllAsTouched();
      return;
    }
    this.submittingBenevolat = true;
    this.benevolatError = null;

    this.service.soumettreBenevolat(this.benevolatForm.value)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.submittingBenevolat = false;
          this.benevolatOk = true;
          this.benevolatForm.reset();
        },
        error: (e) => {
          this.submittingBenevolat = false;
          this.benevolatError = 'Une erreur est survenue. Réessayez plus tard.';
          console.error(e);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}