// action-detail.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, switchMap, map, takeUntil } from 'rxjs';
import { Action } from '../../models/action.model';
import { ActionService } from '../../service/action.service';

@Component({
  selector: 'app-detail-action',
  templateUrl: './detail-action.component.html',
  styleUrls: ['./detail-action.component.scss']
})
export class DetailActionComponent implements OnInit, OnDestroy {
  action?: Action;
  actionId: string | null = null;
  toastPdfVisible = false;

  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private service: ActionService) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      map(p => p.get('id')),
      switchMap(id => {
        this.actionId = id;
        return this.service.getById(id ?? '');
      }),
      takeUntil(this.destroy$)
    ).subscribe(a => this.action = a);
  }

  downloadPdf(): void {
    this.toastPdfVisible = true;
    setTimeout(() => this.toastPdfVisible = false, 3200);
  }

  shareWhatsApp(titre: string): void {
    const text = encodeURIComponent(`Découvrez « ${titre} » — APRES Sébikotane`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}