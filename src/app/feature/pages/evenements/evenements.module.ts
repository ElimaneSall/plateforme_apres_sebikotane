// evenements.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { EvenementsRoutingModule } from './evenements-routing.module';
import { EvenementsComponent } from './components/list/evenements.component';
import { DetailEvenementComponent } from './components/detail-evenement/detail-evenement.component';
import { EvenementService } from './service/evenement.service';

@NgModule({
  declarations: [
    EvenementsComponent,
    DetailEvenementComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    EvenementsRoutingModule
  ],
  providers: [EvenementService]
})
export class EvenementsModule {}