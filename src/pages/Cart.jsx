import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarCheck, MapPin, Minus, Truck } from 'lucide-react';
import { CITY, GROUP_LABELS, TENURES } from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR } from '../lib/pricing';
import PriceSummary from '../components/PriceSummary';
import SmartImage from '../components/SmartImage';

export default function Cart() {
  const navigate = useNavigate();
  const { selection, selectItem, tenure, setTenure, locality, setLocality, pricing } = useSubscription();

  if (pricing.empty) {
    return (
      <div className="shell empty-page">
        <h1>Your cart is empty.</h1>
        <p>Build a package first — it takes about two minutes.</p>
        <Link to="/build" className="btn btn--primary btn--large">Build my package <ArrowRight size={18} /></Link>
      </div>
    );
  }

  return (
    <div className="cart-page shell">
      <div className="page-head">
        <span className="eyebrow">Almost there</span>
        <h1>Your package, one glance.</h1>
        <p>Everything below is included in one monthly bill. Change your mind? Just remove an item.</p>
      </div>

      <div className="builder-grid">
        <div className="builder-main">
          <section className="panel">
            <h2>What's in your package</h2>
            <ul className="cart-list">
              {pricing.items.map((item) => (
                <li key={item.id}>
                  <SmartImage src={item.image} fallback={item.fallback} alt="" />
                  <div className="cart-list__info"><strong>{item.name}</strong><span>{GROUP_LABELS[item.group]} · {formatINR(item.price)}/month alone</span></div>
                  <button onClick={() => selectItem(item.group, item.id)} aria-label={`Remove ${item.name}`}><Minus size={16} /> Remove</button>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <h2>How long would you like it?</h2>
            <p className="panel__sub">Longer commitments unlock a bigger discount — and you can still swap items.</p>
            <div className="tenure-grid">
              {TENURES.map((t) => (
                <button key={t.months} className={`tenure ${tenure === t.months ? 'is-active' : ''}`} onClick={() => setTenure(t.months)}>
                  <strong>{t.label}</strong>
                  <span>{t.note}</span>
                  {t.discount > 0 && <em>Save {Math.round(t.discount * 100)}%</em>}
                </button>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2>Where should we deliver?</h2>
            <label className="field">
              <span><MapPin size={15} /> Bengaluru neighbourhood</span>
              <select value={locality} onChange={(e) => setLocality(e.target.value)}>
                {CITY.areas.map((area) => <option key={area} value={area}>{area}, Bengaluru</option>)}
              </select>
            </label>
            <div className="delivery-note"><Truck size={18} /><div><strong>One delivery, {CITY.moveInDays} days from today</strong><span>All your items arrive together in {locality} and are set up before you move in.</span></div></div>
            <div className="delivery-note"><CalendarCheck size={18} /><div><strong>One bill, every month</strong><span>No chasing separate landlords, lenders or rental partners.</span></div></div>
          </section>
        </div>

        <div className="builder-side">
          <PriceSummary cta="Continue to checkout" onCTA={() => navigate('/checkout')} />
          <Link to="/build" className="back-link">← Back to the builder</Link>
        </div>
      </div>
    </div>
  );
}
