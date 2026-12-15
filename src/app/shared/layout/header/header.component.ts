import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NAVIGATION, NAV_CTA, NavItem } from '../../constants/navigation.constants';

/**
 * Menu principal.
 * Sous-menus en HTML natif (pattern « disclosure ») : les liens sont présents dans le HTML rendu
 * côté serveur (crawlables), ouverture au survol, au clic et au clavier, fermeture avec Échap.
 */
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatIconModule, RouterLink, RouterLinkActive],
})
export class HeaderComponent {
  readonly navigation: NavItem[] = NAVIGATION;
  readonly cta = NAV_CTA;

  /** Libellé du sous-menu desktop ouvert. */
  readonly openGroup = signal<string | null>(null);
  readonly mobileOpen = signal(false);

  readonly #host = inject(ElementRef<HTMLElement>);

  constructor() {
    inject(Router)
      .events.pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.closeAll());
  }

  groupId(item: NavItem): string {
    return `submenu-${item.label.normalize('NFD').replace(/[^\w]/g, '').toLowerCase()}`;
  }

  /**
   * Clic souris (detail > 0) : le survol a déjà ouvert le sous-menu, on le garde ouvert.
   * Clavier (Entrée/Espace, detail === 0) ou tactile sans survol : bascule ouvert/fermé.
   */
  toggleGroup(item: NavItem, event: MouseEvent): void {
    if (event.detail > 0 && this.openGroup() === item.label && this.#hovered === item.label) {
      return;
    }
    this.openGroup.update(open => (open === item.label ? null : item.label));
  }

  #hovered: string | null = null;

  onGroupEnter(item: NavItem): void {
    this.#hovered = item.label;
    this.openGroup.set(item.label);
  }

  onGroupLeave(item: NavItem): void {
    this.#hovered = null;
    if (this.openGroup() === item.label) {
      this.openGroup.set(null);
    }
  }

  toggleMobile(): void {
    this.mobileOpen.update(open => !open);
  }

  closeAll(): void {
    this.openGroup.set(null);
    this.mobileOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.#host.nativeElement.contains(event.target as Node)) {
      this.closeAll();
    }
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    const open = this.openGroup();
    if (!open && !this.mobileOpen()) {
      return;
    }
    // Rend le focus au bouton qui a ouvert le menu.
    const selector = open ? `[aria-controls="${this.groupId({ label: open })}"]` : '#mobile-menu-toggle';
    this.closeAll();
    (this.#host.nativeElement.querySelector(selector) as HTMLElement | null)?.focus();
    event.stopPropagation();
  }
}
