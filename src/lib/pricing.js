import { ITEMS, TENURES } from '../data/catalog';

export const ITEM_MAP = Object.fromEntries(ITEMS.map((item) => [item.id, item]));

export const formatINR = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export const EMPTY_SELECTION = {
  home: null,
  phone: null,
  laptop: null,
  bike: null,
  car: null,
};

export function selectionToItems(selection) {
  return Object.values(selection)
    .map((id) => ITEM_MAP[id])
    .filter(Boolean);
}

export function calculatePricing(selection, tenureMonths = 12) {
  const items = selectionToItems(selection);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const categories = new Set(items.map((item) => item.category));
  const categoryCount = categories.size;

  const bundleRate = { 1: 0, 2: 0.1, 3: 0.15, 4: 0.2 }[categoryCount] ?? 0;
  const tenure = TENURES.find((t) => t.months === tenureMonths) ?? TENURES[1];

  const bundleSavings = Math.round(subtotal * bundleRate);
  const afterBundle = subtotal - bundleSavings;
  const tenureSavings = Math.round(afterBundle * tenure.discount);
  const total = afterBundle - tenureSavings;
  const totalSavings = subtotal - total;
  const deposit = Math.round(total * 0.5);

  return {
    items, subtotal, categoryCount, bundleRate, bundleSavings,
    tenureRate: tenure.discount, tenureSavings, total, totalSavings, deposit,
    empty: items.length === 0,
  };
}
