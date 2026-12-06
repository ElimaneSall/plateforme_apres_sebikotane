import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailActionComponent } from './components/detail-action/detail-action.component';
import { ActionComponent } from './components/list/action.component';

const routes: Routes = [
   { path: '', component: ActionComponent },
    { path: ':id', component: DetailActionComponent } 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActionRoutingModule { }
