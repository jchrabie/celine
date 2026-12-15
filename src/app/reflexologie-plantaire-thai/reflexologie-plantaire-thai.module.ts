import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { LayoutComponent } from '../shared/layout/layout.component';
import { ReflexologiePlantaireThaiRoutingModule } from './reflexologie-plantaire-thai-routing.module';
import { ReflexologiePlantaireThaiComponent } from './reflexologie-plantaire-thai.component';

@NgModule({
  declarations: [ReflexologiePlantaireThaiComponent],
  imports: [
    CommonModule,
    LayoutComponent,
    MatIconModule,
    RouterLink,
    ReflexologiePlantaireThaiRoutingModule
  ]
})
export class ReflexologiePlantaireThaiModule {}
