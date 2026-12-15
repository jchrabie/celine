---
name: nouvelle-page
description: Crée une nouvelle page du site (composant Angular standalone, route, meta SEO, maillage interne) en respectant les règles SEO first, accessibilité et UI du projet. À utiliser dès qu'on ajoute une page, un cabinet, une prestation ou une fiche e-book.
argument-hint: "<slug> <titre de la page> [mot-clé principal]"
---

# Nouvelle page — checklist SEO first

Arguments : `$ARGUMENTS` (slug, titre, mot-clé). Si le mot-clé principal ou l'intention de recherche
manquent, les proposer à l'utilisateur avant d'écrire le contenu.

## 1. Cadrage SEO (avant tout code)
- Mot-clé principal + 2–3 secondaires (local : « naturopathe Nantes », « Hashimoto naturopathie »…).
- Vérifier qu'aucune page existante ne cible déjà ce mot-clé (`header.constants.ts`) → éviter la cannibalisation.
- Slug : minuscules, tirets, sans accent, court, contenant le mot-clé.

## 2. Composant
- Dossier `src/app/<slug>/` avec `<slug>.component.ts|html` **standalone** (modèle : `src/app/nantes/`).
- Étendre `AbstractLayoutComponent`, appeler `LayoutService.updateConfig({ title, backgroundImage, body, subtitle })`
  dans `ngAfterContentChecked`. Le `title` devient le **H1** : il doit contenir le mot-clé principal.
- Template : `<app-layout>` (intro avec le mot-clé dans les 100 premiers mots + CTA RDV), puis sections
  `white-section` avec `h2.light-h2` → `h3`. **Aucun `<h1>`.**
- Contenu santé : ton bienveillant, vouvoiement, jamais de promesse de guérison, mention
  « en complément de votre suivi médical ».

## 3. Route
- `src/app/app.routes.ts` : `loadComponent` + `data: { breadcrumb: '<Libellé>' }`, placée avant `'**'`.

## 4. Meta SEO — `src/app/shared/constants/header.constants.ts`
Ajouter une entrée (sans elle la page hérite des meta de l'accueil !) :
- `type: '/<slug>'` (égal à l'URL exacte), `canonical: \`${BASE_URL}/<slug>\``
- `title` 30–60 car., `description` 120–160 car., uniques
- `imagePath` absolue + `imageAlt` descriptif
- `enabled: true` seulement si la page doit apparaître dans la navigation ; `clazz` = slug
- `seo.structuredData` si pertinent (`LocalBusiness` pour un lieu, `Service`…)
La page entre automatiquement dans `/sitemap.xml`.

## 5. Maillage interne
- Au moins 2 liens entrants depuis des pages proches (accueil, hypothyroïdie, hashimoto, tarifs…)
  avec une ancre descriptive contenant le mot-clé. `routerLink` pour l'interne.

## 6. Accessibilité & UI
- Images : `alt` pertinent, `width`/`height`, `loading="lazy"` hors premier écran, WebP, nom sans espace.
- Liens externes : `target="_blank" rel="noopener noreferrer"` + indication « (nouvelle fenêtre) ».
- Couleurs via tokens Tailwind ; texte jamais en `secondary`/`primary-light` sur blanc.
- Vérifier 375 px / 768 px / desktop.

## 7. Vérification
1. `node .claude/scripts/seo-a11y-audit.mjs` → 0 erreur sur les fichiers touchés.
2. `npm run build`.
3. Optionnel : lancer le serveur SSR et vérifier dans le HTML source `<title>`, `meta description`,
   `link rel=canonical`, le H1, et la présence de l'URL dans `/sitemap.xml`.
4. Proposer une relecture par l'agent `seo-reviewer` puis `ui-a11y-reviewer`.
