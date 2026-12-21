/**
 * Catalogue des e-books : source unique de vérité.
 *
 * Les données vivent dans `e-books.data.json`. À partir de ce fichier sont générés :
 *  - les cartes de la page /e-books ;
 *  - une route par e-book (/e-books/<slug>) rendue par EBookPageComponent ;
 *  - l'entrée SEO de chaque fiche dans header.constants.ts (donc le sitemap).
 *
 * Ajouter un e-book = ajouter ses images dans src/assets/e-book/ + un objet dans le JSON.
 */
import data from './e-books.data.json';
import type { GalleryImage } from '../shared/components/image-gallery/image-gallery.component';

export interface EBookSection {
  /** Phrase d'introduction de la liste (ex. « Vous y trouverez : »). */
  heading?: string;
  /** Éléments de liste (HTML inline autorisé : <strong>, <em>). */
  items: string[];
}

export type EBookPurchase =
  /** Module de paiement PayFacile intégré en iframe. */
  | { type: 'payfacile'; url: string }
  /** E-book gratuit : formulaire de demande (envoi par e-mail). */
  | { type: 'form' }
  /** Prix connu mais module de paiement pas encore disponible : la fiche invite à passer par /contact. */
  | { type: 'soon' };

/** Collection d'e-books (ex. une déclinaison par saison). */
export interface EBookCollection {
  id: string;
  name: string;
  /** Courte présentation affichée sur la page /e-books. */
  description: string;
  /** Volumes annoncés mais pas encore publiés (affichés sans lien). */
  upcoming: string[];
  /** Visuel de la collection (relatif à src/assets/). */
  image: string;
  /** Pastille affichée sous le prix sur la page /e-books. */
  badge: string;
  /** Points communs à tous les volumes, affichés sur la carte unique de la page /e-books. */
  features: string[];
}

export const COLLECTIONS: Record<string, EBookCollection> = {
  'recettes-de-saison': {
    id: 'recettes-de-saison',
    name: 'Recettes de saison',
    description: 'Un e-book de recettes anti-inflammatoires pour chaque saison, avec les produits du moment.',
    image: 'e-book/recettes-de-saison.webp',
    badge: '4 saisons',
    upcoming: ['Hiver', 'Printemps'],
    features: [
      "50 recettes gourmandes par saison, du petit-déjeuner au dessert.",
      'Des préparations simples, rapides et sans charge mentale.',
      'Des recettes pensées pour les personnes concernées par la maladie de Hashimoto.',
      'Des ingrédients choisis pour soutenir votre équilibre au quotidien.',
    ],
  },
};

export interface EBook {
  /** Segment d'URL : /e-books/<slug> (minuscules, tirets, sans accent). */
  slug: string;
  /** Nom du produit (H1 de la fiche, titre de la carte). */
  title: string;
  subtitle?: string;
  breadcrumb: string;
  /** Prix affiché tel quel (« 14,90 € », « Gratuit »). */
  price: string;
  free: boolean;
  /** Appartenance à une collection (clé de COLLECTIONS) et libellé du volume (ex. « Automne »). */
  collection?: { id: string; season: string };
  seo: { title: string; description: string; imageAlt: string };
  /** Carte de la page /e-books. `image` est relatif à src/assets/. */
  card: { image: string; badge?: string; features: string[]; cta: string };
  /**
   * Faits clés affichés sous le prix (ex. « PDF de 40 pages », « Envoyé par e-mail après paiement »).
   * À compléter uniquement avec des informations vérifiées.
   */
  facts: string[];
  /** Paragraphes (HTML inline autorisé). */
  intro: string[];
  sections: EBookSection[];
  outro: string[];
  gallery: GalleryImage[];
  purchase: EBookPurchase;
}

export const EBOOKS: EBook[] = data as EBook[];

export function getEBook(slug: string): EBook | undefined {
  return EBOOKS.find(ebook => ebook.slug === slug);
}

/** Prix renseigné (ou gratuit) : affiché sur la fiche et repris dans les données structurées. */
export function isForSale(ebook: EBook): boolean {
  return ebook.free || !!ebook.price;
}

/** E-books de la même collection (lui compris), dans l'ordre du JSON. */
export function collectionOf(ebook: EBook): EBook[] {
  const id = ebook.collection?.id;
  return id ? EBOOKS.filter(other => other.collection?.id === id) : [];
}

/** Prix numérique (« 14,90 € » → 14.9, « Gratuit » → 0) pour les données structurées. */
export function priceAmount(ebook: EBook): number {
  if (ebook.free) return 0;
  return Number(ebook.price.replace(/[^\d,.]/g, '').replace(',', '.'));
}
