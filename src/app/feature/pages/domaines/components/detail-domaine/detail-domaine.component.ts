// src/app/feature/pages/domaines/components/detail-domaine/detail-domaine.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, switchMap, map, takeUntil } from 'rxjs';
import { Domaine, DomaineId } from '../../models/domaine.model';
import { DomaineService } from '../../service/domaine.service';

@Component({
  selector: 'app-detail-domaine',
  templateUrl: './detail-domaine.component.html',
  styleUrls: ['./detail-domaine.component.scss']
})
export class DetailDomaineComponent implements OnInit, OnDestroy {
  domaine?: Domaine;
  domaineId: string | null = null;
  domainesListe: { id: DomaineId; nomCourt: string }[] = [];

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: DomaineService
  ) {}

  ngOnInit(): void {
    // liste pour le sélecteur de chips
    this.service.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.domainesListe = list.map(d => ({ id: d.id, nomCourt: d.nomCourt }));
      });

    // lecture du paramètre :id + chargement
    this.route.paramMap.pipe(
      map(p => p.get('id')),
      switchMap(id => {
        this.domaineId = id;
        return this.service.getById(id ?? '');
      }),
      takeUntil(this.destroy$)
    ).subscribe(d => this.domaine = d);
  }

  selectDomaine(id: DomaineId): void {
    this.router.navigate(['/domaines', id]);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}