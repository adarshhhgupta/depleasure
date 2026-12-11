// Sample placeholder photo helper: replace with real photos placed in site/public/images/
export const pic = (seed, w = 1000, h = 1200) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Room categories and room numbers: confirmed by the client.
// Room numbers are kept here for internal use (e.g. a future booking engine) and are not shown on the site.
// TODO: confirm with hotel — remaining placeholder highlights, rates and images.
export const roomPic = (slug, i) => pic(`dp-${slug}-room-${i}`, 900, 700)

export const properties = [
  {
    slug: 'aqua-vista',
    path: '/aqua-vista',
    name: 'Aqua Vista',
    place: 'New Digha',
    address: 'B1 Sector, near Jahaj Bari, New Digha, West Bengal',
    tagline: 'Mornings that begin with the sea.',
    desc: 'A coastal hotel in New Digha, B1 Sector, near Jahaj Bari. Designed as a calm, dependable base for seaside weekends and family stays.',
    facts: [
      ['New Digha', 'B1 Sector'],
      ['Landmark', 'Near Jahaj Bari'],
      ['Rooms', '59 in 6 categories'],
    ],
    highlights: [
      'Coastal New Digha location',
      'Near Jahaj Bari',
      'Pool-view and city-view rooms',
      'Suites and four-bed rooms',
      'Parking & dining (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      { name: 'Super Deluxe Room', view: 'City view', desc: 'Super deluxe room with a view over the city.', numbers: [110, 111, 112, 210, 211, 212, 310, 311, 312, 410, 411, 412] },
      { name: 'Super Deluxe Room', view: 'Pool view', desc: 'Super deluxe room overlooking the pool.', numbers: [104, 105, 204, 205, 304, 305, 404, 405, 504, 505] },
      { name: 'Suite', view: 'City view', desc: 'The hotel’s suites, facing the city.', numbers: [114, 214, 314, 414] },
      { name: 'Super Deluxe Four-Bed Room', view: 'Pool view', desc: 'A four-bed super deluxe room overlooking the pool, made for families and groups.', features: ['Four beds'], numbers: [103, 203, 303, 403, 503] },
      { name: 'Deluxe Room', view: 'Pool view', desc: 'Deluxe room overlooking the pool.', numbers: [102, 202, 302, 402, 502] },
      { name: 'Deluxe Room', view: 'No view', desc: 'Deluxe room without an outside view.', numbers: [101, 106, 107, 108, 109, 201, 206, 207, 208, 209, 301, 306, 307, 308, 309, 401, 406, 407, 408, 409, 501, 506, 507] },
    ],
    images: [pic('dp-av-main'), pic('dp-av-2', 900, 700), pic('dp-av-3', 900, 700), pic('dp-av-4', 900, 700)],
  },
  {
    slug: 'balukona-beach-resort',
    path: '/balukona-beach-resort',
    name: 'Balukona Beach Resort',
    place: 'Mandarmani',
    address: 'Mandarmani, West Bengal',
    tagline: 'Open sand, long skies, golden evenings.',
    desc: 'A beach resort in Mandarmani, West Bengal. Built for unhurried days by the coast and relaxed gatherings.',
    facts: [
      ['Location', 'Mandarmani'],
      ['Setting', 'Beach resort'],
      ['Rooms', '8 in 3 categories'],
    ],
    highlights: [
      'Mandarmani coastal setting',
      'Beach resort stay',
      'Group & family stays (to confirm)', // TODO: confirm with hotel
      'Amenities (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      { name: 'Super Deluxe Room', view: 'Balcony view in select rooms', desc: 'Super deluxe room. Two of these rooms have a balcony view.', features: ['Balcony view in 2 rooms'], numbers: [1006, 1007, 1008, 1010, 1011, 1012] },
      { name: 'Quad Room', view: '', desc: 'A room for four guests.', features: ['Sleeps four'], numbers: [1016] },
      { name: 'Family Room', view: '', desc: 'A room set up for families.', numbers: [1015] },
    ],
    images: [pic('dp-bk-main'), pic('dp-bk-2', 900, 700), pic('dp-bk-3', 900, 700), pic('dp-bk-4', 900, 700)],
  },
  {
    slug: 'norling-retreat',
    path: '/norling-retreat',
    name: 'Norling Retreat',
    place: 'Darjeeling',
    address: '14/4 AJC Bose Road, Lal Kothi Road, near Circuit House, Darjeeling 734101',
    tagline: 'A quiet hill stay above the town.',
    desc: 'A hill hotel on AJC Bose Road / Lal Kothi Road, near Circuit House in Darjeeling. A serene retreat for misty mornings and unhurried hill stays.',
    facts: [
      ['Darjeeling', '734101'],
      ['Landmark', 'Near Circuit House'],
      ['Rooms', '6 categories'],
    ],
    highlights: [
      'Lal Kothi Road address',
      'Near Circuit House',
      'Kanchenjunga-view rooms',
      'Parking & desk hours (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      { name: 'Deluxe Room', view: 'No view', desc: 'Deluxe room without an outside view.' },
      { name: 'Super Deluxe Room with Bathtub', view: 'Common-area view', desc: 'Super deluxe room with a bathtub, looking onto the common area.', features: ['Bathtub'] },
      { name: 'Super Deluxe Room', view: 'Kanchenjunga view', desc: 'Super deluxe room with a view of Kanchenjunga.' },
      { name: 'Premium Room', view: 'Kanchenjunga view', desc: 'Premium room with Kanchenjunga views on one side.', features: ['View on one side'] },
      { name: 'Family Room', view: 'Kanchenjunga view', desc: 'A room for families, with a view of Kanchenjunga.' },
      { name: 'Attic Room', view: 'Kanchenjunga view', desc: 'A room under the roof, with a view of Kanchenjunga.', features: ['Attic'] },
    ],
    images: [pic('dp-nr-main'), pic('dp-nr-2', 900, 700), pic('dp-nr-3', 900, 700), pic('dp-nr-4', 900, 700)],
  },
]

export const heroSlides = [
  { src: '/images/hero/aqua-vista-exterior.webp', property: 'Aqua Vista', label: 'Hotel exterior, New Digha' },
  { src: '/images/hero/norling-kanchenjunga.webp', property: 'Norling Retreat', label: 'Kanchenjunga view, Darjeeling' },
  { src: '/images/hero/balukona-pool-night.webp', property: 'Balukona Beach Resort', label: 'Pool by night, Mandarmani' },
  { src: '/images/hero/aqua-vista-pool.webp', property: 'Aqua Vista', label: 'Swimming pool' },
  { src: '/images/hero/norling-restaurant.webp', property: 'Norling Retreat', label: 'Restaurant overlooking the valley' },
  { src: '/images/hero/balukona-courtyard.webp', property: 'Balukona Beach Resort', label: 'Courtyard and pool deck' },
  { src: '/images/hero/aqua-vista-lobby.webp', property: 'Aqua Vista', label: 'Lobby lounge' },
  { src: '/images/hero/norling-reception.webp', property: 'Norling Retreat', label: 'Reception' },
  { src: '/images/hero/balukona-restaurant.webp', property: 'Balukona Beach Resort', label: 'Restaurant' },
  { src: '/images/hero/balukona-balcony-view.webp', property: 'Balukona Beach Resort', label: 'Balcony view' },
  { src: '/images/hero/norling-lobby.webp', property: 'Norling Retreat', label: 'Lobby lounge' },
  { src: '/images/hero/balukona-reception.webp', property: 'Balukona Beach Resort', label: 'Reception lounge' },
]
