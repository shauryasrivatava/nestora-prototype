import { Check, Plus } from 'lucide-react';
import { formatINR } from '../lib/pricing';

export default function ItemCard({ item, selected, onSelect }) {
  return (
    <article className={`item-card ${selected ? 'is-selected' : ''}`}>
      <div className="item-card__media">
        <img src={item.image} alt="" loading="lazy" />
        {item.badge && <span className="item-card__badge">{item.badge}</span>}
      </div>
      <div className="item-card__body">
        <h3>{item.name}</h3>
        <p className="item-card__subtitle">{item.subtitle}</p>
        <ul className="item-card__specs">
          {item.specs.map((spec) => <li key={spec}>{spec}</li>)}
        </ul>
        <div className="item-card__foot">
          <div className="item-card__price">
            <strong>{formatINR(item.price)}</strong>
            <span>/ month alone</span>
          </div>
          <button
            type="button"
            className={`btn ${selected ? 'btn--selected' : 'btn--outline'} btn--small`}
            onClick={() => onSelect(item.group, item.id)}
          >
            {selected ? <><Check size={16} /> Added</> : <><Plus size={16} /> Add</>}
          </button>
        </div>
      </div>
    </article>
  );
}
