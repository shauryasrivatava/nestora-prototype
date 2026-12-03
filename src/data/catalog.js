import { FALLBACKS, PHOTOS } from './images';

export const CITY = {
  name: 'Bengaluru',
  areas: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Jayanagar'],
  moveInDays: 7,
};

export const TENURES = [
  { months: 6, label: '6 months', discount: 0, note: 'Stay flexible' },
  { months: 12, label: '12 months', discount: 0.05, note: 'Save 5% extra' },
  { months: 24, label: '24 months', discount: 0.08, note: 'Save 8% extra' },
];

export const STEPS = [
  { id: 'home', number: '01', title: 'Your home', hint: 'Size + furniture' },
  { id: 'tech', number: '02', title: 'Your tech', hint: 'Phone + laptop' },
  { id: 'mobility', number: '03', title: 'Your ride', hint: 'Bike or car' },
  { id: 'addons', number: '04', title: 'Your extras', hint: 'Make it yours' },
  { id: 'review', number: '05', title: 'Your package', hint: 'See the savings' },
];

export const HOME_SIZES = [
  { id: '1bhk', label: '1BHK', bedrooms: 1, basePrice: 18000, blurb: 'Compact, complete, easy to maintain', image: PHOTOS['1bhk'], fallback: FALLBACKS['1bhk'] },
  { id: '2bhk', label: '2BHK', bedrooms: 2, basePrice: 28000, blurb: 'Room for a partner or a flatmate', image: PHOTOS['2bhk'], fallback: FALLBACKS['2bhk'] },
  { id: '3bhk', label: '3BHK', bedrooms: 3, basePrice: 42000, blurb: 'Space to work, host and unwind', image: PHOTOS['3bhk'], fallback: FALLBACKS['3bhk'] },
  { id: '4bhk', label: '4BHK', bedrooms: 4, basePrice: 58000, blurb: 'For growing families and big plans', image: PHOTOS['4bhk'], fallback: FALLBACKS['4bhk'] },
  { id: '5bhk', label: '5BHK', bedrooms: 5, basePrice: 75000, blurb: 'Room for everyone, done properly', image: PHOTOS['5bhk'], fallback: FALLBACKS['5bhk'] },
];

export const FURNITURE_TIERS = [
  {
    id: 'essential', name: 'Essential', multiplier: 0.85,
    tagline: 'Clean, functional, easy on the wallet',
    specs: ['Solid durable furniture', 'Neutral finishes', 'Appliance basics'],
  },
  {
    id: 'comfort', name: 'Comfort', multiplier: 1,
    tagline: 'The balanced, move-in-ready choice',
    specs: ['Upholstered seating', 'Curated lighting', 'Full appliance set'],
  },
  {
    id: 'premium', name: 'Premium', multiplier: 1.2,
    tagline: 'Better materials, sharper details',
    specs: ['Premium fabrics', 'Designer lighting', 'Built-in storage'],
  },
  {
    id: 'luxury', name: 'Luxury', multiplier: 1.45,
    tagline: 'High-end pieces, hotel-like finish',
    specs: ['Designer furniture', 'Statement lighting', 'Curated decor throughout'],
  },
];

export const ADDON_TYPES = [
  {
    id: 'recliner', label: 'Recliner & lounge', minBhk: 1,
    description: 'Put your feet up after a long Bengaluru day.',
    image: PHOTOS.recliner, fallback: FALLBACKS.recliner,
  },
  {
    id: 'wfh', label: 'Work from home', minBhk: 1,
    description: 'A proper setup for calls, focus and late nights.',
    image: PHOTOS.wfh, fallback: FALLBACKS.wfh,
  },
  {
    id: 'movie', label: 'Movie room', minBhk: 3,
    description: 'Big screen, big sound, zero cinema queues.',
    image: PHOTOS.movie, fallback: FALLBACKS.movie,
  },
];

export const ADDON_ITEMS = [
  { id: 'addon-recliner-single', group: 'addon', addonType: 'recliner', category: 'addon', name: 'Single Recliner', subtitle: 'One perfectly good chair', price: 1200, specs: ['Manual recline', 'Fabric finish', 'Free swap'] },
  { id: 'addon-recliner-loveseat', group: 'addon', addonType: 'recliner', category: 'addon', name: 'Loveseat Recliner', subtitle: 'Two seats, one lazy evening', price: 2100, badge: 'Popular', specs: ['Two recliners', 'Fabric finish', 'Free swap'] },
  { id: 'addon-recliner-theatre', group: 'addon', addonType: 'recliner', category: 'addon', name: 'Theatre Recliner', subtitle: 'Cinema comfort at home', price: 3200, specs: ['Powered recline', 'Premium leather', 'Cup holders'] },
  { id: 'addon-wfh-pod', group: 'addon', addonType: 'wfh', category: 'addon', name: 'Work Pod', subtitle: 'A quiet corner that just works', price: 2400, specs: ['Compact desk', 'Ergonomic chair', 'Task lighting'] },
  { id: 'addon-wfh-dual', group: 'addon', addonType: 'wfh', category: 'addon', name: 'Dual-Monitor Desk', subtitle: 'For spreadsheets and side projects', price: 3200, badge: 'Top pick', specs: ['Dual monitors', 'Standing desk', 'Ergonomic chair'] },
  { id: 'addon-wfh-studio', group: 'addon', addonType: 'wfh', category: 'addon', name: 'Private Studio', subtitle: 'A dedicated room for deep work', price: 4800, specs: ['Sound-treated', 'Full desk setup', 'Video-call ready'] },
  { id: 'addon-movie-projector', group: 'addon', addonType: 'movie', category: 'addon', name: 'Projector Kit', subtitle: 'Big screen, minimal fuss', price: 3500, specs: ['1080p projector', 'Screen & mount', 'Streaming stick'] },
  { id: 'addon-movie-pro', group: 'addon', addonType: 'movie', category: 'addon', name: 'Movie Room Pro', subtitle: 'The full cinema feeling', price: 5500, badge: 'Recommended', specs: ['4K projector', 'Soundbar & sub', 'Blackout curtains'] },
  { id: 'addon-movie-cinema', group: 'addon', addonType: 'movie', category: 'addon', name: 'Cinema Room', subtitle: 'A room made for film nights', price: 8000, specs: ['4K laser projector', 'Surround sound', 'Theatre seating'] },
];

const CORE_ITEMS = [
  {
    id: 'phone-pro', group: 'phone', category: 'phone', name: 'Flagship Phone',
    subtitle: '256GB · 5G · like-new condition', price: 2500, image: '/images/phone.svg', fallback: FALLBACKS.phone,
    specs: ['256GB storage', 'Unlimited support', 'Swap anytime'],
  },
  {
    id: 'phone-mid', group: 'phone', category: 'phone', name: 'Mid-range Phone',
    subtitle: '128GB · 5G · great battery', price: 1900, image: '/images/phone.svg', fallback: FALLBACKS.phone,
    specs: ['128GB storage', 'All-day battery', 'Swap anytime'],
  },
  {
    id: 'phone-lite', group: 'phone', category: 'phone', name: 'Essential Phone',
    subtitle: '128GB · reliable everyday use', price: 1500, image: '/images/phone.svg', fallback: FALLBACKS.phone,
    specs: ['128GB storage', 'Clean condition', 'Swap anytime'],
  },
  {
    id: 'laptop-air', group: 'laptop', category: 'laptop', name: 'Thin & Light Laptop',
    subtitle: '13" · 16GB · built for work anywhere', price: 3200, image: '/images/laptop.svg', fallback: FALLBACKS.laptop,
    badge: 'Top pick', specs: ['13" display', '16GB RAM', '512GB SSD'],
  },
  {
    id: 'laptop-slim', group: 'laptop', category: 'laptop', name: 'Slim Performance Laptop',
    subtitle: '14" · 16GB · extra screen space', price: 2600, image: '/images/laptop.svg', fallback: FALLBACKS.laptop,
    specs: ['14" display', '16GB RAM', '512GB SSD'],
  },
  {
    id: 'laptop-work', group: 'laptop', category: 'laptop', name: 'Everyday Work Laptop',
    subtitle: '14" · 8GB · dependable and light', price: 1900, image: '/images/laptop.svg', fallback: FALLBACKS.laptop,
    specs: ['14" display', '8GB RAM', '256GB SSD'],
  },
  {
    id: 'bike-scooter', group: 'bike', category: 'mobility', name: 'Automatic Scooter',
    subtitle: 'Easy city hops, zero parking stress', price: 1800, image: '/images/bike.svg', fallback: FALLBACKS.bike,
    badge: 'City favourite', specs: ['Automatic', 'Helmet included', 'Maintenance included'],
  },
  {
    id: 'bike-electric', group: 'bike', category: 'mobility', name: 'Electric Scooter',
    subtitle: 'Silent, smooth and cheap to run', price: 2200, image: '/images/bike.svg', fallback: FALLBACKS.bike,
    specs: ['Electric', 'Charger included', 'Maintenance included'],
  },
  {
    id: 'bike-classic', group: 'bike', category: 'mobility', name: 'Classic Bike',
    subtitle: 'For the weekend explorer', price: 2600, image: '/images/bike.svg', fallback: FALLBACKS.bike,
    specs: ['350cc', 'Helmet included', 'Maintenance included'],
  },
  {
    id: 'car-hatch', group: 'car', category: 'mobility', name: 'Compact Hatchback',
    subtitle: 'Efficient, easy to park, always ready', price: 8000, image: '/images/car.svg', fallback: FALLBACKS.car,
    badge: 'Best value', specs: ['Automatic option', 'Insurance included', 'Maintenance included'],
  },
  {
    id: 'car-sedan', group: 'car', category: 'mobility', name: 'Comfort Sedan',
    subtitle: 'Roomier rides and longer trips', price: 11000, image: '/images/car.svg', fallback: FALLBACKS.car,
    specs: ['Spacious boot', 'Insurance included', 'Maintenance included'],
  },
  {
    id: 'car-suv', group: 'car', category: 'mobility', name: 'Compact SUV',
    subtitle: 'More space, more confidence', price: 13000, image: '/images/car.svg', fallback: FALLBACKS.car,
    specs: ['5 seats', 'Insurance included', 'Maintenance included'],
  },
];

export const ITEMS = [
  ...CORE_ITEMS,
  ...ADDON_ITEMS.map((item) => {
    const type = ADDON_TYPES.find((t) => t.id === item.addonType);
    return { ...item, image: type.image, fallback: type.fallback };
  }),
];

export const ITEM_MAP = Object.fromEntries(ITEMS.map((item) => [item.id, item]));
export const HOME_SIZE_MAP = Object.fromEntries(HOME_SIZES.map((size) => [size.id, size]));
export const TIER_MAP = Object.fromEntries(FURNITURE_TIERS.map((tier) => [tier.id, tier]));
export const ADDON_TYPE_MAP = Object.fromEntries(ADDON_TYPES.map((type) => [type.id, type]));

export function homeItem(home) {
  if (!home) return null;
  const size = HOME_SIZE_MAP[home.size];
  const tier = TIER_MAP[home.tier];
  if (!size || !tier) return null;
  return {
    id: `home-${size.id}-${tier.id}`,
    group: 'home',
    category: 'home',
    name: `${size.label} · ${tier.name}`,
    subtitle: `${tier.tagline} in ${size.blurb.toLowerCase()}`,
    price: Math.round((size.basePrice * tier.multiplier) / 100) * 100,
    image: size.image,
    fallback: size.fallback,
    specs: tier.specs,
  };
}

export function isAddonUnlocked(addon, home) {
  if (!home) return false;
  const size = HOME_SIZE_MAP[home.size];
  const type = ADDON_TYPE_MAP[addon.addonType ?? addon];
  return Boolean(size && type && size.bedrooms >= type.minBhk);
}

export const GROUP_LABELS = {
  home: 'Home', phone: 'Phone', laptop: 'Laptop', bike: 'Bike', car: 'Car', addon: 'Add-on',
};
