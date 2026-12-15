import { memo, useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatPrice } from '../utils/format.js';
import Icon from './Icon.jsx';

function MenuCard({ item }) {
  const { addItem } = useCart();
  const notify = useToast();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleAdd = () => {
    addItem(item);
    notify(`« ${item.name} » a été ajouté à votre commande`);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="dish">
      <div className="dish__body">
        <div className="dish__title">
          <h3>{item.name}</h3>
          {item.badge && <span className="badge">{item.badge}</span>}
        </div>
        <p className="dish__desc">{item.description}</p>
        {item.serves && <p className="dish__serves"><Icon name="users" size={14} /> Pour {item.serves}</p>}
      </div>
      <div className="dish__foot">
        <span className="dish__price">{formatPrice(item.price)}</span>
        <button type="button" className={`add-btn ${added ? 'is-added' : ''}`} onClick={handleAdd} aria-label={`Ajouter ${item.name} à la commande`}>
          <Icon name={added ? 'check' : 'plus'} size={16} />
          {added ? 'Ajouté' : 'Ajouter'}
        </button>
      </div>
    </article>
  );
}

export default memo(MenuCard);
