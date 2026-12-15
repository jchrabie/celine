import { FaqItem } from '../shared/models/seo';

/**
 * FAQ de la page /hypothyroidie : affichée sur la page ET reprise telle quelle dans les données
 * structurées FAQPage (header.constants.ts). Texte brut uniquement.
 */
export const HYPOTHYROIDIE_FAQ: FaqItem[] = [
  {
    question: 'La naturopathie peut-elle remplacer mon traitement pour la thyroïde ?',
    answer:
      'Non. La naturopathie intervient en complément du suivi médical, jamais à la place. Votre traitement ' +
      '(Lévothyrox ou autre) est prescrit et ajusté par votre médecin : ne le modifiez jamais et ne l’arrêtez ' +
      'jamais sans son avis.',
  },
  {
    question: 'Je n’ai pas de diagnostic, puis-je quand même consulter ?',
    answer:
      'Si vous ressentez des signes qui vous inquiètent, parlez-en d’abord à votre médecin : seul un ' +
      'professionnel de santé peut poser un diagnostic. Vous pouvez ensuite consulter pour travailler sur votre ' +
      'hygiène de vie, que le diagnostic soit confirmé ou non.',
  },
  {
    question: 'Que dois-je apporter à la première consultation ?',
    answer:
      'Vos derniers bilans sanguins, la liste de vos traitements et compléments alimentaires éventuels, et vos ' +
      'questions. Ils permettent de mieux comprendre votre situation et d’adapter les conseils.',
  },
  {
    question: 'Combien de consultations faut-il prévoir ?',
    answer:
      'Cela dépend de chaque personne. Une première consultation permet de faire le point et de repartir avec ' +
      'un plan d’action. Pour être accompagné(e) dans la durée, les formules Métamorphose et Envol du papillon ' +
      'prévoient un suivi sur 4 mois.',
  },
  {
    question: 'Puis-je être accompagné(e) en visio ?',
    answer:
      'Oui. La consultation en visio se déroule sur Google Meet, où que vous soyez dans le monde, au même tarif ' +
      'qu’au cabinet de Nantes ou de Blain.',
  },
];
