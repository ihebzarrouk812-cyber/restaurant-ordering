import { RESTAURANT } from '../config.js';
import { formatLongDate, formatPrice } from './format.js';

/** Ouvre WhatsApp (application ou WhatsApp Web) avec un message pré-rédigé. */
export function openWhatsApp(message) {
  const url = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/** Message de commande structuré, destiné à l'établissement. */
export function buildOrderMessage({ items, subtotal, deliveryFee, total, customer }) {
  const lines = items
    .map((item) => `• ${item.quantity} × ${item.name} — ${formatPrice(item.price * item.quantity)}`)
    .join('\n');

  const modeLine =
    customer.mode === 'delivery'
      ? `🛵 Livraison : ${customer.address}`
      : '🚗 À emporter / Drive';

  return [
    '*NOUVELLE COMMANDE — Étoile Bleue*',
    '',
    lines,
    '',
    `Sous-total : ${formatPrice(subtotal)}`,
    deliveryFee > 0 ? `Livraison : ${formatPrice(deliveryFee)}` : null,
    `*Total estimé : ${formatPrice(total)}*`,
    '',
    `👤 ${customer.name}`,
    `📞 ${customer.phone}`,
    modeLine,
    `🕒 ${formatLongDate(customer.date)} à ${customer.time}`,
    customer.notes ? `📝 ${customer.notes}` : null,
    '',
    'Merci de confirmer la prise en charge de cette commande.',
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/** Message de demande de réservation. */
export function buildReservationMessage(r) {
  return [
    '*DEMANDE DE RÉSERVATION — Étoile Bleue*',
    '',
    `👤 ${r.name}`,
    `📞 ${r.phone}`,
    `📅 ${formatLongDate(r.date)} à ${r.time}`,
    `👥 ${r.guests} personne${r.guests > 1 ? 's' : ''}`,
    `📍 Préférence : ${r.area}`,
    r.occasion !== 'Aucune' ? `🎉 Occasion : ${r.occasion}` : null,
    r.notes ? `📝 ${r.notes}` : null,
    '',
    'Merci de confirmer la disponibilité.',
  ]
    .filter((line) => line !== null)
    .join('\n');
}
