import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DevenirMembreComponent } from './component/store/adhesion.component';

const routes: Routes = [
  {path: '', component: DevenirMembreComponent, }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DevenirMembreRoutingModule { }
