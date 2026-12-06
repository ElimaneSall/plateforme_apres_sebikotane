// src/app/feature/pages/actualites/components/detail-actualite/detail-actualite.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, switchMap, map, takeUntil } from 'rxjs';
import { Actualite } from '../../models/actualite.model';
import { ActualiteService } from '../../service/actualite.service';

@Component({
  selector: 'app-detail-actualite',
  templateUrl: './detail-actualite.component.html',
  styleUrls: ['./detail-actualite.component.scss']
})
export class DetailActualiteComponent implements OnInit, OnDestroy {
  actualite?: Actualite;
  actualiteId: string | null = null;
  commentairesActives = true;

  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private service: ActualiteService) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      map(p => p.get('id')),
      switchMap(id => {
        this.actualiteId = id;
        return this.service.getById(id ?? '');
      }),
      takeUntil(this.destroy$)
    ).subscribe(a => this.actualite = a);
  }

  toggleCommentaires(): void {
    this.commentairesActives = !this.commentairesActives;
  }

  partagerWhatsApp(titre: string): void {
    const text = encodeURIComponent(titre + ' — APRES DIGITAL');
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}