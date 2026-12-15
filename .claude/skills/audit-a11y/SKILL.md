---
name: audit-a11y
description: Audit d'accessibilité (RGAA 4 / WCAG 2.1 AA) et de qualité UI d'une page ou d'un composant : images, contrastes, titres, liens, formulaires, clavier, focus, responsive. À utiliser pour toute question d'accessibilité, de lisibilité ou avant de livrer une interface.
argument-hint: "[route ou composant] (vide = composants modifiés dans git diff)"
---

# Audit accessibilité & UI

Périmètre : `$ARGUMENTS` ; si vide, les templates modifiés (`git diff --name-only`, `git status`).

## 1. Statique
`node .claude/scripts/seo-a11y-audit.mjs` → erreurs a11y du périmètre (alt, target _blank, H1, sauts de titres).

## 2. Revue de code (critères RGAA principaux)
- **Images (1)** : alt pertinent / vide si décoratif + `aria-hidden` ; SVG et `mat-icon` décoratifs masqués.
- **Couleurs (3)** : contrastes ≥ 4.5:1 (3:1 gros texte). Sur blanc : `secondary` ❌, `primary-light` gros texte
  seulement, `primary` et `secondary-darker` ✅. Info jamais portée par la couleur seule.
- **Liens (6)** : intitulé explicite ; nouvelle fenêtre signalée ; `rel="noopener noreferrer"`.
- **Structure (8–9)** : `lang="fr"`, un H1, hiérarchie Hn, landmarks, listes `<ul>` pour les listes.
- **Formulaires (11)** : `label` associé, champs obligatoires signalés, erreurs liées (`aria-describedby`),
  `autocomplete` sur nom/email/téléphone.
- **Navigation (12)** : ordre de tabulation logique, lien d'évitement, menu Material utilisable au clavier.
- **Consultation (13)** : `prefers-reduced-motion`, pas de contenu qui bouge sans contrôle, zoom 200 %.
- **Modale** (`christmas-gift-modal`) : `role="dialog"`, `aria-modal`, titre lié, focus piégé, Échap.

## 3. Vérification en navigateur (si le serveur tourne : `npm start`)
Ouvrir la page dans le navigateur intégré : parcours au clavier (Tab/Shift+Tab/Entrée/Échap), focus visible,
arbre d'accessibilité (`read_page`), rendus 375 px / 768 px / desktop, absence de débordement horizontal.

## 4. UI
Cohérence avec les composants partagés et tokens Tailwind, espacements, tailles de cible ≥ 44 px,
hiérarchie visuelle claire du CTA (prise de RDV).

## Restitution
Liste priorisée (bloquant / majeur / mineur) avec critère RGAA, fichier:ligne et correctif.
Signaler si la déclaration `/accessibilite` doit être mise à jour.
