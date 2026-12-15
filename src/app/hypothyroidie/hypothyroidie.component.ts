import { AfterContentChecked, Component, inject } from '@angular/core';
import { AbstractLayoutComponent } from '../shared/layout/abstract-layout.component';
import { LayoutService } from '../shared/services/layout.service';
import { HYPOTHYROIDIE_FAQ } from './hypothyroidie.faq';

@Component({
  selector: 'app-hypothyroidie',
  templateUrl: './hypothyroidie.component.html',
  styleUrls: ['./hypothyroidie.component.scss'],
})
export class HypothyroidieComponent extends AbstractLayoutComponent implements AfterContentChecked {
  #layoutService = inject(LayoutService);

  /** Même source que les données structurées FAQPage (header.constants.ts). */
  readonly faq = HYPOTHYROIDIE_FAQ;

  ngAfterContentChecked() {
    this.#layoutService.updateConfig({
      title: 'Hypothyroïdie et <strong>naturopathie</strong>',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }
}
