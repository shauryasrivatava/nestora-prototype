import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CITY, isAddonUnlocked, ITEM_MAP } from '../data/catalog';
import { EMPTY_SELECTION, calculatePricing } from '../lib/pricing';

const SubscriptionContext = createContext(null);
const STORAGE_KEY = 'nestora-demo-v2';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      selection: {
        ...EMPTY_SELECTION,
        ...(parsed.selection || {}),
        addons: Array.isArray(parsed.selection?.addons) ? parsed.selection.addons : [],
      },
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

  function selectItem(group, value) {
    setSelection((prev) => {
      if (group === 'home') {
        const home = value ? { size: value.size, tier: value.tier } : null;
        const addons = (prev.addons || []).filter((id) => {
          const item = ITEM_MAP[id];
          return item && isAddonUnlocked(item, home);
        });
        return { ...prev, home, addons };
      }

      if (group === 'addon') {
        const item = ITEM_MAP[value];
        if (!item || !isAddonUnlocked(item, prev.home)) return prev;
        const addons = prev.addons || [];
        return {
          ...prev,
          addons: addons.includes(value) ? addons.filter((id) => id !== value) : [...addons, value],
        };
      }

      const next = { ...prev, [group]: prev[group] === value ? null : value };
      if (group === 'bike') next.car = null;
      if (group === 'car') next.bike = null;
      return next;
    });
  }

  function clearSelection() {
    setSelection({ ...EMPTY_SELECTION, addons: [] });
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
