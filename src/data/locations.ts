export type Location = {
  id: string;
  name: string;
  area: string;
  emirate: string;
  address: string;
  phone: string;
  rating: number;
  reviewsHint: string;
  hours: { days: string; time: string }[];
  services: string[];
  coordinates: { lat: number; lng: number };
  mapQuery: string;
};

// Locations sourced from the official Capri Pizza brand.
export const locations: Location[] = [
  {
    id: 'ajman-pitstop',
    name: 'Capri Pizza — PITSTOP Hamidiya',
    area: 'Al Hamidiya',
    emirate: 'Ajman',
    address: 'PITSTOP Hamidiya, Al Hamidiya 2, Ajman',
    phone: '050 226 6485',
    rating: 4.9,
    reviewsHint: 'Our highest-rated kitchen',
    hours: [
      { days: 'Sun – Thu', time: '11:00 – 01:00' },
      { days: 'Fri – Sat', time: '11:00 – 02:00' },
    ],
    services: ['Dine-in', 'Takeaway', 'Delivery'],
    coordinates: { lat: 25.4052, lng: 55.5136 },
    mapQuery: 'Capri Pizza Al Hamidiya 2 Ajman',
  },
  {
    id: 'sharjah-riqaibah',
    name: 'Capri Pizza — Al Riqaibah',
    area: 'Al Rigaibah, Siyouh Suburb',
    emirate: 'Sharjah',
    address: 'Al Rigaibah, Siyouh Suburb, Al Riqaibah 1, Sharjah',
    phone: '050 222 4015',
    rating: 4.6,
    reviewsHint: 'A neighbourhood favourite',
    hours: [
      { days: 'Sun – Thu', time: '11:00 – 01:00' },
      { days: 'Fri – Sat', time: '11:00 – 02:00' },
    ],
    services: ['Dine-in', 'Takeaway', 'Delivery'],
    coordinates: { lat: 25.2854, lng: 55.5237 },
    mapQuery: 'Capri Pizza Al Riqaibah Sharjah',
  },
  {
    id: 'khalifa-city',
    name: 'Capri Pizza — Khalifa City',
    area: 'Al Fursan Street, Khalifa City',
    emirate: 'Abu Dhabi',
    address: 'Al Fursan St, Khalifa City, SW17, Abu Dhabi',
    phone: '050 416 8610',
    rating: 4.6,
    reviewsHint: 'The Capital’s craft-pizza corner',
    hours: [
      { days: 'Sun – Thu', time: '11:00 – 01:00' },
      { days: 'Fri – Sat', time: '11:00 – 02:00' },
    ],
    services: ['Dine-in', 'Takeaway', 'Delivery'],
    coordinates: { lat: 24.419, lng: 54.5776 },
    mapQuery: 'Capri Pizza Al Fursan Khalifa City Abu Dhabi',
  },
  {
    id: 'rabdan-adnoc',
    name: 'Capri Pizza — Rabdan ADNOC',
    area: 'Rabdan, Bawabat Abu Dhabi',
    emirate: 'Abu Dhabi',
    address:
      'ADNOC Station, Abdullah Almasoud Al Muhairbi St, Rabdan, Bawabat Abu Dhabi',
    phone: '056 649 4242',
    rating: 4.2,
    reviewsHint: 'A pit-stop worth the detour',
    hours: [
      { days: 'Sun – Thu', time: '11:00 – 01:00' },
      { days: 'Fri – Sat', time: '11:00 – 02:00' },
    ],
    services: ['Takeaway', 'Delivery'],
    coordinates: { lat: 24.4297, lng: 54.5486 },
    mapQuery: 'Capri Pizza Rabdan ADNOC Abu Dhabi',
  },
  {
    id: 'spot-al-shamkha',
    name: 'Capri Pizza — Spot Al Shamkha',
    area: 'Al Shamkhah',
    emirate: 'Abu Dhabi',
    address: 'Al Shamkhah, SH30, Abu Dhabi',
    phone: '050 351 5237',
    rating: 4.5,
    reviewsHint: 'Where the neighbourhood gathers',
    hours: [
      { days: 'Sun – Thu', time: '11:00 – 01:00' },
      { days: 'Fri – Sat', time: '11:00 – 02:00' },
    ],
    services: ['Dine-in', 'Takeaway', 'Delivery'],
    coordinates: { lat: 24.3557, lng: 54.7241 },
    mapQuery: 'Capri Pizza Al Shamkha Abu Dhabi',
  },
];

export function getLocation(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}
