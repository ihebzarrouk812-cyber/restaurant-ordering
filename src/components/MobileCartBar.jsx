import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import Icon from './Icon.jsx';

/** Barre fixe affichée sur mobile dès qu'un article est dans la commande. */
export default function MobileCartBar() {
  const { count, subtotal, openCart, isOpen } = useCart();
  if (count === 0 || isOpen) return null;

  return (
    <button type="button" className="mobile-bar" onClick={openCart}>
      <span className="mobile-bar__count">{count}</span>
      <span>Voir ma commande</span>
      <strong>{formatPrice(subtotal)}</strong>
      <Icon name="arrow" size={18} />
    </button>
  );
}
