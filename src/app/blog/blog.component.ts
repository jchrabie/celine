import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { shareReplay } from 'rxjs';
import { articleIsoDate, articleLongDate, BlogService } from '../shared/services/blog.service';
import { BreadcrumbsComponent } from '../shared/components/breadcrumbs/breadcrumbs.component';

/** Page /blog : même structure que /e-books (en-tête compact + cartes horizontales). */
@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [AsyncPipe, RouterLink, MatIconModule, BreadcrumbsComponent],
  templateUrl: './blog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogComponent {
  private readonly blogService = inject(BlogService);

  /** Partagé entre l'en-tête et la liste : un seul appel à GitHub. */
  readonly articles$ = this.blogService.getArticles().pipe(shareReplay(1));

  readonly isoDate = articleIsoDate;
  readonly longDate = articleLongDate;
}
