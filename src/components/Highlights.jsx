import Icon from './Icon.jsx';

const ITEMS = [
  { icon: 'wave', title: 'Vue sur la mer', text: 'Des terrasses ouvertes sur le vieux port et la crique des barques de pêcheurs.' },
  { icon: 'sparkle', title: 'Cuisine méditerranéenne', text: 'Produits frais de la région, fruits de mer et spécialités généreuses à partager.' },
  { icon: 'child', title: 'Pensé pour les familles', text: 'Une aire de jeux aménagée pour que les enfants profitent aussi du moment.' },
  { icon: 'calendar', title: 'Événements privés', text: 'Anniversaires, repas d’entreprise, fiançailles : nous organisons vos réceptions.' },
];

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Points forts de l'établissement">
      <div className="container highlights__grid">
        {ITEMS.map((item) => (
          <article key={item.title} className="highlight">
            <span className="highlight__icon"><Icon name={item.icon} size={22} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
