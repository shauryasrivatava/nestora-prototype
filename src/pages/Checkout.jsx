import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard, Info, Lock, MapPin } from 'lucide-react';
import { CITY } from '../data/catalog';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR } from '../lib/pricing';
import PriceSummary from '../components/PriceSummary';

const checkoutSteps = ['Address', 'Review', 'Payment'];

export default function Checkout() {
  const navigate = useNavigate();
  const { pricing, locality, tenure, selection, setMember } = useSubscription();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', address: '', method: 'card' });

  if (pricing.empty) {
    return (
      <div className="shell empty-page">
        <h1>Nothing to check out yet.</h1>
        <p>Add something to your package first.</p>
        <button className="btn btn--primary btn--large" onClick={() => navigate('/build')}>Build my package</button>
      </div>
    );
  }

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));
  const canContinue = step !== 0 || (form.name.trim() && form.phone.trim().length >= 10 && form.address.trim());

  function finish() {
    const orderId = `NST-${Math.floor(100000 + Math.random() * 900000)}`;
    setMember({
      name: form.name.trim() || 'Alex',
      orderId,
      selection,
      tenure,
      locality,
      total: pricing.total,
      savings: pricing.totalSavings,
      deposit: pricing.deposit,
    });
    navigate('/success');
  }

  return (
    <div className="checkout-page shell">
      <div className="page-head">
        <span className="eyebrow">Checkout</span>
        <h1>One last step.</h1>
        <p>This is a demo — no payment is taken and nothing is stored anywhere except your browser.</p>
      </div>

      <div className="builder-grid">
        <div className="builder-main">
          <ol className="checkout-steps">
            {checkoutSteps.map((label, i) => (
              <li key={label} className={i === step ? 'is-active' : i < step ? 'is-done' : ''}>
                <span>{i < step ? <Check size={13} /> : i + 1}</span> {label}
              </li>
            ))}
          </ol>

          <section className="panel">
            {step === 0 && (
              <>
                <h2>Delivery details</h2>
                <div className="form-grid">
                  <label className="field"><span>Full name</span><input value={form.name} onChange={update('name')} placeholder="Alex Sharma" /></label>
                  <label className="field"><span>Phone number</span><input value={form.phone} onChange={update('phone')} placeholder="98765 43210" inputMode="numeric" /></label>
                </div>
                <label className="field"><span>Address in {locality}</span><textarea value={form.address} onChange={update('address')} rows="3" placeholder="Flat / house number, street, landmark" /></label>
                <div className="demo-note"><Info size={16} /> Use any details you like. This is a showcase, not a real booking.</div>
              </>
            )}

            {step === 1 && (
              <>
                <h2>Review your plan</h2>
                <div className="review-lines">
                  <div><span>Monthly package price</span><strong>{formatINR(pricing.total)}</strong></div>
                  <div><span>Refundable deposit (one for everything)</span><strong>{formatINR(pricing.deposit)}</strong></div>
                  <div><span>Commitment</span><strong>{tenure} months</strong></div>
                  <div><span>Delivery</span><strong>{locality}, {CITY.name} · {CITY.moveInDays} days</strong></div>
                  <div className="review-lines__save"><span>Saved vs renting separately</span><strong>{formatINR(pricing.totalSavings)}/month</strong></div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2>Payment method</h2>
                <div className="method-grid">
                  <button className={`method ${form.method === 'card' ? 'is-active' : ''}`} onClick={() => setForm((p) => ({ ...p, method: 'card' }))}><CreditCard size={20} /><span>Card</span></button>
                  <button className={`method ${form.method === 'upi' ? 'is-active' : ''}`} onClick={() => setForm((p) => ({ ...p, method: 'upi' }))}><span className="method__upi">UPI</span><span>UPI</span></button>
                </div>
                <div className="demo-note"><Lock size={16} /> Demo checkout — no card details needed and no money will be charged.</div>
              </>
            )}

            <div className="builder-nav">
              <button className="btn btn--ghost" onClick={() => step === 0 ? navigate('/cart') : setStep(step - 1)}><ArrowLeft size={17} /> Back</button>
              <button className="btn btn--primary" disabled={!canContinue} onClick={() => step === 2 ? finish() : setStep(step + 1)}>
                {step === 2 ? `Confirm demo booking · ${formatINR(pricing.deposit)}` : 'Continue'} <Check size={17} />
              </button>
            </div>
          </section>
        </div>

        <div className="builder-side"><PriceSummary compact /></div>
      </div>
    </div>
  );
}
