// publication.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublicationRoutingModule } from './publication-routing.module';
import { PublicationComponent } from './components/list/publication.component';
import { DetailPublicationComponent } from './components/detail-publication/detail-publication.component';
import { PublicationService } from './service/publication.service';

@NgModule({
  declarations: [
    PublicationComponent,
    DetailPublicationComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    PublicationRoutingModule
  ],
  providers: [PublicationService]
})
export class PublicationModule {}