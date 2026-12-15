import { AfterContentChecked, Component, inject } from '@angular/core';
import { MiniCardComponent } from "../shared/components/mini-card/mini-card.component";
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AbstractLayoutComponent, LayoutComponent } from '../shared/layout';
import { LayoutService } from '../shared/services/layout.service';
import { BreadcrumbsComponent } from '../shared/components/breadcrumbs/breadcrumbs.component';
import { EBOOKS } from './e-books.data';

@Component({
  selector: 'app-e-books',
  standalone: true,
  imports: [
    MiniCardComponent, 
    MatIconModule, 
    RouterLink, 
    LayoutComponent,
    BreadcrumbsComponent],
  templateUrl: './e-books.component.html',
  styleUrls: ['./e-books.component.scss'],
})
export class EBooksComponent extends AbstractLayoutComponent implements AfterContentChecked {
  #layoutService = inject(LayoutService);

  /** Catalogue : src/app/e-books/e-books.data.json. */
  readonly ebooks = EBOOKS;

  ngAfterContentChecked() {
    this.#layoutService.updateConfig({
      title: 'Mes <strong>e-books</strong> thyroïde et Hashimoto',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }
}