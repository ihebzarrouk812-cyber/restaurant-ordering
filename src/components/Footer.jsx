import { RESTAURANT } from '../config.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">{RESTAURANT.name}</p>
          <p className="footer__ar" lang="ar" dir="rtl">{RESTAURANT.nameAr}</p>
        </div>
        <p>
          © {new Date().getFullYear()} {RESTAURANT.name} {RESTAURANT.tagline}, {RESTAURANT.city}. Tous droits réservés.
        </p>
        <a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a>
      </div>
    </footer>
  );
}
