import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';

interface Snowflake {
  readonly left: number;
  readonly delay: number;
  readonly duration: number;
  readonly size: number;
  readonly opacity: number;
}

@Component({
  selector: 'app-christmas-gift-modal',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './christmas-gift-modal.component.html',
  styleUrl: './christmas-gift-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChristmasGiftModalComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'christmas-gift-modal-dismissed';

  readonly isOpen = signal(false);
  readonly snowflakes = signal<readonly Snowflake[]>([]);
  /** Remplacer par le lien de réservation/achat du bon cadeau lorsqu'il sera prêt. */
  readonly giftUrl = '';
  isMobile = false;
  showPhoneNumber = signal(false);

constructor() {
  if (isPlatformBrowser(this.platformId)) {
    this.isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }
}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.snowflakes.set(this.createSnowflakes());

    try {
      this.isOpen.set(sessionStorage.getItem(this.storageKey) !== 'true');
    } catch {
      // Si le stockage est indisponible, la modale reste simplement affichée.
      this.isOpen.set(true);
    }
  }
onContactClick(): void {
  if (!this.isMobile) {
    this.showPhoneNumber.update(value => !value);
  }
}

  close(): void {
    this.isOpen.set(false);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      sessionStorage.setItem(this.storageKey, 'true');
    } catch {
      // La fermeture fonctionne même si le navigateur bloque le stockage.
    }
  }

  open(): void {
    this.isOpen.set(true);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  private createSnowflakes(): readonly Snowflake[] {
    return Array.from({ length: 30 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * -18,
      duration: 10 + Math.random() * 13,
      size: 5 + Math.random() * 9,
      opacity: 0.35 + Math.random() * 0.6,
    }));
  }
}
