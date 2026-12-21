import { AfterContentChecked, Component, inject } from '@angular/core';
import { AbstractLayoutComponent } from '../shared/layout/abstract-layout.component';
import { LayoutService } from "../shared/services/layout.service";
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MiniCardComponent } from '../shared/components';
import { LayoutComponent } from '../shared/layout';
import { EBOOKS, priceAmount } from '../e-books/e-books.data';

/** Tarifs à l'unité (affichés dans « Mes tarifs »). */
const FIRST_CONSULTATION = 80;
const FOLLOW_UP = 70;

/** Somme des e-books payants : « tous mes e-books » suit automatiquement chaque nouvel e-book. */
const EBOOKS_TOTAL = EBOOKS.filter(ebook => !ebook.free && ebook.price).reduce(
  (total, ebook) => total + priceAmount(ebook),
  0
);

export interface Formula {
  /** Prix de la formule (inchangé). */
  price: number;
  /** Valeur à l'unité, arrondie à l'euro. */
  value: number;
  saving: number;
}

function formula(price: number, unitTotal: number): Formula {
  const value = Math.round(unitTotal);
  return { price, value, saving: value - price };
}

@Component({
  templateUrl: './tarifs.component.html',
  standalone: true,
  imports: [
    CommonModule,
    LayoutComponent,
    MatIconModule,
    MiniCardComponent,
    RouterLink
  ]
})
export class TarifsComponent extends AbstractLayoutComponent implements AfterContentChecked {
  #layoutService = inject(LayoutService);

  readonly chrysalide = formula(120, FIRST_CONSULTATION + EBOOKS_TOTAL);
  readonly metamorphose = formula(200, FIRST_CONSULTATION + 2 * FOLLOW_UP);
  readonly envol = formula(250, FIRST_CONSULTATION + 2 * FOLLOW_UP + EBOOKS_TOTAL);

  ngAfterContentChecked() {
    this.#layoutService.updateConfig({
      title: 'Tarifs des consultations de <strong>naturopathie</strong>',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }
}
