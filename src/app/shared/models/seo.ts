export interface Header {
  type: string;
  title: string;
  name: string;
  imagePath: string;
  imageAlt?: string;
  description: string;
  canonical: string;
  enabled: boolean;
  clazz: string;
  external?: boolean;
  seo?: SeoData;
}

export interface SeoData {
  robots?: string;
  structuredData?: StructuredData;
}

export interface StructuredData {
  type: string;
  name?: string;
  telephone?: string;
  email?: string;
  priceRange?: string;
  areaServed?: string[];
  address?: PostalAddress;
  geo?: GeoCoordinates;
  openingHours?: OpeningHours[];
  sameAs?: string[];
  /** Type « Product » (e-books) : offre de vente. */
  offer?: Offer;
  /** Type « FAQPage » : questions / réponses affichées sur la page. */
  faq?: FaqItem[];
  /** Type « Person » : métier et sujets d'expertise ; l'image est celle de la page (imagePath). */
  jobTitle?: string;
  knowsAbout?: string[];
  imageWidth?: number;
  imageHeight?: number;
}

export interface FaqItem {
  question: string;
  /** Texte brut (sans HTML), identique à la réponse visible. */
  answer: string;
}

export interface Offer {
  price: number;
  priceCurrency: string;
}

export interface PostalAddress {
  streetAddress: string;
  postalCode: string;
  addressLocality: string;
  addressCountry: string;
  addressRegion?: string;
}

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface OpeningHours {
  dayOfWeek: string[];
  opens: string;
  closes: string;
}