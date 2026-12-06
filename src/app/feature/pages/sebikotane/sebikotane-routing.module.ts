import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SebikotaneComponent } from './components/list/sebikotane.component';

const routes: Routes = [
  {path: '',
    component:SebikotaneComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SebikotaneRoutingModule { }
