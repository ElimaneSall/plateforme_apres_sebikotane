import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicationComponent } from './components/list/publication.component';
import { DetailPublicationComponent } from './components/detail-publication/detail-publication.component';

const routes: Routes = [
  {path:'', component: PublicationComponent},
  {path:':id', component: DetailPublicationComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicationRoutingModule { }
