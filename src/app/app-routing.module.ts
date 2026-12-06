// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './feature/pages/accueil/accueil.component';
import { NotFoundComponent } from './shared/components/not-found/not-found.component';

const routes: Routes = [
  // Lazy loading : chaque feature est chargée à la demande
  {
    path: '',
    component: AccueilComponent
     
  },
  {
    path: 'association',
    loadChildren: () =>
      import('./feature/pages/association/association.module').then(m => m.AssociationModule)
  },
  {
    path: 'actualites',
    loadChildren: () =>
      import('./feature/pages/actualites/actualites.module').then(m => m.ActualitesModule)
  },
  {
    path: 'contact',
    loadChildren: () =>
      import('./feature/pages/contact/contact.module').then(m => m.ContactModule)
  },
  {
    path: 'devenir-membre',
    loadChildren: () =>
      import('./feature/pages/adhesions/adhesion.module').then(m => m.DevenirMembreModule)
  },
  {
    path: 'domaines',
    loadChildren: () =>
      import('./feature/pages/domaines/domaines.module').then(m => m.DomainesModule)
  },
  {
    path: 'publications',
    loadChildren: () =>
      import('./feature/pages/publication/publication.module').then(m => m.PublicationModule)
  },
  {
    path: 'faire-don',
    loadChildren: () =>
      import('./feature/pages/don/don.module').then(m => m.FaireDonModule)
  },
  {
    path: 'sebikotane',
    loadChildren: () =>
      import('./feature/pages/sebikotane/sebikotane.module').then(m => m.SebikotaneModule)
  },
  {
    path: 'actions',
    loadChildren: () =>
      import('./feature/pages/action/action.module').then(m => m.ActionModule)
  },
  {
    path: 'evenements',
    loadChildren: () =>
      import('./feature/pages/evenements/evenements.module').then(m => m.EvenementsModule)
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./feature/pages/dashboard/dashboard.module').then(m => m.DashboardModule)
  },
   {
    path: 'not-found',
    component: NotFoundComponent },
  // Fallback
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}