import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Check, MapPin, PackageCheck } from 'lucide-react';
import { CITY, GROUP_LABELS } from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR, selectionToItems } from '../lib/pricing';
import SmartImage from '../components/SmartImage';

const billDate = new Date(Date.now() + 30 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export default function Success() {
  const { member } = useSubscription();

  if (!member) {
    return (
      <div className="shell empty-page">
        <h1>Nothing to show here yet.</h1>
        <p>Complete the demo checkout to see your confirmation.</p>
        <Link to="/build" className="btn btn--primary btn--large">Build my package <ArrowRight size={18} /></Link>
      </div>
    );
  }

  const items = selectionToItems(member.selection);

  return (
    <div className="success-page shell">
      <div className="success-hero">
        <div className="success-hero__icon"><Check size={34} /></div>
        <span className="eyebrow">Confirmed · Demo booking</span>
        <h1>Welcome home, {member.name.split(' ')[0]}.</h1>
        <p>Your lifestyle package is all set. Everything arrives together — no juggling, no follow-ups.</p>
        <div className="success-hero__meta">
          <span><PackageCheck size={16} /> Booking {member.orderId}</span>
          <span><MapPin size={16} /> {member.locality}, {CITY.name}</span>
          <span><CalendarCheck size={16} /> First bill {billDate}</span>
        </div>
      </div>

      <div className="success-grid">
        <section className="panel">
          <h2>Your package</h2>
          <ul className="success-items">
            {items.map((item) => (
              <li key={item.id}><SmartImage src={item.image} fallback={item.fallback} alt="" /><div><strong>{item.name}</strong><span>{GROUP_LABELS[item.group]}</span></div><span>{formatINR(item.price)}</span></li>
            ))}
          </ul>
        </section>
        <section className="panel panel--accent">
          <h2>Your monthly bill</h2>
          <strong className="success-total">{formatINR(member.total)}</strong>
          <p>One payment covers everything above.</p>
          <div className="success-save">Saving {formatINR(member.savings)} every month vs renting separately</div>
          <Link to="/dashboard" className="btn btn--primary btn--full">View my lifestyle <ArrowRight size={17} /></Link>
        </section>
      </div>

      <p className="reassure"><Check size={16} /> Prototype confirmation — no real booking or payment was made.</p>
    </div>
  );
}
