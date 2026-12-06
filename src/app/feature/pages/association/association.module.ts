// association.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AssociationRoutingModule } from './association-routing.module';
import { AssociationService } from './service/association.service';
import { AssociationComponent } from './components/list/association.component';

@NgModule({
  declarations: [
    AssociationComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    AssociationRoutingModule
  ],
  providers: [AssociationService]
})
export class AssociationModule {}