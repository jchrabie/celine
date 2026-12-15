import { FaqItem } from '../shared/models/seo';

/**
 * FAQ de la page /hashimoto : affichée sur la page ET reprise telle quelle dans les données
 * structurées FAQPage (header.constants.ts). Texte brut uniquement.
 */
export const HASHIMOTO_FAQ: FaqItem[] = [
  {
    question: 'La naturopathie peut-elle guérir la maladie de Hashimoto ?',
    answer:
      'Non, et aucune approche naturelle ne peut le promettre. La naturopathie vous accompagne sur l’hygiène de ' +
      'vie (alimentation, digestion, stress, sommeil) pour vous aider à mieux vivre au quotidien, en complément ' +
      'de votre suivi médical.',
  },
  {
    question: 'Quelle différence entre Hashimoto et hypothyroïdie ?',
    answer:
      'La maladie de Hashimoto est une maladie auto-immune de la thyroïde. Avec le temps, elle peut réduire la ' +
      'production d’hormones thyroïdiennes et entraîner une hypothyroïdie, dont elle est l’une des causes les ' +
      'plus fréquentes.',
  },
  {
    question: 'Faut-il supprimer le gluten ou les produits laitiers ?',
    answer:
      'C’est une question fréquente, mais il n’existe pas de règle unique. Les éventuels ajustements alimentaires ' +
      'dépendent de votre situation : nous en parlons ensemble en consultation, sans restriction inutile.',
  },
  {
    question: 'Faut-il prendre des compléments alimentaires ?',
    answer:
      'Pas systématiquement. Lorsqu’ils sont utiles, ils sont choisis au cas par cas. Certains compléments, ' +
      'comme le fer ou le calcium, peuvent gêner l’absorption du traitement thyroïdien : parlez-en toujours à ' +
      'votre médecin ou à votre pharmacien.',
  },
  {
    question: 'Puis-je être accompagné(e) en visio ?',
    answer:
      'Oui. La consultation en visio se déroule sur Google Meet, où que vous soyez dans le monde, au même tarif ' +
      'qu’au cabinet de Nantes ou de Blain.',
  },
];
