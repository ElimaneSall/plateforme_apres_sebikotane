import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './feature/pages/accueil/accueil.component';
import { ActualitesComponent } from './feature/pages/actualites/actualites.component';
import { AssociationComponent } from './feature/pages/association/association.component';
import { ContactComponent } from './feature/pages/contact/contact.component';
import { DevenirMembreComponent } from './feature/pages/devenir-membre/devenir-membre.component';
import { DomainesComponent } from './feature/pages/domaines/domaines.component';
import { SebikotaneComponent } from './feature/pages/sebikotane/sebikotane.component';
import { PublicationComponent } from './feature/pages/publication/publication.component';
import { FaireDonComponent } from './feature/pages/faire-don/faire-don.component';
import { ActionComponent } from './feature/pages/action/action.component';

const routes: Routes = [
  {
    path: '',
    component:AccueilComponent
  },
  {
    path:'association',
component: AssociationComponent  },
  {
    path:'actualites',
    component: ActualitesComponent
  },
  {
    path:'contact',
    component: ContactComponent
  },
  {
    path:'devenir-membre',
    component: DevenirMembreComponent
  },
  {
    path:'domaines',
    component: DomainesComponent
  },
  {
    path:'faire-don',
    component: FaireDonComponent
  },
  {
    path:'publication',
    component: PublicationComponent
  },
  {
    path:'sebikotane',
    component: SebikotaneComponent
  },
   {
    path:'actions',
    component: ActionComponent
  },
   {
    path:'publications',
    component: PublicationComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
