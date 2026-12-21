import { Header } from '../models/seo';
import { Link } from '../models';
import { EBOOKS, isForSale, priceAmount } from '../../e-books/e-books.data';
import { HASHIMOTO_FAQ } from '../../hashimoto/hashimoto.faq';
import { HYPOTHYROIDIE_FAQ } from '../../hypothyroidie/hypothyroidie.faq';

const BASE_URL = 'https://www.bien-avec-sa-thyroide.com';
const DEFAULT_IMAGE = `${BASE_URL}/assets/img/logo.png`;
const CELINE_IMAGE = `${BASE_URL}/assets/img/celine.webp`;

const COMMON_SAME_AS = [
  'https://www.instagram.com/bien_avec_sa_thyroide_/',
  'https://www.facebook.com/celinenaturopathie.naturopathie'
];

export const headers: Header[] = [
  {
    type: '/',
    title: 'Naturopathe thyroïde et Hashimoto | Céline Chrabie',
    name: 'Accueil',
    imagePath: CELINE_IMAGE,
    imageAlt: 'Céline Chrabie, naturopathe spécialisée dans les troubles de la thyroïde à Nantes et Blain',
    description:
      'Céline Chrabie, naturopathe spécialisée thyroïde, vous accompagne face à l’hypothyroïdie et à la maladie de Hashimoto à Blain, Nantes et en visio.',
    canonical: `${BASE_URL}/`,
    enabled: true,
    clazz: 'home',
    seo: {
      // Portrait affiché sur l'accueil (carte « À propos de moi ») = image principale de la page.
      structuredData: {
        type: 'Person',
        name: 'Céline Chrabie',
        jobTitle: 'Naturopathe',
        knowsAbout: ['Naturopathie', 'Hypothyroïdie', 'Maladie de Hashimoto', 'Réflexologie plantaire'],
        imageWidth: 382,
        imageHeight: 510,
        sameAs: COMMON_SAME_AS,
      },
    },
  },
  {
    type: '/cabinets/blain',
    title: 'Naturopathe thyroïde à Blain (44) | Céline Chrabie',
    name: 'Naturopathe à Blain',
    imagePath: CELINE_IMAGE,
    imageAlt: 'Céline Chrabie, naturopathe spécialisée dans les troubles de la thyroïde à Blain',
    description:
      'Naturopathe à Blain, Céline Chrabie propose un accompagnement personnalisé autour de l’hypothyroïdie et de Hashimoto, au cabinet ou en visioconférence.',   
    canonical: `${BASE_URL}/cabinets/blain`,
    enabled: false,
    clazz: 'blain',
    seo: {
      structuredData: {
        type: 'LocalBusiness',
        name: 'Céline Chrabie – Naturopathe à Blain',
        telephone: '+33610830253',
        email: 'chrabieceline@outlook.fr',
        priceRange: '€€',
        areaServed: [
          'Blain',
          'Bouvron',
          'Le Gâvre',
          'Nozay',
          'Plessé',
          'Nort-sur-Erdre',
          'Savenay',
          'Redon',
          'Fay-de-Bretagne',
          'Pontchâteau'
        ],
        openingHours: [
          {
            dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00'
          }
        ],
        address: {
          streetAddress: '2 Rue du Berry',
          postalCode: '44130',
          addressLocality: 'Blain',
          addressCountry: 'FR'
        },
        sameAs: COMMON_SAME_AS
      }
    }
  },
  {
    type: '/cabinets/nantes',
    title: 'Naturopathe thyroïde à Nantes | Céline Chrabie',
    name: 'Naturopathe à Nantes',
    imagePath: CELINE_IMAGE,
    imageAlt: 'Céline Chrabie, naturopathe spécialisée dans les troubles de la thyroïde à Nantes',
    description:
      'Naturopathe à Nantes, Céline Chrabie propose un accompagnement personnalisé autour de l’hypothyroïdie et de Hashimoto, au cabinet ou en visioconférence.',    canonical: `${BASE_URL}/cabinets/nantes`,
    enabled: false,
    clazz: 'nantes',
    seo: {
      structuredData: {
        type: 'LocalBusiness',
        name: 'Céline Chrabie – Naturopathe à Nantes',
        telephone: '+33610830253',
        email: 'chrabieceline@outlook.fr',
        priceRange: '€€',
        areaServed: [
          'Nantes',
          'Saint-Herblain',
          'Orvault',
          'Rezé',
          'Vertou',
          'Carquefou',
          'Sainte-Luce-sur-Loire'
        ],
        openingHours: [
          {
            dayOfWeek: ['Wednesday'],
            opens: '09:00',
            closes: '18:00'
          }
        ],
        address: {
          streetAddress: '9 avenue de Salonique',
          postalCode: '44300',
          addressLocality: 'Nantes',
          addressCountry: 'FR'
        },
        sameAs: COMMON_SAME_AS
      }
    }
  },
  {
    type: '/cabinets/visio',
    title: 'Consultation de naturopathie en visioconférence | Céline Chrabie',
    name: 'Consultation en visio',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Consultation de naturopathie en visioconférence avec Céline Chrabie',
    description:
      'Consultation de naturopathie en visio avec Céline Chrabie : accompagnement thyroïde, hypothyroïdie et Hashimoto, où que vous soyez dans le monde.',
    canonical: `${BASE_URL}/cabinets/visio`,
    enabled: false,
    clazz: 'visio'
  },
  {
    type: '/a-propos',
    title: 'À propos : naturopathe spécialisée thyroïde | Céline Chrabie',
    name: 'À propos',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Céline Chrabie, naturopathe spécialisée dans les troubles de la thyroïde',
    description:
      'Découvrez le parcours de Céline Chrabie, naturopathe spécialisée dans l’accompagnement des troubles de la thyroïde, de l’hypothyroïdie et de la maladie de Hashimoto.',
    canonical: `${BASE_URL}/a-propos`,
    enabled: true,
    clazz: 'a-propos'
  },
  {
    type: '/reflexologie',
    title: 'Réflexologie plantaire thaï à Nantes | Céline Chrabie',
    name: 'Réflexologie',
    imagePath: `${BASE_URL}/assets/img/reflexo.jpg`,
    imageAlt: 'Séance de réflexologie plantaire thaïlandaise à Nantes avec stimulation au bâtonnet en bois',
    description:
      'Réflexologie plantaire thaïlandaise à Nantes avec Céline Chrabie : une heure de massage des pieds, pressions profondes et stimulation des zones réflexes.',
    canonical: `${BASE_URL}/reflexologie`,
    enabled: true,
    clazz: 'reflexologie'
  },
  {
    type: '/hypothyroidie',
    title: 'Hypothyroïdie : accompagnement en naturopathie | Céline Chrabie',
    name: 'Hypothyroïdie',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Accompagnement en naturopathie autour de l’hypothyroïdie',
    description:
      'Hypothyroïdie : un accompagnement en naturopathie sur l’alimentation, l’hygiène de vie et les apports nutritionnels, en complément du suivi médical.',
    canonical: `${BASE_URL}/hypothyroidie`,
    enabled: true,
    clazz: 'hypothyroidie',
    seo: { structuredData: { type: 'FAQPage', faq: HYPOTHYROIDIE_FAQ } }
  },

  {
    type: '/hashimoto',
    title: 'Hashimoto : accompagnement en naturopathie | Céline Chrabie',
    name: 'Hashimoto',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Accompagnement en naturopathie autour de la maladie de Hashimoto',
    description:
      'Maladie de Hashimoto : alimentation, hygiène de vie et accompagnement personnalisé en naturopathie avec Céline Chrabie, en complément du suivi médical.',
    canonical: `${BASE_URL}/hashimoto`,
    enabled: true,
    clazz: 'hashimoto',
    seo: { structuredData: { type: 'FAQPage', faq: HASHIMOTO_FAQ } }
  },
  {
    type: 'https://calendly.com/chrabieceline',
    title: 'Prendre rendez-vous',
    name: 'Prendre rendez-vous',
    imagePath: '',
    description: '',
    canonical: '',
    external: true,
    enabled: true,
    clazz: 'rdv'
  },
  {
    type: '/contact',
    title: 'Contact naturopathe thyroïde | Céline Chrabie',
    name: 'Contact',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Contacter Céline Chrabie, naturopathe',
    description:
      'Contactez Céline Chrabie pour une consultation de naturopathie spécialisée dans les troubles de la thyroïde à Blain, Nantes ou en visioconférence.',
    canonical: `${BASE_URL}/contact`,
    enabled: true,
    clazz: 'contact'
  },
  {
    type: '/tarifs',
    title: 'Tarifs des consultations de naturopathie | Céline Chrabie',
    name: 'Tarifs',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Tarifs des consultations de naturopathie',
    description:
      'Découvrez les tarifs des consultations de naturopathie et des accompagnements proposés par Céline Chrabie à Blain, Nantes et en visioconférence.',
    canonical: `${BASE_URL}/tarifs`,
    enabled: true,
    clazz: 'tarifs'
  },
  {
    type: '/blog',
    title: 'Blog thyroïde, Hashimoto et hypothyroïdie | Céline Chrabie',
    name: 'Blog',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Blog Bien avec sa thyroïde : articles de naturopathie sur la thyroïde',
    description:
      'Conseils de naturopathe pour mieux vivre avec l’hypothyroïdie et la maladie de Hashimoto : alimentation, hygiène de vie et repères du quotidien.',
    canonical: `${BASE_URL}/blog`,
    enabled: false,
    clazz: 'blog'
  },
  {
    type: '/e-books',
    title: 'E-books thyroïde, Hashimoto et hypothyroïdie | Céline Chrabie',
    name: 'E-books',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'E-books sur la thyroïde',
    description:
      'Retrouvez les e-books de Céline Chrabie pour mieux comprendre la thyroïde, l’hypothyroïdie et la maladie de Hashimoto, avec des conseils pratiques et des recettes.',
    canonical: `${BASE_URL}/e-books`,
    enabled: true,
    clazz: 'e-books'
  },
  // Fiches e-book : générées depuis src/app/e-books/e-books.data.json.
  ...EBOOKS.map(
    (ebook): Header => ({
      type: `/e-books/${ebook.slug}`,
      title: ebook.seo.title,
      name: 'E-books',
      imagePath: `${BASE_URL}/assets/${ebook.card.image}`,
      imageAlt: ebook.seo.imageAlt,
      description: ebook.seo.description,
      canonical: `${BASE_URL}/e-books/${ebook.slug}`,
      enabled: false,
      clazz: `ebook-${ebook.slug}`,
      // Pas de données Product sans prix (offre obligatoire pour Google).
      seo: isForSale(ebook)
        ? {
            structuredData: {
              type: 'Product',
              name: ebook.title,
              offer: { price: priceAmount(ebook), priceCurrency: 'EUR' },
            },
          }
        : undefined,
    })
  ),

  {
    type: '/mentions-legales',
    title: 'Mentions légales | Bien avec sa thyroïde',
    name: 'Mentions légales',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Bien avec sa thyroïde',
    description:
      'Consultez les mentions légales du site Bien avec sa thyroïde, édité par Céline Chrabie, naturopathe spécialisée thyroïde à Blain, Nantes et en visio.',
    canonical: `${BASE_URL}/mentions-legales`,
    enabled: false,
    clazz: 'mentions-legales'
  },

  {
    type: '/politique-de-confidentialite',
    title: 'Politique de confidentialité | Bien avec sa thyroïde',
    name: 'Politique de confidentialité',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Bien avec sa thyroïde',
    description:
      'Découvrez comment le site Bien avec sa thyroïde collecte, utilise et protège vos données personnelles, et comment exercer vos droits selon le RGPD.',
    canonical: `${BASE_URL}/politique-de-confidentialite`,
    enabled: false,
    clazz: 'politique-de-confidentialite'
  },

  {
    type: '/accessibilite',
    title: 'Déclaration d’accessibilité | Bien avec sa thyroïde',
    name: 'Accessibilité',
    imagePath: DEFAULT_IMAGE,
    imageAlt: 'Bien avec sa thyroïde',
    description:
      'Consultez la déclaration d’accessibilité et les engagements pris pour rendre le site Bien avec sa thyroïde accessible au plus grand nombre.',
    canonical: `${BASE_URL}/accessibilite`,
    enabled: false,
    clazz: 'a11y'
  }
];

export function getHeaderByType(type: string): Header {
  // Ignore ?query et #fragment : /e-books#… garde le title/canonical de /e-books (pas ceux de l'accueil).
  const path = type.split(/[?#]/)[0] || '/';
  return headers.find(header => header.type === path) ?? headers[0];
}

export function getLinks(): Link[] {
  return headers
    .filter(({ enabled }) => enabled)
    .map(({ title, type, name, enabled, external, clazz }) => ({
      title,
      type,
      name,
      enabled,
      external,
      clazz
    }));
}