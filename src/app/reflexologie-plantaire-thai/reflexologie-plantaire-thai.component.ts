import { AfterContentChecked, Component, inject } from '@angular/core';
import { AbstractLayoutComponent } from '../shared/layout/abstract-layout.component';
import { LayoutService } from '../shared/services/layout.service';

@Component({
  selector: 'app-reflexologie-plantaire-thai',
  templateUrl: './reflexologie-plantaire-thai.component.html',
  styleUrls: ['./reflexologie-plantaire-thai.component.scss']
})
export class ReflexologiePlantaireThaiComponent
  extends AbstractLayoutComponent
  implements AfterContentChecked {

  #layoutService = inject(LayoutService);

  ngAfterContentChecked(): void {
    this.#layoutService.updateConfig({
      title: 'Réflexologie plantaire thaïlandaise',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }
}
