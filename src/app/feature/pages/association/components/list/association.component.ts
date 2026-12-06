import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { AssociationInfo } from '../../models/association.model';
import { AssociationService } from '../../service/association.service';

@Component({
  selector: 'app-association',
  templateUrl: './association.component.html',
  styleUrls: ['./association.component.scss']
})
export class AssociationComponent implements OnInit, OnDestroy {
  info?: AssociationInfo;
  loading = false;

  toastVisible = false;
  toastMessage = '';

  private destroy$ = new Subject<void>();

  constructor(private service: AssociationService) {}

  ngOnInit(): void {
    this.loading = true;
    this.service.getInfo()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (i) => { this.info = i; this.loading = false; },
        error: (e) => { console.error(e); this.loading = false; }
      });
  }

  onConsulterDoc(titre: string): void {
    this.toastMessage = `Préparation du document : ${titre}`;
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3200);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}