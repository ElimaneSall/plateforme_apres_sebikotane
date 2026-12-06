import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EvenementsComponent } from './components/list/evenements.component';
import { DetailEvenementComponent } from './components/detail-evenement/detail-evenement.component';

const routes: Routes = [
  { path: '', component: EvenementsComponent },
  { path: ':id', component: DetailEvenementComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EvenementsRoutingModule {}