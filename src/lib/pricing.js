import { homeItem, ITEM_MAP, TENURES } from '../data/catalog';

export { ITEM_MAP } from '../data/catalog';

export const formatINR = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export const EMPTY_SELECTION = {
  home: null,
  phone: null,
  laptop: null,
  bike: null,
  car: null,
  addons: [],
};

export function selectionToItems(selection) {
  const items = [];
  const home = homeItem(selection.home);
  if (home) items.push(home);

  ['phone', 'laptop', 'bike', 'car'].forEach((group) => {
    const item = ITEM_MAP[selection[group]];
    if (item) items.push(item);
  });

  (selection.addons || []).forEach((id) => {
    const item = ITEM_MAP[id];
    if (item) items.push(item);
  });

  return items;
}

export function calculatePricing(selection, tenureMonths = 12) {
  const items = selectionToItems(selection);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const categories = new Set(items.map((item) => item.category));
  const categoryCount = categories.size;

  const bundleRate = { 1: 0, 2: 0.1, 3: 0.15, 4: 0.2, 5: 0.22 }[categoryCount] ?? 0;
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
