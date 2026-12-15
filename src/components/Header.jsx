import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { RESTAURANT } from '../config.js';
import Icon from './Icon.jsx';

const LINKS = [
  { href: '#carte', label: 'La carte' },
  { href: '#reservation', label: 'Réserver' },
  { href: '#contact', label: 'Accès & contact' },
];

export default function Header() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label={`${RESTAURANT.name}, retour en haut de page`}>
          <span className="brand__mark">É</span>
          <span className="brand__text">
            <strong>{RESTAURANT.name}</strong>
            <small>{RESTAURANT.tagline} · {RESTAURANT.city}</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Navigation principale">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--ghost btn--sm header__reserve" href="#reservation">Réserver une table</a>
          <button type="button" className="cart-trigger" onClick={openCart} aria-label={`Ouvrir la commande, ${count} article(s)`}>
            <Icon name="bag" size={18} />
            <span className="cart-trigger__label">Commande</span>
            <span className="cart-trigger__count">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
