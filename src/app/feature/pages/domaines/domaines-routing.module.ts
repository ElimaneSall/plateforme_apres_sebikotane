// src/app/features/domaines/domaines-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DomainesComponent } from './components/list/domaines.component';
import { DetailDomaineComponent } from './components/detail-domaine/detail-domaine.component';

const routes: Routes = [
  { path: '', component: DomainesComponent },
  { path: ':id', component: DetailDomaineComponent } 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DomainesRoutingModule {}