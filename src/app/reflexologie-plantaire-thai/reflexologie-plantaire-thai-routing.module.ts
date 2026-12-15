import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReflexologiePlantaireThaiComponent } from './reflexologie-plantaire-thai.component';

const routes: Routes = [
  { path: '', component: ReflexologiePlantaireThaiComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReflexologiePlantaireThaiRoutingModule {}
