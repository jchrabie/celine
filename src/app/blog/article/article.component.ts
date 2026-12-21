import { Component, ViewEncapsulation, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest, map, shareReplay, tap } from 'rxjs';
import { articleIsoDate, articleLongDate, BlogArticle, BlogService } from '../../shared/services/blog.service';
import { AsyncPipe } from '@angular/common';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { MarkdownModule } from 'ngx-markdown';
import { MatIconModule } from '@angular/material/icon';
import { TagService } from 'src/app/shared/services/tag.service';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  standalone: true,
  // Styles : src/styles/_blog.scss (global, partagé avec /blog ; le Markdown est rendu hors encapsulation).
  imports: [AsyncPipe, BreadcrumbsComponent, MarkdownModule, RouterLink, MatIconModule],
  encapsulation: ViewEncapsulation.None
})
export class ArticleComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly blogService = inject(BlogService);
  private readonly tagService = inject(TagService);

   readonly article$ = this.route.data.pipe(
    map(data => data['article'] as BlogArticle),
    tap(article => {
      const baseUrl = 'https://www.bien-avec-sa-thyroide.com';
      const canonical = `${baseUrl}/blog/article/${encodeURIComponent(article.slug)}`;
      const imagePath = article.image
        ? new URL(article.image, baseUrl).toString()
        : `${baseUrl}/assets/img/logo.png`;

      this.tagService.setSeo({
        type: `/blog/article/${article.slug}`,
        title: `${article.title.trim()} | Céline Chrabie`,
        name: article.title,
        imagePath,
        imageAlt: article.title,
        description: article.description || article.title,
        canonical,
        enabled: false,
        clazz: 'blog-article',
      }, 'article');
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  /** Les 3 articles les plus récents, hors article courant (bloc « À lire aussi »). */
  readonly others$ = combineLatest([this.article$, this.blogService.getArticles()]).pipe(
    map(([article, articles]) => articles.filter(other => other.slug !== article.slug).slice(0, 3))
  );

  readonly isoDate = articleIsoDate;
  readonly longDate = articleLongDate;
}
