import { EBOOKS } from './e-books/e-books.data';
import { Routes } from '@angular/router';
import { articleResolver } from './articles.resolver';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./home/home.module').then(m => m.HomeModule),
  },
  {
    path: 'a-propos',
    data: {
      breadcrumb: 'À propos',
    },
    loadChildren: () =>
      import('./a-propos/a-propos.module').then(m => m.AProposModule),
  },
  {
    path: 'hypothyroidie',
    data: {
      breadcrumb: 'Hypothyroïdie',
    },
    loadChildren: () =>
      import('./hypothyroidie/hypothyroidie.module').then(m => m.HypothyroidieModule),
  },
  {
    path: 'hashimoto',
    data: {
      breadcrumb: 'Hashimoto',
    },
    loadChildren: () =>
      import('./hashimoto/hashimoto.module').then(m => m.HashimotoModule),
  },
  {
    path: 'contact',
    data: {
      breadcrumb: 'Contact',
    },
    loadChildren: () =>
      import('./contact/contact.module').then(m => m.ContactModule),
  },
  {
    path: 'tarifs',
    data: {
      breadcrumb: 'Tarifs',
    },
    loadComponent: () =>
      import('./tarifs/tarifs.component').then(m => m.TarifsComponent),
  },
  {
    path: 'blog',
    data: {
      breadcrumb: 'Blog',
    },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./blog/blog.component').then(m => m.BlogComponent),
      },
      {
        path: 'article/:slug',
        resolve: {
          article: articleResolver
        },
        data: {
          breadcrumb: 'article'
        },
        loadComponent: () =>
          import('./blog/article/article.component').then(
            m => m.ArticleComponent
          )
      }
    ],
  },
  {
    path: 'e-books',
    data: {
      breadcrumb: 'E-books',
    },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./e-books/e-books.component').then(m => m.EBooksComponent),
      },
      // Une fiche par e-book, générée depuis e-books.data.json.
      ...EBOOKS.map(ebook => ({
        path: ebook.slug,
        data: {
          breadcrumb: ebook.breadcrumb,
          ebook: ebook.slug,
        },
        loadComponent: () =>
          import('./e-books/e-book-page/e-book-page.component').then(m => m.EBookPageComponent),
      })),
    ],
  },
  {
    path: 'politique-de-confidentialite',
    data: {
      breadcrumb: 'Politique de confidentialité',
    },
    loadChildren: () =>
      import('./politique-de-confidentialite/politique-de-confidentialite.module')
        .then(m => m.PolitiqueDeConfidentialiteModule),
  },
  {
    path: 'mentions-legales',
    data: {
      breadcrumb: 'Mentions légales',
    },
    loadChildren: () =>
      import('./mentions-legales/mentions-legales.module')
        .then(m => m.MentionsLegalesModule),
  },
  {
    path: 'accessibilite',
    data: {
      breadcrumb: 'Accessibilité',
    },
    loadComponent: () =>
      import('./accessibilite/accessibilite.component')
        .then(m => m.AccessibiliteComponent),
  },
  {
    path: 'reflexologie',
    data: {
      breadcrumb: 'Réflexologie plantaire thaïlandaise',
    },
    loadChildren: () =>
      import('./reflexologie-plantaire-thai/reflexologie-plantaire-thai.module')
        .then(m => m.ReflexologiePlantaireThaiModule),
  },
  {
    path: 'cabinets',
    children: [
      {
        path: 'blain',
        data: {
          breadcrumb: 'Blain',
        },
        loadComponent: () =>
          import('./blain/blain.component')
            .then(b => b.BlainComponent),
      },
      {
        path: 'nantes',
        data: {
          breadcrumb: 'Nantes',
        },
        loadComponent: () =>
          import('./nantes/nantes.component')
            .then(m => m.NantesComponent),
      },
      {
        path: 'visio',
        data: {
          breadcrumb: 'Visio',
        },
        loadComponent: () =>
          import('./visio/visio.component')
            .then(m => m.VisioComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];