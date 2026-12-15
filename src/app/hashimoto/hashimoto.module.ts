import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { InstagramFeedComponent } from '../shared/components';
import { BreadcrumbsComponent } from '../shared/components/breadcrumbs/breadcrumbs.component';
import { LayoutComponent } from '../shared/layout';
import { HashimotoRoutingModule } from './hashimoto-routing.module';
import { HashimotoComponent } from './hashimoto.component';

@NgModule({
  declarations: [HashimotoComponent],
  imports: [CommonModule, HashimotoRoutingModule, LayoutComponent, BreadcrumbsComponent, InstagramFeedComponent, MatIconModule, RouterLink],
})
export class HashimotoModule {}
