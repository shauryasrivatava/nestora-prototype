import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CalendarCheck, Check, MapPin, PackageCheck,
  RotateCcw, ShieldCheck, Smartphone, Truck,
} from 'lucide-react';
import { CITY, ITEMS, GROUP_LABELS } from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR } from '../lib/pricing';
import Stepper from '../components/Stepper';
import ItemCard from '../components/ItemCard';
import PriceSummary from '../components/PriceSummary';

function ItemGrid({ group }) {
  const { selection, selectItem } = useSubscription();
  const items = ITEMS.filter((item) => item.group === group);
  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} selected={selection[group] === item.id} onSelect={selectItem} />
      ))}
    </div>
  );
}

export default function Build() {
  const [step, setStep] = useState(0);
  const [rideType, setRideType] = useState('bike');
  const navigate = useNavigate();
  const { selection, pricing, locality, clearSelection } = useSubscription();

  const next = () => step < 3 ? setStep(step + 1) : navigate('/cart');
  const back = () => step > 0 && setStep(step - 1);

  const headings = [
    { title: 'Where will you call home?', text: 'Furnished, move-in ready and waiting for you in Bengaluru.' },
    { title: 'Stay connected and productive.', text: 'Add a phone and a laptop. Keep only what you actually use.' },
    { title: 'How do you want to get around?', text: 'A bike for the city or a car for the longer days. Insurance is on us.' },
    { title: 'This is your lifestyle.', text: 'Here’s everything together, priced as one package.' },
  ];

  return (
    <div className="build-page">
      <div className="build-head shell">
        <div>
          <span className="eyebrow">Package builder</span>
          <h1>Make it yours.</h1>
          <p><MapPin size={14} /> {CITY.name} · Delivery in {CITY.moveInDays} days · Pick and choose, nothing is locked in.</p>
        </div>
        <button className="btn btn--ghost btn--small" onClick={clearSelection}><RotateCcw size={15} /> Start over</button>
      </div>

      <div className="shell"><Stepper current={step} onStep={setStep} /></div>

      <div className="shell builder-grid">
        <div className="builder-main">
          <div className="builder-intro">
            <h2>{headings[step].title}</h2>
            <p>{headings[step].text}</p>
          </div>

          {step === 0 && <ItemGrid group="home" />}

          {step === 1 && (
            <>
              <div className="group-label"><Smartphone size={18} /><h3>Phone</h3><span>Choose one</span></div>
              <ItemGrid group="phone" />
              <div className="group-label group-label--gap"><PackageCheck size={18} /><h3>Laptop</h3><span>Choose one</span></div>
              <ItemGrid group="laptop" />
            </>
          )}

          {step === 2 && (
            <>
              <div className="toggle" role="tablist" aria-label="Ride type">
                <button role="tab" aria-selected={rideType === 'bike'} className={rideType === 'bike' ? 'is-active' : ''} onClick={() => setRideType('bike')}>Bike & scooter</button>
                <button role="tab" aria-selected={rideType === 'car'} className={rideType === 'car' ? 'is-active' : ''} onClick={() => setRideType('car')}>Car</button>
              </div>
              <ItemGrid group={rideType} />
              <p className="hint-line">Prefer to skip the ride? That's fine — just continue. You can always add one later.</p>
            </>
          )}

          {step === 3 && (
            <>
              <div className="sync-card">
                <div className="sync-card__icon"><CalendarCheck size={24} /></div>
                <div>
                  <h3>Everything in sync</h3>
                  <p>Your flat, tech and ride arrive on the <strong>same day</strong> in {locality}. One contract, one support number, one monthly bill.</p>
                </div>
                <span className="sync-card__badge"><Check size={14} /> Synced</span>
              </div>

              <div className="review-items">
                {pricing.items.map((item) => (
                  <div className="review-item" key={item.id}>
                    <img src={item.image} alt="" />
                    <div><strong>{item.name}</strong><span>{GROUP_LABELS[item.group]}</span></div>
                    <span className="review-item__price">{formatINR(item.price)}</span>
                  </div>
                ))}
                {pricing.empty && <p className="hint-line">You haven't added anything yet. Go back a step to build your package.</p>}
              </div>

              <div className="next-steps">
                <h3>What happens next</h3>
                <div className="next-steps__row"><Truck size={18} /><span>Delivery & setup in {CITY.moveInDays} days</span></div>
                <div className="next-steps__row"><ShieldCheck size={18} /><span>One refundable deposit covers everything</span></div>
                <div className="next-steps__row"><RotateCcw size={18} /><span>Swap or upgrade any item from your dashboard</span></div>
              </div>
            </>
          )}

          <div className="builder-nav">
            <button className="btn btn--ghost" onClick={back} disabled={step === 0}><ArrowLeft size={17} /> Back</button>
            <button className="btn btn--primary" onClick={next} disabled={step === 3 && pricing.empty}>
              {step === 3 ? 'Add to cart' : 'Continue'} <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="builder-side">
          <PriceSummary cta={step === 3 ? 'Add to cart' : null} onCTA={() => navigate('/cart')} />
        </div>
      </div>
    </div>
  );
}
