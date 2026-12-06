import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActualitesComponent } from './components/list/actualites.component';
import { DetailActualiteComponent } from './components/detail-actualite/detail-actualite.component';

const routes: Routes = [
  { path: '', component: ActualitesComponent },
  { path: ':id', component: DetailActualiteComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActualitesRoutingModule { }
