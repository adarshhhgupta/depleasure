// Sample placeholder photo helper: replace with real photos placed in site/public/images/
export const pic = (seed, w = 1000, h = 1200) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// TODO: confirm with hotel — replace all placeholder room categories, highlights, facts, and images before launch.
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
      ['Rooms & Facilities', 'To be confirmed'], // TODO: confirm with hotel
    ],
    highlights: [
      'Coastal New Digha location',
      'Near Jahaj Bari',
      'Family stays (to confirm)', // TODO: confirm with hotel
      'Parking & dining (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      ['Standard Room', 'Comfortable coastal accommodation. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
      ['Deluxe Room', 'Spacious layout for couples and solo guests. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
      ['Family Room', 'Larger accommodation for families and groups. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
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
      ['Facilities', 'To be confirmed'], // TODO: confirm with hotel
    ],
    highlights: [
      'Mandarmani coastal setting',
      'Beach resort stay',
      'Group & family stays (to confirm)', // TODO: confirm with hotel
      'Amenities (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      ['Resort Room', 'Calm coastal room layout. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
      ['Sea-facing / Terrace Room', 'Category availability to be confirmed with the resort.', 'Rate on request'], // TODO: confirm with hotel
      ['Family Suite', 'Extended room category for families and friends. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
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
      ['Rooms & Facilities', 'To be confirmed'], // TODO: confirm with hotel
    ],
    highlights: [
      'Lal Kothi Road address',
      'Near Circuit House',
      'Hill hotel stay',
      'Parking & desk hours (to confirm)', // TODO: confirm with hotel
    ],
    rooms: [
      ['Hill Room', 'Comfortable stay tailored for the Darjeeling climate. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
      ['Premier Room', 'Additional space and seating. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
      ['Retreat Suite', 'Largest accommodation category. Details to be confirmed.', 'Rate on request'], // TODO: confirm with hotel
    ],
    images: [pic('dp-nr-main'), pic('dp-nr-2', 900, 700), pic('dp-nr-3', 900, 700), pic('dp-nr-4', 900, 700)],
  },
]

export const heroSlides = [
  { src: pic('dp-hero-1', 1800, 1100), label: 'Aqua Vista, New Digha' },
  { src: pic('dp-hero-2', 1800, 1100), label: 'Balukona Beach Resort, Mandarmani' },
  { src: pic('dp-hero-3', 1800, 1100), label: 'Norling Retreat, Darjeeling' },
]
