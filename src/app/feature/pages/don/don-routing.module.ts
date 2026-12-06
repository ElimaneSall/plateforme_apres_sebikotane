import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MakeDonComponent } from './components/make/make-don.component';

const routes: Routes = [
    { path: '', component: MakeDonComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FaireDonRoutingModule { }
