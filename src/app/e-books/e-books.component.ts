import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../shared/components/breadcrumbs/breadcrumbs.component';
import { COLLECTIONS, EBOOKS } from './e-books.data';

function commonPrice(prices: string[]): string {
  const unique = [...new Set(prices.filter(Boolean))];
  if (unique.length <= 1) return unique[0] ?? '';
  const amount = (price: string) => Number(price.replace(/[^\d,]/g, '').replace(',', '.'));
  return 'dès ' + unique.sort((x, y) => amount(x) - amount(y))[0];
}

/** Page /e-books : en-tête propre (H1 dans le template), guides puis collections. */
@Component({
  selector: 'app-e-books',
  standalone: true,
  imports: [MatIconModule, RouterLink, BreadcrumbsComponent],
  templateUrl: './e-books.component.html',
  styleUrls: ['./e-books.component.scss'],
})
export class EBooksComponent {
  /** E-books hors collection (guides thyroïde / Hashimoto). */
  readonly guides = EBOOKS.filter(ebook => !ebook.collection);
  /** Collections (ex. Recettes de saison) avec leurs volumes publiés et à venir. */
  readonly collections = Object.values(COLLECTIONS).map(collection => ({
    ...collection,
    ebooks: EBOOKS.filter(ebook => ebook.collection?.id === collection.id),
  })).map(collection => ({
    ...collection,
    /** Prix commun aux volumes publiés, sinon « dès » le moins cher. */
    price: commonPrice(collection.ebooks.map(ebook => ebook.price)),
  }));

}