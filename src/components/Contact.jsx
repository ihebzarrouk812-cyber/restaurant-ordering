import { RESTAURANT } from '../config.js';
import Icon from './Icon.jsx';

export default function Contact() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(RESTAURANT.mapsQuery)}&z=16&output=embed`;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section__head">
          <div>
            <p className="eyebrow">Accès & contact</p>
            <h2 id="contact-title">Nous trouver</h2>
          </div>
        </header>

        <div className="contact__grid">
          <div className="contact__card">
            <InfoRow icon="pin" label="Adresse">
              Adresse de démonstration, Tunisie
              <small>{RESTAURANT.plusCode}</small>
            </InfoRow>
            <InfoRow icon="clock" label="Horaires">
              Tous les jours, jusqu&rsquo;à minuit
            </InfoRow>
            <InfoRow icon="phone" label="Téléphone & WhatsApp">
              <a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a>
            </InfoRow>
            <InfoRow icon="globe" label="Visite virtuelle">
              <a href={RESTAURANT.website} target="_blank" rel="noopener noreferrer">example.com</a>
            </InfoRow>
            <ul className="services">
              <li>Sur place</li>
              <li>Livraison</li>
              <li>Drive</li>
              <li>Aire de jeux</li>
              <li>Événements privés</li>
              <li>{RESTAURANT.priceRange}</li>
            </ul>
          </div>
          <div className="contact__map">
            <iframe title={`Plan d'accès ${RESTAURANT.name}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, children }) {
  return (
    <div className="info-row">
      <span className="info-row__icon"><Icon name={icon} /></span>
      <div>
        <span className="info-row__label">{label}</span>
        <div className="info-row__value">{children}</div>
      </div>
    </div>
  );
}
