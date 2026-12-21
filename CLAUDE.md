# CLAUDE.md — Bien avec sa thyroïde (celine-naturo)

Site vitrine + blog de Céline Chrabie, naturopathe spécialisée thyroïde (hypothyroïdie, Hashimoto),
cabinets à Blain et Nantes + visio. Domaine : https://www.bien-avec-sa-thyroide.com

**Priorités, dans cet ordre : 1. SEO · 2. Accessibilité · 3. UI.**
Toute modification de page doit être évaluée sous ces trois angles avant d'être considérée terminée.
Le site est en **français** : contenus, textes alternatifs, aria-labels et commits de contenu en français.

## Posture : être critique

Le propriétaire du site veut un regard critique, pas un exécutant. Avant d'appliquer une demande :

- Si elle nuit au SEO, à l'accessibilité ou à la cohérence de l'UI (doublon de contenu, image décorative à la place
  d'une image indexable, contraste insuffisant, page qui s'allonge sans valeur, incohérence avec le reste du site…),
  **le dire franchement**, en une ou deux phrases, avec la raison et l'impact concret.
- Proposer une meilleure alternative quand il y en a une, en la recommandant clairement (pas une liste neutre d'options).
- Signaler aussi les effets de bord (doublon créé, autre page impactée, budget de style, contenu à faire valider).
- Rester bref et factuel ; ne pas bloquer : si la décision est maintenue après l'avertissement, l'appliquer
  proprement sans revenir dessus.
- Pour un changement visuel important (bandeau, page d'accueil), montrer d'abord ce qui va changer : les refontes
  globales non validées ont déjà été rejetées (« super moche, reviens comme avant »).

## Stack

- Angular 17 avec **SSR** (`@angular/ssr` + Express dans `server.ts`), déployé sur Vercel (`api/index.js`, `vercel.json`).
  Pas de prerender : chaque page est rendue côté serveur → le HTML initial doit contenir title, meta, canonical, H1.
- Mélange historique NgModule / standalone. **Nouvelles pages : composant standalone + `loadComponent`.**
- Styles : Tailwind 3 (`tailwind.config.js`) + SCSS globaux (`src/styles/*`) + Angular Material 17 (icônes, menu).
- Blog : Markdown dans `content/articles/*.md` (front matter `title`, `description`, `image`, `date`),
  édité via Decap CMS (`src/admin/config.yml`, servi sur `/admin`), lu à l'exécution depuis l'API GitHub
  (`shared/services/blog.service.ts`) et rendu par `ngx-markdown`.
- Template HTML racine : `src/index1.html` (pas `index.html`).

## Commandes

```bash
npm start                       # ng serve → http://localhost:4200
npm run build                   # build browser + server (à lancer avant de conclure une modif)
node dist/celine-naturo/server/server.mjs   # tester le rendu SSR après build (port 4000)
npx prettier --check "src/**/*.{ts,html,scss}"
node .claude/scripts/seo-a11y-audit.mjs     # audit SEO/a11y statique du projet (voir plus bas)
```

Les tests Karma sont quasi inexistants : la vérification passe par le build + l'audit + un contrôle visuel.

## Architecture SEO (source de vérité)

- **`src/app/shared/constants/header.constants.ts`** : tableau `headers` = une entrée par page
  (`type` = chemin de la route, `title`, `description`, `canonical`, `imagePath`, `imageAlt`, `seo.structuredData`).
  - Toute entrée non `external` va dans le sitemap. Le champ `enabled` n'est plus utilisé par le menu.
- **Menu principal** : `src/app/shared/constants/navigation.constants.ts` (≤ 6 entrées de 1er niveau + bouton RDV, sur une seule ligne dès 1024 px).
  Sous-menus en HTML natif (liens présents dans le rendu SSR) — ne pas utiliser `mat-menu` pour la navigation
  (ses liens ne sont insérés qu'au clic, invisibles pour Google).
- `AppComponent` appelle `TagService.setSeo(getHeaderByType(router.url))` à chaque `NavigationEnd`.
  ⚠️ `getHeaderByType` fait une **égalité stricte** et retombe sur l'accueil sinon : une page sans entrée
  (ou une URL avec query/fragment) hérite du title/canonical de l'accueil → contenu dupliqué.
- `TagService` (`shared/services/tag.service.ts`) gère title, description, robots, Open Graph, Twitter,
  canonical et le JSON-LD (`LocalBusiness`, etc. via `seo.structuredData`).
- Les articles de blog appellent `setSeo(..., 'article')` eux-mêmes (`blog/article/article.component.ts`).
- `server.ts` génère `/sitemap.xml` depuis `headers` + la liste des articles GitHub. `src/robots.txt` le référence.

### Règles SEO

- `title` : unique, 30–60 caractères, mot-clé principal en premier, suffixe `| Céline Chrabie`.
- `description` : unique, 120–160 caractères, incitative, avec localisation si pertinent (Blain, Nantes, visio).
- `canonical` = `BASE_URL + type`, sans slash final (sauf l'accueil `/`), toujours absolu.
- `imagePath` absolue, `imageAlt` descriptif (jamais vide pour l'OG).
- Un seul **H1** par page. Pages utilisant `<app-layout>` : le H1 est rendu par `LayoutComponent` à partir du
  `title` passé à `LayoutService.updateConfig` → ne pas ajouter de `<h1>` dans le template. Pages sans
  `<app-layout>` (fiches e-book) : un `<h1>` unique dans le template. Ensuite H2 → H3 sans saut de niveau.
- Slugs en français, minuscules, tirets, sans accents (`/reflexologie`, `/cabinets/nantes`).
- Maillage interne : chaque nouvelle page reçoit au moins 2 liens internes entrants et renvoie vers
  la prise de RDV / contact. Utiliser `routerLink` pour l'interne.
- Données structurées : `LocalBusiness` pour les cabinets (adresse, géo, horaires, `areaServed`),
  `Article` pour le blog. Garder NAP (nom, adresse, téléphone) identique partout.
- Contenu santé (YMYL) : jamais de promesse de guérison ni de diagnostic ; toujours rappeler que la
  naturopathie intervient **en complément du suivi médical**. Mettre en avant l'expertise (E-E-A-T).
- Images : WebP de préférence, `width`/`height` explicites, `loading="lazy"` sous la ligne de flottaison,
  nom de fichier descriptif sans espace (pas de `reflexo 2.jpg`).
- Tout ce qui impacte le rendu initial doit fonctionner en SSR : pas d'accès direct à `window`/`document`
  hors `isPlatformBrowser` ou `inject(DOCUMENT)`.

## Accessibilité (objectif RGAA / WCAG 2.1 AA)

- Toute `<img>` a un `alt` : descriptif si informative, `alt=""` + `aria-hidden="true"` si décorative (soulignés SVG, vagues).
- `<mat-icon>` décoratives : `aria-hidden="true"` ; boutons-icônes : `aria-label` explicite en français.
- Liens `target="_blank"` : `rel="noopener noreferrer"` + mention de l'ouverture dans une nouvelle fenêtre
  (texte visuellement masqué ou `aria-label` complet).
- Intitulés de liens explicites hors contexte (pas de « cliquez ici », « en savoir plus » seul).
- Formulaires (`contact`) : `<label for>` associé, messages d'erreur liés via `aria-describedby`.
- Focus visible obligatoire (`src/styles/_focus.scss`) ; ne jamais `outline: none` sans alternative.
- Contrastes (sur blanc) : `primary #3d7661` ≈ 5,3:1 ✅ · `secondary-darker #7e654c` ≈ 5,4:1 ✅ ·
  `primary-light #699987` ≈ 3,2:1 (gros texte uniquement) · `secondary #d29e5b` ≈ 2,4:1 ❌ jamais pour du texte.
- Landmarks : `<main>`, `<nav>`, `<footer>` ; sections avec titre. Modales (`christmas-gift-modal`) :
  focus piégé, fermeture Échap, retour du focus.
- Respecter `prefers-reduced-motion` pour les animations et le scroll `smooth`.
- Page `/accessibilite` = déclaration d'accessibilité : la mettre à jour si le niveau de conformité change.
- Manque connu : pas de lien d'évitement « Aller au contenu ».

## UI

- Réutiliser les composants partagés (`shared/components` : breadcrumbs, link, mini-card, temoignage,
  deroulement, image-gallery) et les classes globales (`button`, `white-section`, `light-h2`, `quoted`…)
  avant d'en créer de nouvelles.
- Couleurs uniquement via les tokens Tailwind (`primary*`, `secondary*`) — pas de hex en dur.
- Mobile first ; vérifier 375 px, 768 px et desktop. Cibles tactiles ≥ 44×44 px.
- CTA principal = prise de RDV (Calendly `https://calendly.com/chrabieceline`) ou `/contact`.

## Ajouter une page

Utiliser le skill `/nouvelle-page`. Résumé : composant standalone → route dans `app.routes.ts` (avec
`data.breadcrumb`) → entrée dans `header.constants.ts` (SEO complet) → maillage interne → build → audit.

## Garde-fous

- Ne jamais lire ni afficher `.env.local` / `.env*`.
- `content/articles/` est aussi modifié par le CMS (commits « Update Article … ») : `git pull` avant d'y toucher.
- Ne pas modifier les workflows `.github/` ni la config Vercel sans demande explicite.
- Ne pas committer/pousser sans demande.

## Harness Claude

- `.claude/scripts/seo-a11y-audit.mjs` : audit statique (titles/descriptions/canonicals, cohérence routes ↔
  headers, images sans alt, `target=_blank` sans `rel`, `<h1>` dans les pages, noms d'images avec espaces).
  Lancé automatiquement par un hook après chaque édition de `.html` / `header.constants.ts` / `app.routes.ts`.
- Skills : `/nouvelle-page`, `/audit-seo`, `/audit-a11y`, `/article-blog`.
- Agents : `seo-reviewer`, `ui-a11y-reviewer` (relecture en lecture seule).
