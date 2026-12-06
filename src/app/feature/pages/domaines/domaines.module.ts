// domaines.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DomainesRoutingModule } from './domaines-routing.module';
import { DomainesComponent } from './components/list/domaines.component';
import { DetailDomaineComponent } from './components/detail-domaine/detail-domaine.component';
import { DomaineService } from './service/domaine.service';

@NgModule({
  declarations: [
    DomainesComponent,
    DetailDomaineComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    DomainesRoutingModule
  ],
  providers: [DomaineService]
})
export class DomainesModule {}