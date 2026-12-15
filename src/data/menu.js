/**
 * Carte du restaurant.
 * Les prix sont indicatifs (en dinars tunisiens) et doivent être validés par l'établissement.
 */
export const CATEGORIES = [
  { id: 'breakfast', label: 'Petit-déjeuner' },
  { id: 'starters', label: 'Entrées & salades' },
  { id: 'pasta', label: 'Pâtes & risottos' },
  { id: 'mains', label: 'Plats & grillades' },
  { id: 'pizza', label: 'Pizzas' },
  { id: 'desserts', label: 'Crêpes & desserts' },
  { id: 'drinks', label: 'Boissons' },
];

export const MENU = [
  // Petit-déjeuner
  { id: 'pdj-princier', category: 'breakfast', name: 'Petit-déjeuner Princier', description: 'Pancakes au chocolat, viennoiserie, jus frais, boisson chaude, pain, beurre, confiture et yaourt.', price: 9.5, badge: 'Signature' },
  { id: 'pdj-tunisien', category: 'breakfast', name: 'Petit-déjeuner Tunisien', description: 'Œufs, fromage, olives, huile d’olive, bsissa, pain tabouna et thé à la menthe.', price: 11 },
  { id: 'pdj-continental', category: 'breakfast', name: 'Petit-déjeuner Continental', description: 'Viennoiseries, pain, beurre, confiture, jus d’orange pressé et café au choix.', price: 8 },

  // Entrées & salades
  { id: 'sal-mechouia', category: 'starters', name: 'Salade Méchouia', description: 'Poivrons et tomates grillés, thon, œuf et olives, huile d’olive vierge.', price: 10 },
  { id: 'sal-cesar', category: 'starters', name: 'Salade César', description: 'Poulet grillé, romaine, croûtons, parmesan et sauce César maison.', price: 16 },
  { id: 'brik', category: 'starters', name: 'Brik à l’œuf', description: 'Feuille croustillante, œuf coulant, thon, persil et câpres.', price: 6 },
  { id: 'soupe-poisson', category: 'starters', name: 'Soupe de poisson', description: 'Recette méditerranéenne, croûtons et rouille.', price: 12 },

  // Pâtes & risottos
  { id: 'spag-fdm', category: 'pasta', name: 'Spaghetti aux fruits de mer', description: 'Crevettes, calamars et moules, sauce tomate légèrement relevée.', price: 32, badge: 'Recommandé' },
  { id: 'risotto-poulet', category: 'pasta', name: 'Risotto au poulet', description: 'Riz crémeux, émincé de poulet, champignons et parmesan. Portion généreuse.', price: 24 },
  { id: 'lasagnes', category: 'pasta', name: 'Lasagnes bolognaise', description: 'Bœuf mijoté, béchamel et fromage gratiné.', price: 22 },
  { id: 'penne-arrabiata', category: 'pasta', name: 'Penne all’arrabbiata', description: 'Sauce tomate pimentée, ail, basilic frais.', price: 16 },

  // Plats & grillades
  { id: 'delice-terre-mer', category: 'mains', name: 'Délice Terre & Mer', description: 'La spécialité de la maison : grillades et fruits de mer réunis dans une assiette généreuse, idéale à partager.', price: 58, badge: 'Spécialité', serves: '2 personnes' },
  { id: 'escalope-milanaise', category: 'mains', name: 'Escalope milanaise', description: 'Escalope panée dorée, frites maison et salade.', price: 26 },
  { id: 'poisson-grille', category: 'mains', name: 'Poisson du jour grillé', description: 'Selon arrivage du port, légumes grillés et sauce citronnée.', price: 45 },
  { id: 'couscous-poisson', category: 'mains', name: 'Couscous au poisson', description: 'Couscous traditionnel, poisson et légumes.', price: 30 },

  // Pizzas
  { id: 'pizza-maison', category: 'pizza', name: 'Pizza Étoile Bleue', description: 'La pizza de la maison : fruits de mer, mozzarella et herbes fraîches.', price: 28, badge: 'Maison' },
  { id: 'pizza-4fromages', category: 'pizza', name: 'Pizza Quatre Fromages', description: 'Mozzarella, gorgonzola, emmental et parmesan.', price: 22 },
  { id: 'pizza-margherita', category: 'pizza', name: 'Pizza Margherita', description: 'Sauce tomate, mozzarella, basilic.', price: 15 },
  { id: 'pizza-neptune', category: 'pizza', name: 'Pizza Neptune', description: 'Thon, oignons, olives et mozzarella.', price: 19 },

  // Crêpes & desserts
  { id: 'gaufre-nutella', category: 'desserts', name: 'Gaufre Nutella', description: 'Gaufre croustillante, Nutella généreux et éclats de noisettes.', price: 10 },
  { id: 'crepe-chocolat', category: 'desserts', name: 'Crêpe chocolat-banane', description: 'Crêpe fine, chocolat fondu et rondelles de banane.', price: 9 },
  { id: 'fondant', category: 'desserts', name: 'Fondant au chocolat', description: 'Cœur coulant, boule de glace vanille.', price: 12 },

  // Boissons
  { id: 'cappuccino', category: 'drinks', name: 'Cappuccino', description: 'Espresso, lait mousseux et cacao.', price: 5 },
  { id: 'express', category: 'drinks', name: 'Express', description: 'Café serré, torréfaction italienne.', price: 3 },
  { id: 'chocolat-chaud', category: 'drinks', name: 'Chocolat chaud', description: 'Chocolat onctueux, chantilly en option.', price: 6 },
  { id: 'jus-frais', category: 'drinks', name: 'Jus frais pressé', description: 'Orange, fraise ou citronnade selon la saison.', price: 7 },
  { id: 'the-menthe', category: 'drinks', name: 'Thé à la menthe aux pignons', description: 'La tradition tunisienne.', price: 5 },
];
