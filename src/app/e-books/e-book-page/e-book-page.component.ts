import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { ImageGalleryComponent } from '../../shared/components/image-gallery/image-gallery.component';
import { SafePipe } from '../../shared/pipes/safe.pipe';
import { EBOOKS, EBook, getEBook } from '../e-books.data';
import { EBookRequestFormComponent } from './e-book-request-form.component';

/**
 * Fiche e-book générique. L'e-book affiché est donné par `data.ebook` (son slug) dans la route,
 * générée depuis e-books.data.json (voir app.routes.ts).
 */
@Component({
  standalone: true,
  templateUrl: './e-book-page.component.html',
  styleUrls: ['./e-book-page.component.scss'],
  imports: [
    BreadcrumbsComponent,
    ImageGalleryComponent,
    MatIconModule,
    RouterLink,
    SafePipe,
    EBookRequestFormComponent,
  ],
})
export class EBookPageComponent {
  #document = inject(DOCUMENT);

  readonly ebook: EBook = getEBook(inject(ActivatedRoute).snapshot.data['ebook'])!;
  readonly others = EBOOKS.filter(other => other.slug !== this.ebook.slug);

  selectedImage = this.ebook.gallery[0];

  /**
   * Fait défiler jusqu'au bloc d'achat et y place le focus.
   * (Pas de lien « #achat » : le fragment changerait l'URL et donc les meta, voir getHeaderByType.)
   */
  goToPurchase(): void {
    const target = this.#document.getElementById('ebook-purchase-title');
    if (!target) return;
    const reduceMotion = this.#document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  }
}
