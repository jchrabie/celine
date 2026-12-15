import { AfterContentChecked, Component, inject } from '@angular/core';
import { AbstractLayoutComponent } from '../shared/layout';
import { LayoutService } from '../shared/services/layout.service';
import { HASHIMOTO_FAQ } from './hashimoto.faq';

@Component({
  selector: 'app-hashimoto',
  templateUrl: './hashimoto.component.html',
  styleUrls: ['./hashimoto.component.scss'],
})
export class HashimotoComponent extends AbstractLayoutComponent implements AfterContentChecked {
  #layoutService = inject(LayoutService);

  /** Même source que les données structurées FAQPage (header.constants.ts). */
  readonly faq = HASHIMOTO_FAQ;

  ngAfterContentChecked() {
    this.#layoutService.updateConfig({
      title: 'Maladie de Hashimoto et <strong>naturopathie</strong>',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }
}
