import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { parse } from 'yaml';

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  image?: string;
  date: string;
  content: string;
}

/**
 * Date du CMS (« 23/09/2026 », jj/mm/aaaa) → horodatage. new Date() ne comprend pas ce format
 * (Invalid Date) : sans cette conversion, le tri des articles était aléatoire.
 */
export function articleTime(date: string): number {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(date?.trim() ?? '');
  const time = match ? Date.UTC(+match[3], +match[2] - 1, +match[1]) : new Date(date).getTime();
  return Number.isNaN(time) ? 0 : time;
}

/** « 23/09/2026 » → « 2026-09-23 » (attribut datetime). */
export function articleIsoDate(date: string): string | null {
  const time = articleTime(date);
  return time ? new Date(time).toISOString().slice(0, 10) : null;
}

/** « 23/09/2026 » → « 23 septembre 2026 ». */
export function articleLongDate(date: string): string {
  const time = articleTime(date);
  return time
    ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(time)
    : date;
}

interface GithubFile {
  name: string;
  download_url: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private readonly http = inject(HttpClient);

  private readonly githubApiUrl =
    'https://api.github.com/repos/jchrabie/celine/contents/content/articles';

  getArticles(): Observable<BlogArticle[]> {
  return this.http.get<GithubFile[]>(this.githubApiUrl).pipe(
    map(files =>
      files.filter(file => file.name.endsWith('.md'))
    ),
    switchMap(files =>
      forkJoin(
        files.map((file: any) =>
          this.http
            .get(file.download_url, {
              responseType: 'text'
            })
            .pipe(
              map(content =>
                this.parseMarkdown(
                  content,
                  file.name.replace(/\.md$/, '')
                )
              )
            )
        )
      )
    ),
    map((articles: BlogArticle[]) =>
      articles.sort((a, b) => articleTime(b.date) - articleTime(a.date))
    )
  );
}

  getArticle(slug: string): Observable<BlogArticle> {
    return this.http
      .get(`https://raw.githubusercontent.com/jchrabie/celine/main/content/articles/${encodeURIComponent(slug)}.md`, {
        responseType: 'text'
      })
      .pipe(
        map(content => this.parseMarkdown(content, slug))
      );
  }

  private parseMarkdown(content: string, slug: string): BlogArticle {
  const normalizedContent = content
    .replace(/^\uFEFF/, '')
    .trim();

  const match = normalizedContent.match(
    /^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/
  );

  if (!match) {
    return {
      slug,
      title: slug,
      description: '',
      date: '',
      content: normalizedContent
    };
  }

  const frontMatter = parse(match[1]);

  return {
    slug,
    title: frontMatter.title ?? slug,
    description: frontMatter.description ?? '',
    image: frontMatter.image,
    date: frontMatter.date ?? '',
    content: match[2].trim()
  };
}
}