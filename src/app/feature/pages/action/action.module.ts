import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { ActionRoutingModule } from './action-routing.module';
import { ActionComponent } from './components/list/action.component';
import { ActionService } from './service/action.service';
import { DetailActionComponent } from './components/detail-action/detail-action.component';

@NgModule({
  declarations: [
    ActionComponent,         
    DetailActionComponent    
  ],
  imports: [
    CommonModule,
    RouterModule,           
    ReactiveFormsModule,
    ActionRoutingModule
  ],
  providers: [ActionService]
})
export class ActionModule {}