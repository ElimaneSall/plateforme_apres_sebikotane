// action-list.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs';
import { Action, DomaineAction, TypeAction } from '../../models/action.model';
import { ActionFilter, DEFAULT_FILTER } from '../../models/action-filter.model';
import { ActionService } from '../../service/action.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-action',
  templateUrl: './action.component.html',
  styleUrls: ['./action.component.scss']
})
export class ActionComponent implements OnInit, OnDestroy {
  filter: ActionFilter = { ...DEFAULT_FILTER };
  actions: Action[] = [];
  loading = false;

  // listes pour les selects
  domaines: { value: DomaineAction; label: string }[] = [
    { value: 'education',     label: 'Éducation' },
    { value: 'sante',         label: 'Santé' },
    { value: 'environnement', label: 'Environnement' },
    { value: 'numerique',     label: 'Numérique' },
    { value: 'social',        label: 'Social' },
    { value: 'citoyennete',   label: 'Citoyenneté' },
    { value: 'sport',         label: 'Sport et culture' }
  ];
  types: { value: TypeAction; label: string }[] = [
    { value: 'atelier',   label: 'Atelier / Formation' },
    { value: 'campagne',  label: 'Campagne terrain' },
    { value: 'evenement', label: 'Événement / Concours' }
  ];
  annees = ['2026', '2025', '2024'];

  // chips actives
  activeDomaine: DomaineAction | 'all' = 'all';

  private search$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private service: ActionService, private router: Router) {}

  ngOnInit(): void {
    // recherche avec debounce
    this.search$.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(q => {
      this.filter = { ...this.filter, q };
      this.load();
    });

    this.load();
  }

  load(): void {
    this.loading = true;
    this.service.getAll(this.filter)
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.actions = list;
        this.loading = false;
      });
  }

  // --- chips domaine ---
  setDomaine(d: DomaineAction | 'all'): void {
    this.activeDomaine = d;
    this.filter = { ...this.filter, domaine: d };
    this.load();
  }

  // --- selects ---
  onSearch(term: string): void { this.search$.next(term); }
  onAnneeChange(v: string): void {
    this.filter = { ...this.filter, annee: v };
    this.load();
  }
  onDomaineSelectChange(v: string): void {
    this.filter = { ...this.filter, domaine: v as DomaineAction | 'all' };
    this.load();
  }
  onTypeChange(v: string): void {
    this.filter = { ...this.filter, type: v as TypeAction | 'all' };
    this.load();
  }

  trackById(_: number, a: Action): string { return a.id; }

  goDetail(id: string): void { this.router.navigate(['/actions', id]); }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}