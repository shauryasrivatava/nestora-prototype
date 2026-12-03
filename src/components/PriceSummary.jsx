import { ArrowRight, Info, Sparkles } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import { formatINR } from '../lib/pricing';

export default function PriceSummary({ cta, onCTA, compact = false }) {
  const { pricing } = useSubscription();
  const { items, subtotal, categoryCount, bundleRate, bundleSavings, tenureRate, tenureSavings, total, totalSavings, deposit, empty } = pricing;

  return (
    <aside className={`summary ${compact ? 'summary--compact' : ''}`}>
      <div className="summary__head">
        <div>
          <span className="eyebrow">Your package</span>
          <h3>{empty ? 'Nothing added yet' : `${items.length} item${items.length > 1 ? 's' : ''} in sync`}</h3>
        </div>
        <Sparkles size={20} className="summary__spark" />
      </div>

      {empty ? (
        <div className="summary__empty">
          Add a flat, a phone, a laptop or a ride to start seeing your bundle price.
        </div>
      ) : (
        <>
          <ul className="summary__items">
            {items.map((item) => (
              <li key={item.id}>
                <span>{item.name}</span>
                <s>{formatINR(item.price)}</s>
              </li>
            ))}
          </ul>

          <div className="summary__lines">
            <div className="summary__line"><span>Rent separately</span><strong>{formatINR(subtotal)}</strong></div>
            <div className="summary__line"><span>Categories bundled</span><strong>{categoryCount} of 5</strong></div>
            {bundleSavings > 0 && (
              <div className="summary__line summary__line--save">
                <span>Bundle discount ({Math.round(bundleRate * 100)}%)</span>
                <strong>− {formatINR(bundleSavings)}</strong>
              </div>
            )}
            {tenureSavings > 0 && (
              <div className="summary__line summary__line--save">
                <span>Long-term saving ({Math.round(tenureRate * 100)}%)</span>
                <strong>− {formatINR(tenureSavings)}</strong>
              </div>
            )}
          </div>

          <div className="summary__total">
            <span>Your monthly price</span>
            <strong>{formatINR(total)}</strong>
          </div>

          <div className="summary__savings">
            <span>You save <strong>{formatINR(totalSavings)}</strong> every month</span>
            <span className="summary__savings-pill">vs renting separately</span>
          </div>

          <p className="summary__note"><Info size={14} /> One refundable deposit of {formatINR(deposit)} covers everything.</p>

          {cta && (
            <button className="btn btn--primary btn--full" onClick={onCTA} disabled={empty}>
              {cta} <ArrowRight size={17} />
            </button>
          )}
        </>
      )}
    </aside>
  );
}
