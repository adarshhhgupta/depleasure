// Sample placeholder photo helper: replace with real photos placed in site/public/images/
export const pic = (seed, w = 1000, h = 1200) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Room categories and room numbers: confirmed by the client.
// Room numbers are kept here for internal use (e.g. a future booking engine) and are not shown on the site.
// TODO: confirm with hotel — remaining placeholder highlights, rates and images.
import { photos, tours } from './photos'
// Cover photo for a room card: the first photo of its tour room, else a general room photo.
export const roomPic = (slug, room, i = 0) => {
  const t = tours[slug]?.find((r) => r.name === room?.tour)
  if (t) return t.scenes[0].replace(`/images/p/${slug}/`, `/images/p/${slug}/t/`)
  const rs = (photos[slug] || []).filter((p) => p.cat === 'Rooms' && !p.room)
  return rs.length ? rs[i % rs.length].thumb : ''
}

export const properties = [
  {
    slug: 'aqua-vista',
    path: '/aqua-vista',
    name: 'Aqua Vista',
    place: 'New Digha',
    address: 'B1 Sector, near Jahaj Bari, New Digha, West Bengal',
    tagline: 'Bay of Bengal mornings, poolside afternoons.',
    desc: 'New Digha is where Bengal comes to meet the sea: sunrise over the Bay of Bengal, sea breeze on the promenade and fresh catch on every menu. Aqua Vista gives you a calm base for all of it, in B1 Sector near Jahaj Bari, with a pool for the afternoons and rooms made for families and seaside weekends.',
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
      { name: 'Super Deluxe Room', view: 'City view', tour: 'Super Deluxe Room with Balcony', size: '150 sq ft · King bed · Balcony', desc: 'Super deluxe room with a view over the city.', numbers: [110, 111, 112, 210, 211, 212, 310, 311, 312, 410, 411, 412] },
      { name: 'Super Deluxe Room', view: 'Pool view', desc: 'Super deluxe room overlooking the pool.', numbers: [104, 105, 204, 205, 304, 305, 404, 405, 504, 505] },
      { name: 'Suite', view: 'City view', tour: 'Suite', size: '300 sq ft', desc: 'The hotel’s suites, facing the city.', numbers: [114, 214, 314, 414] },
      { name: 'Super Deluxe Four-Bed Room', tour: 'Super Deluxe Family Room', size: '250 sq ft', view: 'Pool view', desc: 'A four-bed super deluxe room overlooking the pool, made for families and groups.', features: ['Four beds'], numbers: [103, 203, 303, 403, 503] },
      { name: 'Deluxe Room', view: 'Pool view', tour: 'Deluxe Room', size: '250 sq ft · Queen bed', desc: 'Deluxe room overlooking the pool.', numbers: [102, 202, 302, 402, 502] },
      { name: 'Deluxe Room', view: 'No view', tour: 'Deluxe Room', size: '250 sq ft · Queen bed', desc: 'Deluxe room without an outside view.', numbers: [101, 106, 107, 108, 109, 201, 206, 207, 208, 209, 301, 306, 307, 308, 309, 401, 406, 407, 408, 409, 501, 506, 507] },
    ],
    images: ['/images/p/aqua-vista/facade-01.webp', '/images/p/aqua-vista/pool-02.webp', '/images/p/aqua-vista/lounge-01.webp', '/images/p/aqua-vista/dining-01.webp'],
  },
  {
    slug: 'balukona-beach-resort',
    path: '/balukona-beach-resort',
    name: 'Balukona Beach Resort',
    place: 'Mandarmani',
    address: 'Mandarmani, West Bengal',
    tagline: 'Mandarmani’s quiet shore, at your own slow pace.',
    desc: 'Mandarmani is the quieter side of the Bengal coast: a long, wide beach, open skies and evenings that turn gold over the sand. Balukona Beach Resort is built for exactly that, with unhurried days by the sea, relaxed gatherings and a small, personal resort to come home to.',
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
      { name: 'Super Deluxe Room', view: 'Balcony view in select rooms', tour: 'Super Deluxe AC Room', size: '250 sq ft · Queen bed', desc: 'Super deluxe room. Two of these rooms have a balcony view.', features: ['Balcony view in 2 rooms'], numbers: [1006, 1007, 1008, 1010, 1011, 1012] },
      { name: 'Quad Room', tour: 'Quad AC Room', size: '250 sq ft · Sleeps four', view: '', desc: 'A room for four guests.', features: ['Sleeps four'], numbers: [1016] },
      { name: 'Family Room', view: '', tour: 'Family AC Room', size: '250 sq ft · Queen bed', desc: 'A room set up for families.', numbers: [1015] },
    ],
    images: ['/images/p/balukona-beach-resort/terrace-01.webp', '/images/p/balukona-beach-resort/pool-01.webp', '/images/p/balukona-beach-resort/facade-04.webp', '/images/p/balukona-beach-resort/dining-02.webp'],
  },
  {
    slug: 'norling-retreat',
    path: '/norling-retreat',
    name: 'Norling Retreat',
    place: 'Darjeeling',
    address: '14/4 AJC Bose Road, Lal Kothi Road, near Circuit House, Darjeeling 734101',
    tagline: 'Misty mornings and tea-country calm in Darjeeling.',
    desc: 'Darjeeling is mist rolling over tea gardens, the toy train winding through town and cool, clear hill air. Norling Retreat is a quiet hill stay on AJC Bose Road near the Circuit House, away from the bustle, for slow mornings with hot tea and unhurried days in the hills.',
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
      { name: 'Deluxe Room', view: 'No view', desc: 'Deluxe room without an outside view.', tour: 'Deluxe Room', size: '195 sq ft · King bed' },
      { name: 'Super Deluxe Room with Bathtub', view: 'Common-area view', desc: 'Super deluxe room with a bathtub, looking onto the common area.', features: ['Bathtub'], tour: 'Super Deluxe with Bathtub', size: '250 sq ft · Queen bed' },
      { name: 'Super Deluxe Room', view: 'Kanchenjunga view', desc: 'Super deluxe room with a view of Kanchenjunga.', tour: 'Super Deluxe, Kanchenjunga View', size: '220 sq ft · King bed' },
      { name: 'Premium Room', view: 'Kanchenjunga view', desc: 'Premium room with Kanchenjunga views on one side.', features: ['View on one side'], tour: 'Premium Room, Kanchenjunga View', size: '288 sq ft · Queen bed' },
      { name: 'Family Room', view: 'Kanchenjunga view', desc: 'A room for families, with a view of Kanchenjunga.', tour: 'Family Room, Kanchenjunga View', size: '350 sq ft' },
      { name: 'Attic Room', view: 'Kanchenjunga view', desc: 'A room under the roof, with a view of Kanchenjunga.', features: ['Attic'], tour: 'Attic Room, Kanchenjunga View', size: '240 sq ft · King bed' },
    ],
    images: ['/images/p/norling-retreat/facade-01.webp', '/images/p/norling-retreat/dining-02.webp', '/images/p/norling-retreat/lounge-05.webp', '/images/p/norling-retreat/rooms-12.webp'],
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
