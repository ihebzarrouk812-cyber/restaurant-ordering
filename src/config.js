/**
 * Configuration de l'établissement.
 * Toutes les informations modifiables par le restaurant sont centralisées ici.
 */
export const RESTAURANT = {
  name: 'Étoile Bleue',
  nameAr: 'مقهى ومطعم النجمة الزرقاء',
  tagline: 'Café & Restaurant',
  city: 'Tunisie',
  phoneDisplay: '+216 00 000 000',
  phone: '+21600000000',
  whatsapp: '21600000000', // format international, sans « + » ni espaces
  website: 'https://example.com/',
  plusCode: 'Adresse de démonstration',
  mapsQuery: 'Tunis, Tunisie',
  rating: 4.5,
  reviews: 120,
  priceRange: '10 – 60 DT par personne',
  hours: {
    open: 7, // heure d'ouverture (à confirmer)
    close: 24, // fermeture à minuit
  },
  order: {
    minPreparationMinutes: 45,
    deliveryFee: 5, // frais de livraison indicatifs (DT)
    minDeliveryOrder: 25, // minimum de commande en livraison (DT)
  },
  reservation: {
    maxGuests: 30,
    groupThreshold: 12, // au-delà : traité comme un événement privé
  },
};

export const CURRENCY = 'DT';
