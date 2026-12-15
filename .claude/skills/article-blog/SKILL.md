---
name: article-blog
description: Rédige ou optimise un article de blog Markdown (content/articles) pour le SEO : front matter, structure Hn, mots-clés, maillage interne, images accessibles, ton santé responsable. À utiliser pour écrire, relire ou améliorer un article.
argument-hint: "<sujet ou fichier .md> [mot-clé principal]"
---

# Article de blog

Sujet / fichier : `$ARGUMENTS`

⚠️ Les articles sont aussi édités via Decap CMS (commits « Update Article … ») : faire `git pull` avant
de modifier un fichier existant, et signaler tout conflit.

## Fichier
`content/articles/<slug>.md` — slug en minuscules, tirets, sans accents (devient `/blog/article/<slug>`).

```markdown
---
title: "Mot-clé principal : promesse claire (≤ 60 caractères)"
description: Résumé incitatif de 120 à 160 caractères, avec le mot-clé et un bénéfice pour le lecteur.
image: /assets/img/blog/<nom-descriptif>.webp
date: JJ/MM/AAAA
---
```

## Règles
- Pas de `#` dans le corps : le title est déjà le H1. Commencer à `##`, puis `###`, sans saut.
- Mot-clé principal dans le title, la description, le premier paragraphe et au moins un `##`.
- Paragraphes courts, listes, passages en **gras** pour les notions clés ; 800–1 500 mots visés.
- Images : `![texte alternatif descriptif](/assets/img/blog/...)`, jamais d'alt vide ; WebP compressé
  (< 200 Ko) dans `src/assets/img/blog/`, nom descriptif sans espace.
- Maillage : 2–4 liens internes (`/hypothyroidie`, `/hashimoto`, `/tarifs`, `/cabinets/nantes`, e-books,
  autres articles) avec ancres descriptives ; finir par un appel à l'action (RDV / contact).
- Santé (YMYL) : informations nuancées, pas de diagnostic ni de promesse de guérison, pas d'incitation à
  modifier un traitement ; rappeler que la naturopathie accompagne **en complément du suivi médical** ;
  citer des sources fiables si on avance un fait médical.
- Ton : bienveillant, pédagogique, en français soigné (espaces insécables avant `: ; ? !` si possible).

## Vérification
`node .claude/scripts/seo-a11y-audit.mjs` (section `content/articles`) → 0 erreur pour l'article.
