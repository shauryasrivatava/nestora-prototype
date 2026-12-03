import { Link } from 'react-router-dom';
import {
  ArrowRight, CalendarDays, Headphones, Home as HomeIcon, MapPin,
  RefreshCw, Sparkles, Wallet,
} from 'lucide-react';
import { CITY, GROUP_LABELS } from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR, selectionToItems } from '../lib/pricing';
import SmartImage from '../components/SmartImage';

const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

export default function Dashboard() {
  const { member, pricing, locality } = useSubscription();
  const name = member?.name?.split(' ')[0] || 'Alex';
  const items = member ? selectionToItems(member.selection) : pricing.items;
  const total = member?.total ?? pricing.total;
  const savings = member?.savings ?? pricing.totalSavings;
  const activeLocality = member?.locality ?? locality;

  const chart = months.map((month, i) => ({ month, value: savings * (i + 1) }));
  const max = Math.max(...chart.map((d) => d.value), 1);

  return (
    <div className="dashboard-page shell">
      <div className="page-head page-head--row">
        <div>
          <span className="eyebrow">My lifestyle</span>
          <h1>Good to see you, {name}.</h1>
          <p><MapPin size={14} /> {activeLocality}, {CITY.name} · Everything in one place.</p>
        </div>
        <Link to="/build" className="btn btn--outline"><RefreshCw size={16} /> Change my package</Link>
      </div>

      <div className="stat-grid">
        <div className="stat"><span><Wallet size={18} /> Monthly bill</span><strong>{formatINR(total)}</strong><small>One payment, everything included</small></div>
        <div className="stat stat--save"><span><Sparkles size={18} /> Monthly savings</span><strong>{formatINR(savings)}</strong><small>Compared with renting separately</small></div>
        <div className="stat"><span><CalendarDays size={18} /> Next bill</span><strong>1st of next month</strong><small>Free swaps anytime before then</small></div>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel__head"><h2>Active items</h2><span className="status-pill"><span /> All in sync</span></div>
          <div className="active-items">
            {items.length ? items.map((item) => (
              <div className="active-item" key={item.id}>
                <SmartImage src={item.image} fallback={item.fallback} alt="" />
                <div><strong>{item.name}</strong><span>{GROUP_LABELS[item.group]}</span></div>
                <Link to="/build" aria-label={`Change ${item.name}`}><RefreshCw size={15} /></Link>
              </div>
            )) : <p className="hint-line">Your package is empty. <Link to="/build">Build one now.</Link></p>}
          </div>
        </section>

        <section className="panel">
          <h2>Savings adding up</h2>
          <p className="panel__sub">What you keep by bundling, month after month.</p>
          <div className="chart">
            {chart.map((d) => (
              <div className="chart__col" key={d.month}>
                <span className="chart__value">{formatINR(d.value)}</span>
                <div className="chart__bar" style={{ height: `${18 + (d.value / max) * 72}%` }} />
                <span className="chart__label">{d.month}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-bottom">
        <section className="panel panel--soft">
          <HomeIcon size={22} />
          <div><h3>Need something different?</h3><p>Swap your phone, upgrade your flat or switch from a bike to a car — from one dashboard.</p></div>
          <Link to="/build" className="btn btn--outline btn--small">Open builder <ArrowRight size={15} /></Link>
        </section>
        <section className="panel panel--soft">
          <Headphones size={22} />
          <div><h3>One support line</h3><p>A real person for your flat, gadgets and ride. No more passing you around.</p></div>
          <span className="status-pill"><span /> Online</span>
        </section>
      </div>
    </div>
  );
}
