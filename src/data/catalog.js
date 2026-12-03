import { IMAGES } from './images';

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
  { id: 'home', number: '01', title: 'Your home', hint: 'Pick your space' },
  { id: 'tech', number: '02', title: 'Your tech', hint: 'Phone + laptop' },
  { id: 'mobility', number: '03', title: 'Your ride', hint: 'Bike or car' },
  { id: 'review', number: '04', title: 'Your package', hint: 'See the savings' },
];

export const ITEMS = [
  {
    id: 'flat-2bhk', group: 'home', category: 'home', name: '2BHK Furnished Flat',
    subtitle: 'Perfect for a solo pro or a pair', price: 28000, image: IMAGES['2bhk'],
    badge: 'Most popular', specs: ['2 bedrooms', 'Fully furnished', 'Appliances included'],
  },
  {
    id: 'flat-3bhk', group: 'home', category: 'home', name: '3BHK Furnished Flat',
    subtitle: 'Room to grow, work and host', price: 42000, image: IMAGES['3bhk'],
    badge: 'Extra space', specs: ['3 bedrooms', 'Fully furnished', 'Dedicated work corner'],
  },
  {
    id: 'phone-pro', group: 'phone', category: 'phone', name: 'Flagship Phone',
    subtitle: '256GB · 5G · like-new condition', price: 2500, image: IMAGES.phone,
    specs: ['256GB storage', 'Unlimited support', 'Swap anytime'],
  },
  {
    id: 'phone-mid', group: 'phone', category: 'phone', name: 'Mid-range Phone',
    subtitle: '128GB · 5G · great battery', price: 1900, image: IMAGES.phone,
    specs: ['128GB storage', 'All-day battery', 'Swap anytime'],
  },
  {
    id: 'phone-lite', group: 'phone', category: 'phone', name: 'Essential Phone',
    subtitle: '128GB · reliable everyday use', price: 1500, image: IMAGES.phone,
    specs: ['128GB storage', 'Clean condition', 'Swap anytime'],
  },
  {
    id: 'laptop-air', group: 'laptop', category: 'laptop', name: 'Thin & Light Laptop',
    subtitle: '13" · 16GB · built for work anywhere', price: 3200, image: IMAGES.laptop,
    badge: 'Top pick', specs: ['13" display', '16GB RAM', '512GB SSD'],
  },
  {
    id: 'laptop-slim', group: 'laptop', category: 'laptop', name: 'Slim Performance Laptop',
    subtitle: '14" · 16GB · extra screen space', price: 2600, image: IMAGES.laptop,
    specs: ['14" display', '16GB RAM', '512GB SSD'],
  },
  {
    id: 'laptop-work', group: 'laptop', category: 'laptop', name: 'Everyday Work Laptop',
    subtitle: '14" · 8GB · dependable and light', price: 1900, image: IMAGES.laptop,
    specs: ['14" display', '8GB RAM', '256GB SSD'],
  },
  {
    id: 'bike-scooter', group: 'bike', category: 'mobility', name: 'Automatic Scooter',
    subtitle: 'Easy city hops, zero parking stress', price: 1800, image: IMAGES.bike,
    badge: 'City favourite', specs: ['Automatic', 'Helmet included', 'Maintenance included'],
  },
  {
    id: 'bike-electric', group: 'bike', category: 'mobility', name: 'Electric Scooter',
    subtitle: 'Silent, smooth and cheap to run', price: 2200, image: IMAGES.bike,
    specs: ['Electric', 'Charger included', 'Maintenance included'],
  },
  {
    id: 'bike-classic', group: 'bike', category: 'mobility', name: 'Classic Bike',
    subtitle: 'For the weekend explorer', price: 2600, image: IMAGES.bike,
    specs: ['350cc', 'Helmet included', 'Maintenance included'],
  },
  {
    id: 'car-hatch', group: 'car', category: 'mobility', name: 'Compact Hatchback',
    subtitle: 'Efficient, easy to park, always ready', price: 8000, image: IMAGES.car,
    badge: 'Best value', specs: ['Automatic option', 'Insurance included', 'Maintenance included'],
  },
  {
    id: 'car-sedan', group: 'car', category: 'mobility', name: 'Comfort Sedan',
    subtitle: 'Roomier rides and longer trips', price: 11000, image: IMAGES.car,
    specs: ['Spacious boot', 'Insurance included', 'Maintenance included'],
  },
  {
    id: 'car-suv', group: 'car', category: 'mobility', name: 'Compact SUV',
    subtitle: 'More space, more confidence', price: 13000, image: IMAGES.car,
    specs: ['5 seats', 'Insurance included', 'Maintenance included'],
  },
];

export const GROUP_LABELS = {
  home: 'Home', phone: 'Phone', laptop: 'Laptop', bike: 'Bike', car: 'Car',
};
