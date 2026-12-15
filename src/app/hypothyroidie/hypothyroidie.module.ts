import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { InstagramFeedComponent } from '../shared/components';
import { BreadcrumbsComponent } from '../shared/components/breadcrumbs/breadcrumbs.component';
import { LayoutComponent } from '../shared/layout/layout.component';
import { HypothyroidieRoutingModule } from './hypothyroidie-routing.module';
import { HypothyroidieComponent } from './hypothyroidie.component';

@NgModule({
  declarations: [HypothyroidieComponent],
  imports: [
    CommonModule,
    HypothyroidieRoutingModule,
    LayoutComponent,
    BreadcrumbsComponent, InstagramFeedComponent,
    MatIconModule,
    RouterLink,
  ],
})
export class HypothyroidieModule {}
