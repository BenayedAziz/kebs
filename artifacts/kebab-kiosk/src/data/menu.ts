export type CategoryId = 'pitas' | 'assiettes' | 'accompagnements' | 'boissons' | 'desserts' | 'enfants';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: CategoryId;
  customizable: boolean;
  badge?: string;
  color: string; // Gradient color for placeholder
  image?: string;
}

export const CATEGORIES = [
  { id: 'pitas', name: 'Pitas & Dürüm', icon: 'Sandwich' },
  { id: 'assiettes', name: 'Assiettes', icon: 'UtensilsCrossed' },
  { id: 'accompagnements', name: 'Accompagnements', icon: 'UtensilsCrossed' },
  { id: 'boissons', name: 'Boissons', icon: 'GlassWater' },
  { id: 'desserts', name: 'Desserts', icon: 'Cookie' },
  { id: 'enfants', name: 'Menu Enfant', icon: 'Baby' },
] as const;

export const MENU_ITEMS: Product[] = [
  // PITAS
  {
    id: 'p1',
    name: 'Döner Classique',
    description: 'Agneau & Veau rôtis, salade croquante, tomate fraîche, oignons',
    price: 9.50,
    categoryId: 'pitas',
    customizable: true,
    badge: 'Coup de Cœur',
    color: 'from-orange-100 to-amber-200',
    image: '/images/products/doner-classique.png'
  },
  {
    id: 'p2',
    name: 'Döner Poulet',
    description: 'Poulet mariné au citron et épices, herbes fraîches',
    price: 9.00,
    categoryId: 'pitas',
    customizable: true,
    color: 'from-yellow-100 to-amber-200',
    image: '/images/products/doner-poulet.png'
  },
  {
    id: 'p3',
    name: 'Döner Végé',
    description: 'Falafel croustillant maison, légumes grillés',
    price: 8.50,
    categoryId: 'pitas',
    customizable: true,
    badge: 'Nouveau',
    color: 'from-green-100 to-emerald-200',
    image: '/images/products/doner-vege.png'
  },
  {
    id: 'p4',
    name: 'Dürüm Royal',
    description: 'Viande mixte, sauce maison, légumes frais enroulés',
    price: 11.00,
    categoryId: 'pitas',
    customizable: true,
    color: 'from-red-100 to-orange-200',
    image: '/images/products/durum-royal.png'
  },

  // ASSIETTES
  {
    id: 'b1',
    name: 'Assiette Döner',
    description: 'Riz basmati, viande au choix, légumes rôtis présentés sur assiette',
    price: 11.50,
    categoryId: 'assiettes',
    customizable: true,
    color: 'from-orange-100 to-amber-200',
    image: '/images/products/assiette-doner.png'
  },
  {
    id: 'b2',
    name: 'Assiette Végé',
    description: 'Quinoa, pois chiches, légumes grillés, tahini sur assiette',
    price: 10.50,
    categoryId: 'assiettes',
    customizable: true,
    color: 'from-green-100 to-emerald-200',
    image: '/images/products/assiette-vege.png'
  },
  {
    id: 'b3',
    name: 'Assiette Mezze',
    description: 'Houmous, falafels, salade fattouche, pain pita en assortiment',
    price: 10.00,
    categoryId: 'assiettes',
    customizable: true,
    color: 'from-teal-100 to-green-200',
    image: '/images/products/assiette-mezze.png'
  },

  // ACCOMPAGNEMENTS
  {
    id: 'a1',
    name: 'Frites Maison',
    description: 'Frites fraîches, double cuisson',
    price: 3.50,
    categoryId: 'accompagnements',
    customizable: false,
    color: 'from-yellow-100 to-amber-300',
    image: '/images/products/frites-maison.png'
  },
  {
    id: 'a2',
    name: 'Frites Patates Douces',
    description: 'Sauce yaourt herbes offerte',
    price: 4.00,
    categoryId: 'accompagnements',
    customizable: false,
    color: 'from-orange-200 to-orange-400',
    image: '/images/products/frites-patates-douces.png'
  },
  {
    id: 'a3',
    name: 'Salade Fattouche',
    description: 'Crudités, menthe, pain pita croustillant',
    price: 3.50,
    categoryId: 'accompagnements',
    customizable: false,
    color: 'from-green-100 to-green-300',
    image: '/images/products/salade-fattouche.png'
  },
  {
    id: 'a4',
    name: 'Houmous & Pain',
    description: 'Houmous crémeux, huile d\'olive, pita chaude',
    price: 4.50,
    categoryId: 'accompagnements',
    customizable: false,
    color: 'from-amber-100 to-yellow-200',
    image: '/images/products/houmous-pain.png'
  },

  // BOISSONS
  {
    id: 'd1',
    name: 'Eau Minérale',
    description: 'Plate ou gazeuse (50cl)',
    price: 2.00,
    categoryId: 'boissons',
    customizable: false,
    color: 'from-blue-50 to-cyan-100',
    image: '/images/products/eau-minerale.png'
  },
  {
    id: 'd2',
    name: 'Soda',
    description: 'Coca, Fanta, Sprite (33cl)',
    price: 3.00,
    categoryId: 'boissons',
    customizable: false,
    color: 'from-red-100 to-red-200',
    image: '/images/products/soda.png'
  },
  {
    id: 'd3',
    name: 'Ayran',
    description: 'Yaourt salé traditionnel turc',
    price: 3.50,
    categoryId: 'boissons',
    customizable: false,
    color: 'from-gray-50 to-gray-100',
    image: '/images/products/ayran.png'
  },
  {
    id: 'd4',
    name: 'Limonade Maison',
    description: 'Citron, menthe, touche de fleur d\'oranger',
    price: 4.00,
    categoryId: 'boissons',
    customizable: false,
    badge: 'Frais',
    color: 'from-yellow-100 to-green-100',
    image: '/images/products/limonade-maison.png'
  },

  // DESSERTS
  {
    id: 's1',
    name: 'Baklava',
    description: '3 pièces aux noix et pistaches',
    price: 4.50,
    categoryId: 'desserts',
    customizable: false,
    color: 'from-amber-100 to-yellow-300',
    image: '/images/products/baklava.png'
  },
  {
    id: 's2',
    name: 'Kunafa Crémeuse',
    description: 'Cheveux d\'ange croustillants, crème, sirop',
    price: 5.50,
    categoryId: 'desserts',
    customizable: false,
    color: 'from-orange-100 to-amber-200',
    image: '/images/products/kunafa.png'
  },
  
  // ENFANTS
  {
    id: 'e1', 
    name: 'P\'tit Döner', 
    description: 'Mini pita döner poulet, frites maison, jus de fruit', 
    price: 7.50, 
    categoryId: 'enfants', 
    customizable: false,
    color: 'from-orange-100 to-yellow-200', 
    badge: 'Pour les petits',
    image: '/images/products/menu-enfant.png'
  },
  {
    id: 'e2', 
    name: 'P\'tit Falafel', 
    description: 'Mini pita falafel, crudités, jus de fruit', 
    price: 7.00, 
    categoryId: 'enfants', 
    customizable: false,
    color: 'from-green-100 to-yellow-100',
    image: '/images/products/menu-enfant.png'
  },
  {
    id: 'e3', 
    name: 'Assiette Enfant', 
    description: 'Riz, viande hachée, légumes, compote de fruits', 
    price: 8.00, 
    categoryId: 'enfants', 
    customizable: false,
    color: 'from-yellow-100 to-orange-100',
    image: '/images/products/menu-enfant.png'
  }
];

// Customization Options
export const CUSTOMIZATION_DATA = {
  bases: [
    { id: 'base_pita', name: 'Pain Pita', icon: '🥙' },
    { id: 'base_durum', name: 'Dürüm (Galette)', icon: '🌯' },
    { id: 'base_bowl', name: 'En Bol (Riz)', icon: '🥣' }
  ],
  proteins: [
    { id: 'prot_agneau', name: 'Agneau & Veau', price: 0, color: 'bg-orange-200' },
    { id: 'prot_poulet', name: 'Poulet Mariné', price: 0, color: 'bg-yellow-200' },
    { id: 'prot_vege', name: 'Option Végé (Falafel)', price: 0, color: 'bg-green-200' },
    { id: 'prot_mix', name: 'Mix Viandes', price: 1.50, color: 'bg-red-200' }
  ],
  garnishes: [
    'Salade Verte', 'Tomates', 'Oignons Rouges', 'Chou Rouge', 
    'Concombres', 'Persil Frais', 'Oignons Sumac', 'Piments Doux'
  ],
  sauces: [
    { id: 'sauce_blanche', name: 'Sauce Blanche', desc: 'Menthe & Ail' },
    { id: 'sauce_harissa', name: 'Harissa', desc: 'Piquante' },
    { id: 'sauce_samourai', name: 'Samouraï', desc: 'Fumé & Épicé' },
    { id: 'sauce_algerienne', name: 'Algérienne', desc: 'Oignons doux' },
    { id: 'sauce_tahini', name: 'Tahini', desc: 'Sésame' }
  ]
};
