/**
 * Structure du menu principal (header).
 * Les meta SEO restent dans header.constants.ts ; ici on ne décrit que la navigation.
 * Garder ≤ 6 entrées de premier niveau (vérifier qu'il tient sur une ligne dès 1024 px) + le bouton de prise de rendez-vous.
 */
export interface NavItem {
  label: string;
  /** Route interne (routerLink). Absent pour un groupe. */
  path?: string;
  /** Sous-menu. */
  children?: NavItem[];
}

export const NAVIGATION: NavItem[] = [
  {
    label: 'Accompagnements',
    children: [
      { label: 'Hypothyroïdie', path: '/hypothyroidie' },
      { label: 'Hashimoto', path: '/hashimoto' },
      { label: 'Réflexologie plantaire thaï', path: '/reflexologie' },
    ],
  },
  {
    label: 'Cabinets',
    children: [
      { label: 'Nantes', path: '/cabinets/nantes' },
      { label: 'Blain', path: '/cabinets/blain' },
      { label: 'En visio', path: '/cabinets/visio' },
    ],
  },
  { label: 'Tarifs', path: '/tarifs' },
  { label: 'E-books', path: '/e-books' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Contact', path: '/contact' },
];

export const NAV_CTA = {
  label: 'Prendre rendez-vous',
  href: 'https://calendly.com/chrabieceline',
};
