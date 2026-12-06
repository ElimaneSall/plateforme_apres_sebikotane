// src/app/feature/pages/actualites/components/list/actualites.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { Actualite, CategorieActualite } from '../../models/actualite.model';
import { ActualiteFilter, DEFAULT_FILTER } from '../../models/actualite-filter.model';
import { ActualiteService } from '../../service/actualite.service';

@Component({
  selector: 'app-actualites',
  templateUrl: './actualites.component.html',
  styleUrls: ['./actualites.component.scss']
  // ⬅️ standalone: true SUPPRIMÉ
})
export class ActualitesComponent implements OnInit, OnDestroy {
  filter: ActualiteFilter = { ...DEFAULT_FILTER };

  une?: Actualite;
  articles: Actualite[] = [];
  archives: { annee: string; count: number }[] = [];
  archivesOptions: { value: string; label: string }[] = [
    { value: '2026-11', label: 'Novembre 2026' },
    { value: '2026-10', label: 'Octobre 2026' },
    { value: '2026-09', label: 'Septembre 2026' }
  ];

  activeCat: CategorieActualite | 'all' = 'all';
  loading = false;

  categories: { value: CategorieActualite; label: string }[] = [
    { value: 'education',       label: 'Éducation' },
    { value: 'sante',           label: 'Santé' },
    { value: 'environnement',   label: 'Environnement' },
    { value: 'jeunesse',        label: 'Jeunesse' },
    { value: 'innovation',      label: 'Innovation' },
    { value: 'solidarite',      label: 'Solidarité' },
    { value: 'vie-associative', label: 'Vie associative' }
  ];

  private search$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private service: ActualiteService, private router: Router) {}

  ngOnInit(): void {
    this.search$.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(q => {
      this.filter = { ...this.filter, q };
      this.load();
    });

    this.service.getUne().pipe(takeUntil(this.destroy$))
      .subscribe(u => this.une = u);

    this.archives = this.service.getArchivesCount();
    this.load();
  }

  load(): void {
    this.loading = true;
    this.service.getAll(this.filter)
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        // exclut l'article à la une de la grille
        this.articles = list.filter(a => !a.aLaUne);
        this.loading = false;
      });
  }

  setCategorie(c: CategorieActualite | 'all'): void {
    this.activeCat = c;
    this.filter = { ...this.filter, categorie: c };
    this.load();
  }

  onSearch(term: string): void { this.search$.next(term); }

  onArchiveChange(v: string): void {
    this.filter = { ...this.filter, archiveYM: v };
    this.load();
  }

  trackById(_: number, a: Actualite): string { return a.id; }

  goDetail(id: string): void { this.router.navigate(['/actualites', id]); }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}