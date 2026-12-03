import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CITY } from '../data/catalog';
import { EMPTY_SELECTION, calculatePricing } from '../lib/pricing';

const SubscriptionContext = createContext(null);
const STORAGE_KEY = 'nestora-demo-v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      selection: { ...EMPTY_SELECTION, ...(parsed.selection || {}) },
      tenure: parsed.tenure ?? 12,
      locality: parsed.locality ?? CITY.areas[0],
    };
  } catch {
    return null;
  }
}

export function SubscriptionProvider({ children }) {
  const saved = useMemo(loadSaved, []);
  const [selection, setSelection] = useState(saved?.selection ?? EMPTY_SELECTION);
  const [tenure, setTenure] = useState(saved?.tenure ?? 12);
  const [locality, setLocality] = useState(saved?.locality ?? CITY.areas[0]);
  const [member, setMember] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ selection, tenure, locality }));
  }, [selection, tenure, locality]);

  const pricing = useMemo(() => calculatePricing(selection, tenure), [selection, tenure]);

  function selectItem(group, id) {
    setSelection((prev) => {
      const next = { ...prev, [group]: prev[group] === id ? null : id };
      if (group === 'bike') next.car = null;
      if (group === 'car') next.bike = null;
      return next;
    });
  }

  function clearSelection() {
    setSelection(EMPTY_SELECTION);
    setMember(null);
  }

  return (
    <SubscriptionContext.Provider value={{
      selection, selectItem, tenure, setTenure, locality, setLocality,
      pricing, member, setMember, clearSelection,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error('useSubscription must be used inside SubscriptionProvider');
  return ctx;
}
