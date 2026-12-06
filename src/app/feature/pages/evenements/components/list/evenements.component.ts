import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import {
  DomaineEvenement, Evenement, EvenementFilter
} from '../../models/evenement.model';
import { DEFAULT_FILTER } from '../../models/evenement-filter.model';
import { EvenementService } from '../../service/evenement.service';

type VueMode = 'list' | 'cal';

@Component({
  selector: 'app-evenements',
  templateUrl: './evenements.component.html',
  styleUrls: ['./evenements.component.scss']
})
export class EvenementsComponent implements OnInit, OnDestroy {
  filter: EvenementFilter = { ...DEFAULT_FILTER };
  evenements: Evenement[] = [];
  loading = false;

  domaineOptions: { value: string; label: string }[] = [];
  periodeOptions: { value: string; label: string }[] = [];

  vue: VueMode = 'list';
  // Calendrier : jours du mois affiché (démo décembre 2026)
  calendrierMois = 'Décembre 2026';
  calendrierJours: (number | null)[] = [];
  evenementsParJour: Record<number, Evenement[]> = {};

  private destroy$ = new Subject<void>();

  constructor(private service: EvenementService) {}

  ngOnInit(): void {
    this.domaineOptions = [{ value: 'all', label: 'Tous les domaines' }, ...this.service.getDomaines()];
    this.periodeOptions = [{ value: 'all', label: 'Toutes les périodes' }, ...this.service.getPeriodes()];

    this.buildCalendrier();
    this.load();
  }

  load(): void {
    this.loading = true;
    this.service.getAll(this.filter)
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.evenements = list;
        this.indexEvenementsParJour();
        this.loading = false;
      });
  }

  onDomaineChange(v: string): void {
    this.filter = { ...this.filter, domaine: v as DomaineEvenement | 'all' };
    this.load();
  }
  onPeriodeChange(v: string): void {
    this.filter = { ...this.filter, periode: v };
    this.load();
  }

  toggleView(v: VueMode): void { this.vue = v; }

  trackById(_: number, e: Evenement): string { return e.id; }

  // ---------- Calendrier ----------
  private buildCalendrier(): void {
    // Décembre 2026 : 31 jours, commence un mardi (index 1 si lundi=0)
    this.calendrierJours = [];
    for (let i = 0; i < 1; i++) this.calendrierJours.push(null); // décalage
    for (let d = 1; d <= 31; d++) this.calendrierJours.push(d);
  }

  private indexEvenementsParJour(): void {
    this.evenementsParJour = {};
    this.evenements.forEach(e => {
      const [y, m, d] = e.date.split('-').map(Number);
      if (y === 2026 && m === 12) {
        (this.evenementsParJour[d] ??= []).push(e);
      }
    });
  }

  evenementsDuJour(jour: number): Evenement[] {
    return this.evenementsParJour[jour] ?? [];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}