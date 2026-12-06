// actualites.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ActualitesRoutingModule } from './actualites-routing.module';
import { ActualitesComponent } from './components/list/actualites.component';
import { DetailActualiteComponent } from './components/detail-actualite/detail-actualite.component';
import { ActualiteService } from './service/actualite.service';

@NgModule({
  declarations: [
    ActualitesComponent,
    DetailActualiteComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ActualitesRoutingModule
  ],
  providers: [ActualiteService]
})
export class ActualitesModule {}