import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { Publication, CategoriePublication } from '../../models/publication.model';
import { PublicationFilter, DEFAULT_FILTER, TriPublication } from '../../models/publication-filter.model';
import { PublicationService } from '../../service/publication.service';

@Component({
  selector: 'app-publication',
  templateUrl: './publication.component.html',
  styleUrls: ['./publication.component.scss']
})
export class PublicationComponent implements OnInit, OnDestroy {
  filter: PublicationFilter = { ...DEFAULT_FILTER };
  publications: Publication[] = [];
  loading = false;

  activeCat: CategoriePublication | 'all' = 'all';

  annees: string[] = [];
  auteurs: string[] = [];
  categories: { value: string; label: string }[] = [];

  triOptions: { value: TriPublication; label: string }[] = [
    { value: 'date-desc', label: 'Tri : Plus récents' },
    { value: 'relevance', label: 'Tri : Pertinence' }
  ];

  toastVisible = false;
  toastMessage = '';

  private search$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private service: PublicationService) {}

  ngOnInit(): void {
    this.annees = this.service.getAnnees();
    this.auteurs = this.service.getAuteurs();
    this.categories = this.service.getCategories();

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
        this.publications = list;
        this.loading = false;
      });
  }

  setCategorie(c: CategoriePublication | 'all'): void {
    this.activeCat = c;
    this.filter = { ...this.filter, categorie: c };
    this.load();
  }

  onSearch(term: string): void { this.search$.next(term); }
  onAnneeChange(v: string): void {
    this.filter = { ...this.filter, annee: v };
    this.load();
  }
  onAuteurChange(v: string): void {
    this.filter = { ...this.filter, auteur: v };
    this.load();
  }
  onTriChange(v: string): void {
    this.filter = { ...this.filter, tri: v as TriPublication };
    this.load();
  }

  trackById(_: number, p: Publication): string { return p.id; }

  downloadPdf(p: Publication): void {
    this.toastMessage = `Téléchargement PDF : ${p.titre}`;
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3200);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}