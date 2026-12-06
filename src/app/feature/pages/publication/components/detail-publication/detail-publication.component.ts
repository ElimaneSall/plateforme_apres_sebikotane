import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, switchMap, map, takeUntil } from 'rxjs';
import { Publication } from '../../models/publication.model';
import { PublicationService } from '../../service/publication.service';

@Component({
  selector: 'app-detail-publication',
  templateUrl: './detail-publication.component.html',
  styleUrls: ['./detail-publication.component.scss']
})
export class DetailPublicationComponent implements OnInit, OnDestroy {
  publication?: Publication;
  publicationId: string | null = null;
  toastVisible = false;
  toastMessage = '';

  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private service: PublicationService) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      map(p => p.get('id')),
      switchMap(id => {
        this.publicationId = id;
        return this.service.getById(id ?? '');
      }),
      takeUntil(this.destroy$)
    ).subscribe(p => this.publication = p);
  }

  downloadPdf(): void {
    if (!this.publication) return;
    this.toastMessage = `Téléchargement PDF : ${this.publication.titre}`;
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3200);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}