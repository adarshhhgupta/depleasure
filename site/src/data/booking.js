// Where "Book" sends guests. Fill these in; anything left empty is simply not shown.
//
// whatsapp: digits only, with country code, no + or spaces. Example: '919933437437'
//           A property without its own number uses DEFAULT_WHATSAPP.
// links:    the property's own page on each site (open the listing, copy the address bar).
//           Guests' dates and guest count are added automatically where the site supports it.
export const DEFAULT_WHATSAPP = '919933437437'

export const booking = {
  'aqua-vista': {
    whatsapp: '',
    links: {
      makemytrip: 'https://www.makemytrip.com/hotels/aqua_vista-details-digha.html',
      goibibo: 'https://www.goibibo.com/hotels/aqua-vista-hotel-in-digha-202607301542111114/',
      booking: 'https://www.booking.com/hotel/in/aqua-vista-digha.en-gb.html',
      agoda: 'https://www.agoda.com/en-in/aqua-vista/hotel/digha-in.html',
      tripadvisor: '',
    },
  },
  'balukona-beach-resort': {
    whatsapp: '',
    links: {
      makemytrip: 'https://www.makemytrip.com/hotels/hotel-details/?hotelId=202304241140136701&_uCurrency=INR&cc=IN&city=CTXMD&country=IN&locusId=CTXMD&locusType=city',
      goibibo: 'https://www.goibibo.com/hotels/hotel-details/?searchText=Balukona%20Beach%20Resort&locusId=CTXMD&locusType=city&cityCode=CTXMD&cc=IN&_uCurrency=INR&vcid=CTXMD&giHotelId=4361723634667954696&mmtId=202304241140136701&topHtlId=202304241140136701&sType=hotel',
      booking: '',
      agoda: 'https://www.agoda.com/en-in/balukona-beach-resort/hotel/mandarmoni-in.html',
      tripadvisor: '',
    },
  },
  'norling-retreat': {
    whatsapp: '',
    links: {
      makemytrip: 'https://www.makemytrip.com/hotels/hotel-details/?hotelId=202509081422159037&_uCurrency=INR&cc=IN&city=CTIXB&country=IN&locusId=CTIXB&locusType=city',
      goibibo: 'https://www.goibibo.com/hotels/hotel-details/?searchText=Hotel%20Norling%20Retreat&locusId=CTIXB&locusType=city&cityCode=CTIXB&cc=IN&_uCurrency=INR&vcid=CTIXB&giHotelId=3566986682843158995&mmtId=202509081422159037&topHtlId=202509081422159037&sType=hotel',
      booking: '',
      agoda: 'https://www.agoda.com/en-in/hotel-norling-retreat-h79098406/hotel/darjeeling-in.html',
      tripadvisor: 'https://www.tripadvisor.in/Hotel_Review-g304557-d14051497-Reviews-Hotel_Norling_Retreat-Darjeeling_Darjeeling_District_West_Bengal.html',
    },
  },
}

export const SITES = [
  { key: 'makemytrip', name: 'MakeMyTrip' },
  { key: 'goibibo', name: 'Goibibo' },
  { key: 'booking', name: 'Booking.com' },
  { key: 'agoda', name: 'Agoda' },
  { key: 'tripadvisor', name: 'Tripadvisor', reviews: true },
]

const mmddyyyy = (d) => { const [y, m, dd] = d.split('-'); return `${m}${dd}${y}` }
const nights = (a, b) => Math.max(1, Math.round((new Date(b) - new Date(a)) / 864e5))

// Add the guest's dates to a listing link. If a site ignores them, the listing still opens.
export function listingUrl(key, base, { arrive, depart, adults }) {
  if (!base) return ''
  let u
  try { u = new URL(base) } catch { return base }
  if (arrive && depart) {
    const q = u.searchParams
    if (key === 'booking') { q.set('checkin', arrive); q.set('checkout', depart); q.set('group_adults', adults); q.set('no_rooms', 1); q.set('group_children', 0) }
    if (key === 'makemytrip') { q.set('checkin', mmddyyyy(arrive)); q.set('checkout', mmddyyyy(depart)); q.set('roomStayQualifier', `${adults}e0e`); q.set('rsc', `1e${adults}e0e`) }
    if (key === 'goibibo') { q.set('checkin', arrive.replaceAll('-', '')); q.set('checkout', depart.replaceAll('-', '')); q.set('roomString', `1-${adults}-0`) }
    if (key === 'agoda') { q.set('checkIn', arrive); q.set('los', nights(arrive, depart)); q.set('adults', adults); q.set('rooms', 1) }
  }
  return u.toString()
}

export function whatsappUrl(slug, text) {
  const n = booking[slug]?.whatsapp || DEFAULT_WHATSAPP
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : ''
}
