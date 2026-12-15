import { RESTAURANT } from '../config.js';
import { isOpenNow } from '../utils/format.js';
import Icon from './Icon.jsx';

export default function Hero() {
  const open = isOpenNow();

  return (
    <section className="hero" id="top">
      <div className="hero__scene" aria-hidden="true">
        <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0B2231" />
              <stop offset="1" stopColor="#174156" />
            </linearGradient>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1F5A70" />
              <stop offset="1" stopColor="#0E2A3A" />
            </linearGradient>
          </defs>
          <rect width="1440" height="520" fill="url(#sky)" />
          <circle cx="1120" cy="150" r="70" fill="#E9DCC4" opacity=".14" />
          <circle cx="1120" cy="150" r="42" fill="#E9DCC4" opacity=".22" />
          {/* Falaise */}
          <path d="M0 520V250c60-30 110-80 190-70 70 8 90 70 150 90 50 16 80-10 120 10 30 16 30 60 20 100L460 520z" fill="#2A3E48" />
          <path d="M140 520c0-90 40-150 100-150s100 60 100 150z" fill="#0B1E28" />
          <path d="M1440 520V300c-50-20-90-60-160-50-60 9-70 60-130 70-40 6-70-14-110 0v200z" fill="#253842" />
          {/* Mer */}
          <rect y="380" width="1440" height="140" fill="url(#sea)" />
          <path d="M0 400c80 0 80-10 160-10s80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10" stroke="#E9DCC4" strokeOpacity=".12" strokeWidth="2" fill="none" />
          <path d="M0 440c80 0 80-10 160-10s80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10 80 10 160 10 80-10 160-10" stroke="#E9DCC4" strokeOpacity=".08" strokeWidth="2" fill="none" />
          {/* Barques */}
          <g transform="translate(760 372)">
            <path d="M0 10h90l-14 16H12z" fill="#C8693F" />
            <path d="M0 10h90" stroke="#E9DCC4" strokeWidth="3" />
            <path d="M44 10V-34l26 34z" fill="#E9DCC4" opacity=".85" />
          </g>
          <g transform="translate(980 392) scale(.7)">
            <path d="M0 10h90l-14 16H12z" fill="#2F7A8C" />
            <path d="M0 10h90" stroke="#E9DCC4" strokeWidth="3" />
          </g>
        </svg>
      </div>

      <div className="container hero__content">
        <p className="hero__status">
          <span className={`status-dot ${open ? 'is-open' : 'is-closed'}`} />
          {open ? 'Ouvert maintenant · jusqu’à minuit' : 'Actuellement fermé · commandes programmables'}
        </p>
        <p className="hero__arabic" lang="ar" dir="rtl">{RESTAURANT.nameAr}</p>
        <h1>
          La Méditerranée <em>à votre table</em>,
          <br />face à la mer.
        </h1>
        <p className="hero__lead">
          Cuisine méditerranéenne généreuse, produits de la mer et terrasses ouvertes sur la crique des pêcheurs.
          Commandez en ligne en livraison ou à emporter, ou réservez votre table en quelques secondes.
        </p>
        <div className="hero__actions">
          <a href="#carte" className="btn btn--primary">
            Commander en ligne <Icon name="arrow" size={18} />
          </a>
          <a href="#reservation" className="btn btn--light">Réserver une table</a>
        </div>
        <ul className="hero__facts">
          <li><strong>{RESTAURANT.reviews}+</strong><span>avis (démo)</span></li>
          <li><strong>3 formules</strong><span>sur place · livraison · drive</span></li>
          <li><strong>7j/7</strong><span>jusqu&rsquo;à minuit</span></li>
        </ul>
      </div>
    </section>
  );
}
