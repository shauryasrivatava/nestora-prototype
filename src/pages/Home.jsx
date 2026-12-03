import { Link } from 'react-router-dom';
import {
  ArrowRight, Bike, CalendarCheck, Car, Check, Home as HomeIcon,
  Laptop, MapPin, Receipt, RefreshCw, ShieldCheck, Smartphone, Sparkles, Wallet,
} from 'lucide-react';
import { ADDON_TYPES, CITY } from '../data/catalog';
import { FALLBACKS, PHOTOS } from '../data/images';
import SmartImage from '../components/SmartImage';

const perks = [
  { icon: Receipt, title: 'One bill', text: 'Flat, tech, extras and a ride on a single monthly payment.' },
  { icon: CalendarCheck, title: 'One move-in day', text: 'Everything arrives together, ready to use.' },
  { icon: Wallet, title: 'Up to 22% cheaper', text: 'Bundle pricing beats renting each item alone.' },
  { icon: RefreshCw, title: 'Swap anytime', text: 'Upgrade your furniture or ride as life changes.' },
];

const steps = [
  { n: '01', title: 'Pick your space', text: 'Choose 1BHK to 5BHK and a furniture style from Essential to Luxury.' },
  { n: '02', title: 'Add tech, ride & extras', text: 'A phone, laptop, bike or car — plus add-ons that fit your home.' },
  { n: '03', title: 'Move in, all at once', text: 'One delivery date, one contract, one support number. That’s it.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <span className="pill pill--soft"><MapPin size={14} /> Now live in {CITY.name}</span>
            <h1>Your lifestyle,<br /><em>one subscription.</em></h1>
            <p className="hero__lead">
              Rent a furnished 1–5BHK flat, a phone, a laptop and a ride — plus extras
              like a movie room. One monthly bill, one move-in day, a price that makes sense.
            </p>
            <div className="hero__actions">
              <Link to="/build" className="btn btn--primary btn--large">Build my package <ArrowRight size={18} /></Link>
              <a href="#how" className="btn btn--ghost btn--large">See how it works</a>
            </div>
            <div className="hero__proof">
              <div className="avatar-stack"><span>AS</span><span>RM</span><span>KP</span><span>+500</span></div>
              <p>Trusted by 500+ professionals making Bengaluru home</p>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__frame">
              <SmartImage src={PHOTOS.hero} fallback={FALLBACKS.hero} alt="A bright, fully furnished Nestora apartment" />
            </div>
            <div className="float-card float-card--top">
              <Sparkles size={18} /> <span>Save up to <strong>₹15,000/mo</strong></span>
            </div>
            <div className="float-card float-card--bottom">
              <span className="float-card__icons"><HomeIcon size={15} /><Smartphone size={15} /><Laptop size={15} /><Car size={15} /></span>
              <span>5 things, <strong>1 bill</strong></span>
            </div>
          </div>
        </div>
        <div className="shell trust-strip">
          {perks.map(({ icon: Icon, title, text }) => (
            <div className="trust" key={title}>
              <Icon size={20} />
              <div><strong>{title}</strong><span>{text}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="how">
        <div className="shell">
          <div className="section__head">
            <span className="eyebrow">How it works</span>
            <h2>Three choices. One lifestyle.</h2>
            <p>No middlemen, no ten different bills, no waiting for the internet guy. Just tell us what your month looks like.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.n}>
                <span className="step-card__number">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell category-grid">
          <div className="section__head section__head--left">
            <span className="eyebrow">Everything in one place</span>
            <h2>Pick the pieces<br />that fit your life.</h2>
            <p>Start with a home in the size and style you want. Add the gadgets you use, a ride that suits your city, and extras that make the place yours.</p>
            <Link to="/build" className="btn btn--primary">Open the builder <ArrowRight size={17} /></Link>
          </div>
          <div className="category-stack">
            <div className="category-row"><span className="category-row__icon"><HomeIcon size={22} /></span><div><strong>Home · 1 to 5BHK</strong><small>Essential, Comfort, Premium or Luxury furniture</small></div><span className="category-row__tag">from ₹18,000</span></div>
            <div className="category-row"><span className="category-row__icon"><Smartphone size={22} /></span><div><strong>Phone</strong><small>Flagship to essential, always in good condition</small></div><span className="category-row__tag">from ₹1,500</span></div>
            <div className="category-row"><span className="category-row__icon"><Laptop size={22} /></span><div><strong>Laptop</strong><small>Work-ready machines, maintained for you</small></div><span className="category-row__tag">from ₹1,900</span></div>
            <div className="category-row"><span className="category-row__icon"><Bike size={22} /></span><div><strong>Ride</strong><small>A scooter, bike or car — insurance included</small></div><span className="category-row__tag">from ₹1,800</span></div>
            <div className="category-row"><span className="category-row__icon"><Sparkles size={22} /></span><div><strong>Add-ons</strong><small>Recliners, work setups and movie rooms</small></div><span className="category-row__tag">from ₹1,200</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section__head">
            <span className="eyebrow">Make it yours</span>
            <h2>Extras that turn a flat into a home.</h2>
            <p>Add them on, swap them out. Movie-room setups unlock when you choose a 3BHK or larger.</p>
          </div>
          <div className="addon-preview">
            {ADDON_TYPES.map((type) => (
              <article className="addon-preview__card" key={type.id}>
                <SmartImage src={type.image} fallback={type.fallback} alt="" />
                <div className="addon-preview__body">
                  <div className="addon-preview__title">
                    <h3>{type.label}</h3>
                    {type.minBhk >= 3 && <span className="addon-preview__pill">3BHK+</span>}
                  </div>
                  <p>{type.description}</p>
                  <Link to="/build">Add to my package <ArrowRight size={14} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="shell compare">
          <div className="compare__copy">
            <span className="eyebrow eyebrow--light">The numbers</span>
            <h2>Same lifestyle.<br />Smaller bill.</h2>
            <p>Here's a real example for a young professional in {CITY.name}: a 3BHK with Comfort furniture, a flagship phone, a thin-and-light laptop, a compact hatchback and a Movie Room Pro.</p>
            <ul className="check-list">
              <li><Check size={16} /> One refundable deposit instead of five</li>
              <li><Check size={16} /> One delivery date, one support number</li>
              <li><Check size={16} /> Free swaps as your needs change</li>
            </ul>
          </div>
          <div className="compare__card">
            <div className="compare__row"><span>3BHK · Comfort furniture</span><strong>₹42,000</strong></div>
            <div className="compare__row"><span>Flagship phone</span><strong>₹2,500</strong></div>
            <div className="compare__row"><span>Thin & light laptop</span><strong>₹3,200</strong></div>
            <div className="compare__row"><span>Compact hatchback</span><strong>₹8,000</strong></div>
            <div className="compare__row"><span>Movie Room Pro</span><strong>₹5,500</strong></div>
            <div className="compare__row compare__row--strike"><span>Renting separately</span><strong>₹61,200</strong></div>
            <div className="compare__row compare__row--total"><span>With Nestora</span><strong>₹45,349</strong></div>
            <div className="compare__save">You keep <strong>₹15,851</strong> every month</div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="shell cta-band__inner">
          <div><h2>Ready to see your number?</h2><p>Build a package in under two minutes. No signup, no commitment.</p></div>
          <Link to="/build" className="btn btn--light btn--large">Build my package <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="shell reassure">
        <ShieldCheck size={18} /> <span>Concept prototype · Illustrative pricing · No real payments or bookings are made.</span>
      </section>
    </>
  );
}
