// devenir-membre.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { DevenirMembreRoutingModule } from './adhesion-routing.module';
import { AdhesionService } from './service/adhesion.service';
import { DevenirMembreComponent } from './component/store/adhesion.component';

@NgModule({
  declarations: [
    DevenirMembreComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,       // ⬅️ OBLIGATOIRE pour formGroup
    DevenirMembreRoutingModule
  ],
  providers: [AdhesionService]
})
export class DevenirMembreModule {}