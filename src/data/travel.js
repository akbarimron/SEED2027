const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
const dir = (from) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent('Universitas Pendidikan Indonesia, Bandung')}`

// Google Hotels: one night, two guests, for a January 13–15, 2027 stay.
// Distances are the ones Google Hotels gives to the UPI campus.
export const HOTELS_CHECKED = 'December 29, 2026'
export const HOTELS = [
  // Google lists no star class. Renamed from Isola Resort in June 2025 (isolapos.com, berita.upi.edu).
  { name: 'Bumi Siliwangi Hotel', stars: null, rating: 4.5, reviews: '112', price: 423886, metres: 0, area: 'on the UPI campus, formerly Isola Resort', perks: ['Pool', 'Restaurant', 'Gym'], query: 'Bumi Siliwangi Hotel By NB Corp' },
  { name: 'Travello Hotel', stars: 4, rating: 4.4, reviews: '3.3K', price: 514944, metres: 360, perks: ['Pool', 'Spa', 'Restaurant'] },
  { name: "Casa d'Ladera", stars: 3, rating: 4.1, reviews: '1.1K', price: 129440, metres: 460, perks: ['Restaurant', 'Room service', 'Laundry'] },
  { name: 'Point C Hotel', stars: 3, rating: 4.9, reviews: '680', price: 292528, metres: 840, perks: ['Free breakfast', 'Pool', 'Gym'] },
  { name: 'Kytos Hotel', stars: 3, rating: 4.3, reviews: '2.9K', price: 371184, metres: 970, perks: ['Breakfast', 'Restaurant', 'Laundry'] },
  { name: 'Summer Hills Hotel & Villas', stars: 3, rating: 4.3, reviews: '2.9K', price: 240272, metres: 1300, perks: ['Free breakfast', 'Pool', 'Airport shuttle'] },
  { name: 'Best Western Setiabudhi', stars: 4, rating: 4.8, reviews: '559', price: 650976, metres: null, perks: ['Free breakfast', 'Indoor pool', 'Gym'] },
  { name: 'GH Universal', stars: 5, rating: 4.7, reviews: '12.4K', price: 987568, metres: null, perks: ['Pool', 'Spa', 'Gym'] },
  { name: 'Grand Mercure Setiabudi', stars: 5, rating: 4.7, reviews: '12.7K', price: 1203955, metres: null, perks: ['Pool', 'Spa', 'Gym'] },
  { name: 'Kimaya Braga', stars: 4, rating: 4.5, reviews: '7.1K', price: 755232, metres: null, area: 'Jl. Braga, city centre', perks: ['Free breakfast', 'Pool'] },
].map((h) => ({ ...h, map: maps(`${h.query ?? h.name} Bandung`) }))

export const ROUTES = [
  {
    id: 'cgk', label: 'Jakarta airport (CGK)', time: 'about 3–4 hours to Bandung, then 15–25 minutes',
    steps: [
      'Book a direct shuttle online before you fly: Cititrans, Jackal Holidays or Bhisa. Choose Bandara Soekarno-Hatta to Bandung (Dipatiukur).',
      'Pick a departure at least 1.5–2 hours after an international landing, or 1 hour after a domestic one.',
      'Meet the shuttle at your terminal and show your e-ticket at least 15 minutes before it leaves.',
      'Get off at the Dipati Ukur pool. Take a taxi or ride-hailing car to UPI, about 5 km.',
    ],
    map: dir('Jl. Dipati Ukur, Bandung'), mapLabel: 'Dipati Ukur to UPI',
  },
  {
    id: 'station', label: 'Bandung Station', time: 'about 8 km, 30–40 minutes',
    steps: [
      'Leave through the North Entrance on Jl. Kebon Kawung.',
      'Book Grab, Gojek, Maxim or a taxi to “Universitas Pendidikan Indonesia”.',
      'On a budget, take the ivory-white Stasiun Hall – Lembang angkot and say “Turun di UPI”.',
    ],
    map: dir('Stasiun Bandung'), mapLabel: 'Bandung Station to UPI',
  },
  {
    id: 'whoosh', label: 'Whoosh train', time: 'feeder train, then 30–40 minutes',
    steps: ['Get off at Padalarang and take the feeder train to Bandung Station.', 'Leave through the North Entrance on Jl. Kebon Kawung.', 'Book Grab, Gojek, Maxim or a taxi to “Universitas Pendidikan Indonesia”.'],
    map: dir('Stasiun Bandung'), mapLabel: 'Bandung Station to UPI',
  },
  {
    id: 'bdo', label: 'Husein airport (BDO)', time: 'about 9 km, 35 minutes',
    steps: ['Take an airport taxi, or a ride-hailing car from the official pick-up point at arrivals.', 'The usual way is Jl. Pajajaran, Jl. Pasteur, Jl. Sukajadi, then Jl. Dr. Setiabudhi.', 'There is no direct angkot from the airport to UPI.'],
    map: dir('Husein Sastranegara Airport, Bandung'), mapLabel: 'Husein airport to UPI',
  },
]

export const PLACES = [
  { photo: 'jica-3', name: 'FPMIPA A (JICA) entrance' },
  { photo: 'auditorium-1', name: 'Auditorium JICA', note: 'Capstone Design 1' },
  { photo: 'smartclass-1', name: 'Smartclass Room', note: 'Capstone Design 2' },
  { photo: 'jica-4', name: 'JICA courtyard' },
  { photo: 'room305-1', name: 'Classroom at FPMIPA A' },
  { photo: 'rectorate-2', name: 'Villa Isola, the UPI rectorate' },
]
