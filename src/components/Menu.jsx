import { useMemo, useState } from 'react';
import { CATEGORIES, MENU } from '../data/menu.js';
import MenuCard from './MenuCard.jsx';

export default function Menu() {
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.filter((item) => {
      const inCategory = active === 'all' || item.category === active;
      const matches = !q || `${item.name} ${item.description}`.toLowerCase().includes(q);
      return inCategory && matches;
    });
  }, [active, query]);

  return (
    <section className="section menu" id="carte" aria-labelledby="menu-title">
      <div className="container">
        <header className="section__head">
          <div>
            <p className="eyebrow">Commande en ligne</p>
            <h2 id="menu-title">Notre carte</h2>
          </div>
          <p className="section__intro">
            Composez votre commande, choisissez l&rsquo;horaire qui vous convient : votre demande est transmise
            directement à notre équipe, qui vous la confirme dans les plus brefs délais.
          </p>
        </header>

        <div className="menu__toolbar">
          <div className="tabs" role="tablist" aria-label="Catégories de la carte">
            <button type="button" role="tab" aria-selected={active === 'all'} className={`tab ${active === 'all' ? 'is-active' : ''}`} onClick={() => setActive('all')}>
              Toute la carte
            </button>
            {CATEGORIES.map((cat) => (
              <button key={cat.id} type="button" role="tab" aria-selected={active === cat.id} className={`tab ${active === cat.id ? 'is-active' : ''}`} onClick={() => setActive(cat.id)}>
                {cat.label}
              </button>
            ))}
          </div>
          <label className="search">
            <span className="visually-hidden">Rechercher un plat</span>
            <input type="search" placeholder="Rechercher un plat…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>

        {items.length > 0 ? (
          <div className="menu__grid">
            {items.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        ) : (
          <p className="menu__empty">Aucun plat ne correspond à votre recherche.</p>
        )}

        <p className="menu__note">
          Prix en dinars tunisiens, toutes taxes comprises. Certains plats dépendent de l&rsquo;arrivage du jour.
          Merci de nous signaler toute allergie dans le champ « Remarques » de votre commande.
        </p>
      </div>
    </section>
  );
}
