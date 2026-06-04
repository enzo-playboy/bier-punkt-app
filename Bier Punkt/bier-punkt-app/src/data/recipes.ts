export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  abv: string;
  ibu: number;
  style: string;
  difficulty: string;
}

export const recipes: Recipe[] = [
  {
    id: 'ipa-caseira',
    title: 'IPA Caseira: Explosão Cítrica',
    description: 'Uma American IPA clássica com dry-hopping intenso de Cascade e Citra.',
    image: '/assets/recipe-ipa.jpg',
    duration: '21 dias',
    abv: '6.5%',
    ibu: 55,
    style: 'American IPA',
    difficulty: 'Fácil',
  },
  {
    id: 'stout-imperial',
    title: 'Stout Negro Imperial',
    description: 'Complexidade de maltes torrados com notas de chocolate amargo e café.',
    image: '/assets/recipe-stout.jpg',
    duration: '30 dias',
    abv: '8.2%',
    ibu: 40,
    style: 'Imperial Stout',
    difficulty: 'Médio',
  },
  {
    id: 'witbier',
    title: 'Witbier: Trigo & Especiarias',
    description: 'Refrescante, com adição de sementes de coentro e casca de laranja.',
    image: '/assets/recipe-witbier.jpg',
    duration: '15 dias',
    abv: '4.8%',
    ibu: 15,
    style: 'Belgian Witbier',
    difficulty: 'Fácil',
  },
  {
    id: 'pilsner-alema',
    title: 'Pilsner Clássica Alemã',
    description: 'Cerveja clara e cristalina com amargor limpo e final seco.',
    image: '/assets/recipe-pilsner.jpg',
    duration: '28 dias',
    abv: '4.9%',
    ibu: 35,
    style: 'German Pilsner',
    difficulty: 'Médio',
  },
  {
    id: 'pale-ale',
    title: 'Pale Ale Balanceada',
    description: 'Equilíbrio perfeito entre malte e lúpulo, com caráter frutado.',
    image: '/assets/recipe-paleale.jpg',
    duration: '18 dias',
    abv: '5.2%',
    ibu: 30,
    style: 'English Pale Ale',
    difficulty: 'Fácil',
  },
  {
    id: 'double-ipa',
    title: 'Double IPA: Hop Bomb',
    description: 'Intensamente lupulada com aromas tropicais e amargor marcante.',
    image: '/assets/recipe-doubleipa.jpg',
    duration: '35 dias',
    abv: '9.0%',
    ibu: 80,
    style: 'Double IPA',
    difficulty: 'Difícil',
  },
];
