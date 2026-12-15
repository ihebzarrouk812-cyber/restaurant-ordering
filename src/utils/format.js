import { CURRENCY, RESTAURANT } from '../config.js';

/** Formate un montant en dinars tunisiens : 12.5 → « 12,500 DT » */
export function formatPrice(value) {
  const amount = Number.isFinite(value) ? value : 0;
  return `${amount.toFixed(3).replace('.', ',')} ${CURRENCY}`;
}

/** Date locale au format AAAA-MM-JJ (sans décalage UTC) */
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** « 2026-11-21 » → « samedi 21 novembre » */
export function formatLongDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

/**
 * Créneaux horaires disponibles pour une date donnée, par pas de 30 minutes.
 * Pour le jour même, les créneaux tiennent compte d'un délai minimal.
 */
export function getTimeSlots(isoDate, minDelayMinutes = 0) {
  const { open, close } = RESTAURANT.hours;
  const now = new Date();
  const isToday = isoDate === toISODate(now);
  const earliest = isToday
    ? now.getHours() * 60 + now.getMinutes() + minDelayMinutes
    : open * 60;

  const slots = [];
  for (let minutes = open * 60; minutes < close * 60; minutes += 30) {
    if (minutes < earliest) continue;
    const h = String(Math.floor(minutes / 60)).padStart(2, '0');
    const m = String(minutes % 60).padStart(2, '0');
    slots.push(`${h}:${m}`);
  }
  return slots;
}

/** L'établissement est-il ouvert actuellement ? */
export function isOpenNow(date = new Date()) {
  const { open, close } = RESTAURANT.hours;
  const hour = date.getHours();
  return hour >= open && hour < close;
}

/** Validation simple d'un numéro tunisien ou international */
export function isValidPhone(value) {
  const digits = value.replace(/[^\d]/g, '');
  return digits.length >= 8 && digits.length <= 15;
}
