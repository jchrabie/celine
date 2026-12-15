---
name: audit-seo
description: Audit SEO du site ou d'une page (meta, canonical, H1/Hn, maillage, données structurées, sitemap, performance images, contenu YMYL). À utiliser quand on parle de référencement, Google, mots-clés, title/description ou avant une mise en production.
argument-hint: "[route ou fichier, ex. /cabinets/nantes] (vide = tout le site)"
---

# Audit SEO

Périmètre : `$ARGUMENTS` (tout le site si vide).

1. **Audit statique** : `node .claude/scripts/seo-a11y-audit.mjs` — reprendre les erreurs et avertissements
   SEO du périmètre (title/description, canonical, routes sans entrée SEO, H1, images).
2. **Meta** (`src/app/shared/constants/header.constants.ts`) : pour chaque page du périmètre, juger la
   pertinence (pas seulement la longueur) : mot-clé en tête du title, description incitative avec bénéfice
   + localisation + appel à l'action, unicité, cohérence avec le H1 réel.
3. **Contenu** (template) : un H1 avec le mot-clé, hiérarchie Hn, mot-clé dans l'intro, champ lexical,
   longueur suffisante (≥ 300 mots pour une page service), FAQ éventuelle, CTA RDV.
   Santé/YMYL : pas d'allégation thérapeutique, mention du suivi médical, signaux d'expertise (E-E-A-T).
4. **Maillage** : liens entrants/sortants internes (`grep routerLink`), ancres descriptives, pages orphelines.
5. **Données structurées** : `seo.structuredData` cohérent (NAP identique sur toutes les pages,
   `areaServed`, horaires). Articles : type `article`.
6. **Technique** : rendu SSR (pas d'usage de `window` hors navigateur), `src/robots.txt`, `/sitemap.xml`
   généré par `server.ts`, `lang="fr"` dans `src/index1.html`, images lourdes (> 300 Ko) et sans dimensions.
7. **Rendu** : si un build existe, `node dist/celine-naturo/server/server.mjs` puis vérifier le HTML source
   d'une page (`curl -s http://localhost:4000/<route>`) : title, description, canonical, og:*, JSON-LD.

## Restitution
Tableau priorisé : **Critique** (indexation, duplication, canonical) → **Important** (meta, Hn, maillage)
→ **Amélioration** (contenu, images). Pour chaque point : fichier:ligne, problème, correctif proposé
(texte prêt à coller pour les title/description). Ne modifier le code qu'après accord de l'utilisateur.
