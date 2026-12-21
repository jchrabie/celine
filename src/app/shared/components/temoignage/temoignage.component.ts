import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Input, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

let nextId = 0;

@Component({
  selector: 'app-temoignage',
  templateUrl: './temoignage.component.html',
  styleUrls: ['./temoignage.component.scss'],
  standalone: true,
  imports: [MatIconModule]
})
export class TemoignageComponent implements AfterViewInit {
  @Input() name = '';
  @Input() stars = 0;
  @ViewChild('quote') quote?: ElementRef<HTMLElement>;

  readonly quoteId = `temoignage-${nextId++}`;
  expanded = false;
  /** Le bouton n'apparaît que si le texte dépasse (mesure côté navigateur uniquement). */
  overflowing = false;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly cdr = inject(ChangeDetectorRef);

  get digram(): string {
    return this.name.split(' ').map(part => part.charAt(0)).join('');
  }

  get starsArray(): unknown[] {
    return Array(this.stars);
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || !this.quote) return;
    const el = this.quote.nativeElement;
    this.overflowing = el.scrollHeight > el.clientHeight + 4;
    this.cdr.detectChanges();
  }
}
