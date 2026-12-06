// src/app/feature/pages/domaines/components/list/domaines.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { Domaine } from '../../models/domaine.model';
import { DomaineService } from '../../service/domaine.service';

@Component({
  selector: 'app-domaines',
  templateUrl: './domaines.component.html',
  styleUrls: ['./domaines.component.scss']
})
export class DomainesComponent implements OnInit, OnDestroy {
  domaines: Domaine[] = [];
  loading = false;

  private destroy$ = new Subject<void>();

  constructor(private service: DomaineService) {}

  ngOnInit(): void {
    this.loading = true;
    this.service.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.domaines = list;
        this.loading = false;
      });
  }

  trackById(_: number, d: Domaine): string { return d.id; }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}