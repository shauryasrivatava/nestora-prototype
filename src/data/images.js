// Curated stock photos (Pexels). Each one has a local SVG fallback so the demo
// still looks intentional if the network is unavailable.
const pexels = (id, width = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&q=80`;

export const PHOTOS = {
  hero: pexels(1571460, 1400),
  '1bhk': pexels(7060814),
  '2bhk': pexels(6588599),
  '3bhk': pexels(5997965),
  '4bhk': pexels(7545494),
  '5bhk': pexels(6438746),
  recliner: pexels(2082090),
  wfh: pexels(31198914),
  movie: pexels(7745995),
};

export const FALLBACKS = {
  hero: '/images/hero.svg',
  '1bhk': '/images/flat-2bhk.svg',
  '2bhk': '/images/flat-2bhk.svg',
  '3bhk': '/images/flat-3bhk.svg',
  '4bhk': '/images/flat-3bhk.svg',
  '5bhk': '/images/flat-3bhk.svg',
  recliner: '/images/flat-2bhk.svg',
  wfh: '/images/laptop.svg',
  movie: '/images/flat-3bhk.svg',
  phone: '/images/phone.svg',
  laptop: '/images/laptop.svg',
  bike: '/images/bike.svg',
  car: '/images/car.svg',
};
