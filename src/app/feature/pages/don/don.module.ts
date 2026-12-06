import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FaireDonRoutingModule } from './don-routing.module';
import { DonService } from './service/don.service';
import { MakeDonComponent } from './components/make/make-don.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    MakeDonComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,   
    FaireDonRoutingModule
  ],
  providers: [DonService]
})
export class FaireDonModule { }
