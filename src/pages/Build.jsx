import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CalendarCheck, Check, Lock, MapPin, PackageCheck,
  RotateCcw, ShieldCheck, Smartphone, Sparkles, Truck,
} from 'lucide-react';
import {
  ADDON_ITEMS, ADDON_TYPES, CITY, FURNITURE_TIERS, GROUP_LABELS, HOME_SIZES,
  HOME_SIZE_MAP, isAddonUnlocked, ITEMS,
} from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR } from '../lib/pricing';
import SmartImage from '../components/SmartImage';
import Stepper from '../components/Stepper';
import ItemCard from '../components/ItemCard';
import PriceSummary from '../components/PriceSummary';

function ItemGrid({ items, isSelected, onSelect }) {
  const { selection, selectItem } = useSubscription();
  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          selected={isSelected ? isSelected(item) : selection[item.group] === item.id}
          onSelect={onSelect || selectItem}
        />
      ))}
    </div>
  );
}

export default function Build() {
  const [step, setStep] = useState(0);
  const [rideType, setRideType] = useState('bike');
  const navigate = useNavigate();
  const { selection, selectItem, pricing, locality, clearSelection } = useSubscription();

  const activeSize = selection.home?.size ?? '2bhk';
  const activeTier = selection.home?.tier ?? 'comfort';
  const bedrooms = HOME_SIZE_MAP[activeSize]?.bedrooms ?? 0;

  const headings = [
    { title: 'Where will you call home?', text: 'Pick a size from 1BHK to 5BHK, then choose how furnished it should feel.' },
    { title: 'Stay connected and productive.', text: 'Add a phone and a laptop. Keep only what you actually use.' },
    { title: 'How do you want to get around?', text: 'A bike for the city or a car for the longer days. Insurance is on us.' },
    { title: 'Make the space yours.', text: 'Add the extras that fit your life. Bigger homes unlock bigger setups.' },
    { title: 'This is your lifestyle.', text: 'Here’s everything together, priced as one package.' },
  ];

  const next = () => {
    if (step === headings.length - 1) navigate('/cart');
    else setStep(step + 1);
  };
  const back = () => step > 0 && setStep(step - 1);

  return (
    <div className="build-page">
      <div className="build-head shell">
        <div>
          <span className="eyebrow">Package builder</span>
          <h1>Make it yours.</h1>
          <p><MapPin size={14} /> {CITY.name} · 1–5BHK · Delivery in {CITY.moveInDays} days</p>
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

          {step === 0 && (
            <>
              <div className="section-label">1. Choose your size</div>
              <div className="home-sizes">
                {HOME_SIZES.map((size) => (
                  <button
                    key={size.id}
                    className={`home-size ${selection.home?.size === size.id ? 'is-active' : ''}`}
                    onClick={() => selectItem('home', { size: size.id, tier: activeTier })}
                  >
                    <div className="home-size__media">
                      <SmartImage src={size.image} fallback={size.fallback} alt="" />
                      {size.bedrooms >= 3 && <span className="home-size__tag">More space</span>}
                    </div>
                    <div className="home-size__body">
                      <strong>{size.label}</strong>
                      <small>{size.blurb}</small>
                      <span>from {formatINR(size.basePrice)}/mo</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="section-label section-label--gap">2. Choose your furniture</div>
              <div className="tier-grid">
                {FURNITURE_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    className={`tier ${selection.home?.tier === tier.id ? 'is-active' : ''}`}
                    onClick={() => selectItem('home', { size: activeSize, tier: tier.id })}
                  >
                    <span className="tier__top">
                      <strong>{tier.name}</strong>
                      <em>×{tier.multiplier.toFixed(2)}</em>
                    </span>
                    <span className="tier__tagline">{tier.tagline}</span>
                    <span className="tier__price">{formatINR(Math.round((HOME_SIZE_MAP[activeSize].basePrice * tier.multiplier) / 100) * 100)}<small>/mo</small></span>
                    <span className="tier__specs">{tier.specs.join(' · ')}</span>
                  </button>
                ))}
              </div>
              <p className="hint-line">Prices shown for {HOME_SIZE_MAP[activeSize].label}. Switching size or tier instantly updates your package.</p>
            </>
          )}

          {step === 1 && (
            <>
              <div className="group-label"><Smartphone size={18} /><h3>Phone</h3><span>Choose one</span></div>
              <ItemGrid items={ITEMS.filter((item) => item.group === 'phone')} />
              <div className="group-label group-label--gap"><PackageCheck size={18} /><h3>Laptop</h3><span>Choose one</span></div>
              <ItemGrid items={ITEMS.filter((item) => item.group === 'laptop')} />
            </>
          )}

          {step === 2 && (
            <>
              <div className="toggle" role="tablist" aria-label="Ride type">
                <button role="tab" aria-selected={rideType === 'bike'} className={rideType === 'bike' ? 'is-active' : ''} onClick={() => setRideType('bike')}>Bike & scooter</button>
                <button role="tab" aria-selected={rideType === 'car'} className={rideType === 'car' ? 'is-active' : ''} onClick={() => setRideType('car')}>Car</button>
              </div>
              <ItemGrid items={ITEMS.filter((item) => item.group === rideType)} />
              <p className="hint-line">Prefer to skip the ride? That's fine — just continue. You can always add one later.</p>
            </>
          )}

          {step === 3 && (
            <div className="addons">
              {ADDON_TYPES.map((type) => {
                const unlocked = isAddonUnlocked({ addonType: type.id }, selection.home);
                const recommended = bedrooms >= 3 && type.minBhk >= 3;
                return (
                  <section className="addon-block" key={type.id}>
                    <div className="addon-block__head">
                      <SmartImage src={type.image} fallback={type.fallback} alt="" className="addon-block__image" />
                      <div>
                        <h3>{type.label}</h3>
                        <p>{type.description}</p>
                      </div>
                      {recommended && <span className="addon-badge"><Sparkles size={13} /> Recommended for your home</span>}
                    </div>

                    {unlocked ? (
                      <ItemGrid
                        items={ADDON_ITEMS.filter((item) => item.addonType === type.id)}
                        isSelected={(item) => (selection.addons || []).includes(item.id)}
                      />
                    ) : (
                      <div className="locked-card">
                        <Lock size={20} />
                        <div>
                          <strong>{selection.home ? `Unlocks with a ${type.minBhk}BHK or larger home` : 'Choose a home first'}</strong>
                          <span>Pick a bigger space to add this setup to your package.</span>
                        </div>
                        <button className="btn btn--outline btn--small" onClick={() => setStep(0)}>Change home</button>
                      </div>
                    )}
                  </section>
                );
              })}
              <p className="hint-line">Add-ons are optional and can be swapped from your dashboard at any time.</p>
            </div>
          )}

          {step === 4 && (
            <>
              <div className="sync-card">
                <div className="sync-card__icon"><CalendarCheck size={24} /></div>
                <div>
                  <h3>Everything in sync</h3>
                  <p>Your flat, tech, extras and ride arrive on the <strong>same day</strong> in {locality}. One contract, one support number, one monthly bill.</p>
                </div>
                <span className="sync-card__badge"><Check size={14} /> Synced</span>
              </div>

              <div className="review-items">
                {pricing.items.map((item) => (
                  <div className="review-item" key={item.id}>
                    <SmartImage src={item.image} fallback={item.fallback} alt="" />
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
            <button
              className="btn btn--primary"
              onClick={next}
              disabled={(step === 0 && !selection.home) || (step === 4 && pricing.empty)}
            >
              {step === 4 ? 'Add to cart' : 'Continue'} <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="builder-side">
          <PriceSummary cta={step === 4 ? 'Add to cart' : null} onCTA={() => navigate('/cart')} />
        </div>
      </div>

      <div className="mobile-price-bar">
        <div className="mobile-price-bar__info">
          <span>Monthly package</span>
          <strong>{pricing.empty ? '—' : formatINR(pricing.total)}</strong>
          <small>{pricing.empty ? 'Add items to see your price' : `Saving ${formatINR(pricing.totalSavings)}/month`}</small>
        </div>
        <button
          className="btn btn--primary btn--small"
          onClick={next}
          disabled={(step === 0 && !selection.home) || (step === 4 && pricing.empty)}
        >
          {step === 4 ? 'Add to cart' : 'Continue'} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
