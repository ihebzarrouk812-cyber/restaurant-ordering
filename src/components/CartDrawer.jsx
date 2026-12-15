import { useEffect, useMemo, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { RESTAURANT } from '../config.js';
import { formatPrice, getTimeSlots, isValidPhone, toISODate } from '../utils/format.js';
import { buildOrderMessage, openWhatsApp } from '../utils/whatsapp.js';
import Icon from './Icon.jsx';
import Field from './Field.jsx';

const INITIAL_FORM = { name: '', phone: '', mode: 'delivery', address: '', date: '', time: '', notes: '' };

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, setQuantity, removeItem, clear } = useCart();
  const notify = useToast();
  const [form, setForm] = useState(() => ({ ...INITIAL_FORM, date: toISODate(new Date()) }));
  const [errors, setErrors] = useState({});
  const closeButton = useRef(null);

  const { minPreparationMinutes, deliveryFee, minDeliveryOrder } = RESTAURANT.order;
  const slots = useMemo(() => getTimeSlots(form.date, minPreparationMinutes), [form.date, minPreparationMinutes]);
  const fee = form.mode === 'delivery' && count > 0 ? deliveryFee : 0;
  const total = subtotal + fee;

  // Sélectionne automatiquement le premier créneau disponible.
  useEffect(() => {
    if (!slots.includes(form.time)) setForm((f) => ({ ...f, time: slots[0] ?? '' }));
  }, [slots, form.time]);

  // Accessibilité : Échap pour fermer, focus initial, blocage du défilement.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (count === 0) next.cart = 'Votre commande est vide.';
    if (form.name.trim().length < 2) next.name = 'Veuillez indiquer votre nom.';
    if (!isValidPhone(form.phone)) next.phone = 'Veuillez indiquer un numéro de téléphone valide.';
    if (form.mode === 'delivery' && form.address.trim().length < 5) next.address = 'Veuillez préciser l’adresse de livraison.';
    if (form.mode === 'delivery' && subtotal < minDeliveryOrder) next.cart = `Le minimum de commande en livraison est de ${formatPrice(minDeliveryOrder)}.`;
    if (!form.date) next.date = 'Veuillez choisir une date.';
    if (!form.time) next.time = 'Aucun créneau disponible à cette date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const message = buildOrderMessage({
      items,
      subtotal,
      deliveryFee: fee,
      total,
      customer: { ...form, name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), notes: form.notes.trim() },
    });
    openWhatsApp(message);
    notify('Votre commande a été préparée. Il ne reste qu’à l’envoyer sur WhatsApp.');
  };

  return (
    <>
      <div className={`overlay ${isOpen ? 'is-open' : ''}`} onClick={closeCart} aria-hidden="true" />
      <aside className={`drawer ${isOpen ? 'is-open' : ''}`} aria-label="Votre commande" aria-hidden={!isOpen} role="dialog" aria-modal="true">
        <div className="drawer__head">
          <div>
            <h2>Votre commande</h2>
            <p>{count} article{count > 1 ? 's' : ''}</p>
          </div>
          <button ref={closeButton} type="button" className="icon-btn" onClick={closeCart} aria-label="Fermer la commande">
            <Icon name="close" />
          </button>
        </div>

        <form className="drawer__body" onSubmit={handleSubmit} noValidate>
          {count === 0 ? (
            <div className="drawer__empty">
              <Icon name="bag" size={36} />
              <p className="drawer__empty-title">Votre commande est vide</p>
              <p>Parcourez notre carte et ajoutez les plats de votre choix.</p>
              <a href="#carte" className="btn btn--ghost btn--sm" onClick={closeCart}>Voir la carte</a>
            </div>
          ) : (
            <ul className="lines">
              {items.map((item) => (
                <li key={item.id} className="line">
                  <div className="line__info">
                    <strong>{item.name}</strong>
                    <span>{formatPrice(item.price)} / unité</span>
                  </div>
                  <div className="stepper" aria-label={`Quantité de ${item.name}`}>
                    <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label="Diminuer"><Icon name="minus" size={14} /></button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label="Augmenter"><Icon name="plus" size={14} /></button>
                  </div>
                  <button type="button" className="line__remove" onClick={() => removeItem(item.id)} aria-label={`Retirer ${item.name}`}>
                    <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {errors.cart && <p className="form-error">{errors.cart}</p>}

          <fieldset className="fieldset">
            <legend>Mode de retrait</legend>
            <div className="segmented">
              <label className={form.mode === 'delivery' ? 'is-checked' : ''}>
                <input type="radio" name="mode" value="delivery" checked={form.mode === 'delivery'} onChange={update('mode')} />
                <Icon name="scooter" size={18} /> Livraison
              </label>
              <label className={form.mode === 'pickup' ? 'is-checked' : ''}>
                <input type="radio" name="mode" value="pickup" checked={form.mode === 'pickup'} onChange={update('mode')} />
                <Icon name="car" size={18} /> À emporter / Drive
              </label>
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend>Vos coordonnées</legend>
            <Field label="Nom complet" error={errors.name}>
              <input value={form.name} onChange={update('name')} autoComplete="name" placeholder="Prénom et nom" />
            </Field>
            <Field label="Téléphone" error={errors.phone}>
              <input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="+216 XX XXX XXX" />
            </Field>
            {form.mode === 'delivery' && (
              <Field label="Adresse de livraison" error={errors.address}>
                <input value={form.address} onChange={update('address')} autoComplete="street-address" placeholder="Rue, quartier, point de repère" />
              </Field>
            )}
            <div className="grid-2">
              <Field label="Date" error={errors.date}>
                <input type="date" value={form.date} min={toISODate(new Date())} onChange={update('date')} />
              </Field>
              <Field label="Heure" error={errors.time}>
                <select value={form.time} onChange={update('time')} disabled={slots.length === 0}>
                  {slots.length === 0 && <option value="">Complet aujourd&rsquo;hui</option>}
                  {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Remarques (facultatif)">
              <textarea rows={2} value={form.notes} onChange={update('notes')} placeholder="Allergies, cuisson, couverts, précisions…" />
            </Field>
          </fieldset>

          <div className="drawer__foot">
            <dl className="totals">
              <div><dt>Sous-total</dt><dd>{formatPrice(subtotal)}</dd></div>
              {fee > 0 && <div><dt>Livraison</dt><dd>{formatPrice(fee)}</dd></div>}
              <div className="totals__grand"><dt>Total estimé</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <button type="submit" className="btn btn--primary btn--block" disabled={count === 0}>
              <Icon name="whatsapp" /> Envoyer la commande
            </button>
            <p className="drawer__legal">
              La commande est définitive après confirmation par notre équipe. Paiement à la livraison ou au retrait.
            </p>
            {count > 0 && (
              <button type="button" className="link-btn" onClick={clear}>Vider la commande</button>
            )}
          </div>
        </form>
      </aside>
    </>
  );
}
