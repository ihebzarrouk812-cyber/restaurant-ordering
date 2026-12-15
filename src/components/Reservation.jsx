import { useEffect, useMemo, useState } from 'react';
import { RESTAURANT } from '../config.js';
import { useToast } from '../context/ToastContext.jsx';
import { getTimeSlots, isValidPhone, toISODate } from '../utils/format.js';
import { buildReservationMessage, openWhatsApp } from '../utils/whatsapp.js';
import Icon from './Icon.jsx';
import Field from './Field.jsx';

const AREAS = ['Terrasse vue mer', 'Salle intérieure', 'Près de l’aire de jeux', 'Sans préférence'];
const OCCASIONS = ['Aucune', 'Anniversaire', 'Repas d’affaires', 'Fiançailles', 'Fête de famille', 'Autre événement'];

const initialState = () => ({
  name: '',
  phone: '',
  date: toISODate(new Date()),
  time: '',
  guests: 2,
  area: AREAS[0],
  occasion: OCCASIONS[0],
  notes: '',
});

export default function Reservation() {
  const notify = useToast();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const slots = useMemo(() => getTimeSlots(form.date, 30), [form.date]);
  const { maxGuests, groupThreshold } = RESTAURANT.reservation;

  useEffect(() => {
    if (!slots.includes(form.time)) setForm((f) => ({ ...f, time: slots[0] ?? '' }));
  }, [slots, form.time]);

  const update = (field) => (e) => {
    const value = field === 'guests' ? Number(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Veuillez indiquer votre nom.';
    if (!isValidPhone(form.phone)) next.phone = 'Numéro de téléphone invalide.';
    if (!form.time) next.time = 'Aucun créneau disponible à cette date.';
    if (form.guests < 1 || form.guests > maxGuests) next.guests = `Entre 1 et ${maxGuests} personnes.`;
    setErrors(next);
    if (Object.keys(next).length) return;

    openWhatsApp(buildReservationMessage({ ...form, name: form.name.trim(), phone: form.phone.trim(), notes: form.notes.trim() }));
    notify('Votre demande de réservation est prête à être envoyée.');
  };

  return (
    <section className="section reservation" id="reservation" aria-labelledby="resa-title">
      <div className="container reservation__grid">
        <div className="reservation__intro">
          <p className="eyebrow eyebrow--light">Réservation</p>
          <h2 id="resa-title">Réservez votre table <em>face à la mer</em></h2>
          <p>
            Pour un déjeuner en terrasse, un dîner en famille ou une réception privée, indiquez-nous vos préférences.
            Notre équipe vous confirme la disponibilité par téléphone ou WhatsApp.
          </p>
          <ul className="reservation__points">
            <li><Icon name="check" size={18} /> Confirmation rapide par notre équipe</li>
            <li><Icon name="check" size={18} /> Terrasses avec vue sur le vieux port</li>
            <li><Icon name="check" size={18} /> Groupes de plus de {groupThreshold} personnes : devis personnalisé</li>
          </ul>
        </div>

        <form className="card-form" onSubmit={handleSubmit} noValidate>
          <div className="grid-2">
            <Field label="Nom complet" error={errors.name}>
              <input value={form.name} onChange={update('name')} autoComplete="name" placeholder="Prénom et nom" />
            </Field>
            <Field label="Téléphone" error={errors.phone}>
              <input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="+216 XX XXX XXX" />
            </Field>
          </div>
          <div className="grid-3">
            <Field label="Date">
              <input type="date" value={form.date} min={toISODate(new Date())} onChange={update('date')} />
            </Field>
            <Field label="Heure" error={errors.time}>
              <select value={form.time} onChange={update('time')} disabled={slots.length === 0}>
                {slots.length === 0 && <option value="">Complet</option>}
                {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
              </select>
            </Field>
            <Field label="Personnes" error={errors.guests}>
              <input type="number" min={1} max={maxGuests} value={form.guests} onChange={update('guests')} />
            </Field>
          </div>
          <div className="grid-2">
            <Field label="Emplacement souhaité">
              <select value={form.area} onChange={update('area')}>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </Field>
            <Field label="Occasion">
              <select value={form.occasion} onChange={update('occasion')}>
                {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
          </div>
          {form.guests > groupThreshold && (
            <p className="form-hint">
              Pour un groupe de {form.guests} personnes, notre équipe vous recontactera afin de vous proposer un menu adapté.
            </p>
          )}
          <Field label="Demande particulière (facultatif)">
            <textarea rows={3} value={form.notes} onChange={update('notes')} placeholder="Chaise bébé, gâteau, décoration, régime alimentaire…" />
          </Field>
          <button type="submit" className="btn btn--primary btn--block">
            <Icon name="whatsapp" /> Envoyer la demande de réservation
          </button>
          <p className="form-legal">Votre réservation est confirmée uniquement après réponse de l&rsquo;établissement.</p>
        </form>
      </div>
    </section>
  );
}
