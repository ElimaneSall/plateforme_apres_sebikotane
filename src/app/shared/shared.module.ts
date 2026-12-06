// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Standalone components (Header/Footer) — à importer directement
import { HeaderComponent } from './layouts/header/header.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

// Déclarations partagées (si non standalone)
// import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
// import { PubCardComponent } from './components/pub-card/pub-card.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HeaderComponent,
    FooterComponent
  ],
  declarations: [
    // BreadcrumbComponent,
    // PubCardComponent
  
    NotFoundComponent
  ],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HeaderComponent,
    FooterComponent
  ]
})
export class SharedModule {}