// Exact map pins, taken from each property's Google Maps listing.
export const maps = {
  'aqua-vista': {
    lat: 21.6212951, lng: 87.4994346,
    url: 'https://www.google.com/maps/place/Aqua+Vista+De+Pleasure/@21.6212951,87.4994346,17z/data=!4m6!3m5!1s0x3a1ccd0e67ee6ebd:0xa0c9d8a957a6088a!8m2!3d21.6212951!4d87.4994346',
  },
  'balukona-beach-resort': {
    lat: 21.6670142, lng: 87.708218,
    url: 'https://www.google.com/maps/place/Balukona+Beach+Resort+-+Mandarmani/@21.6670142,87.708218,17z/data=!4m6!3m5!1s0x3a0325b86805fa21:0x4ccb90a91c1fe2df!8m2!3d21.6670142!4d87.708218',
  },
  'norling-retreat': {
    lat: 27.0352957, lng: 88.2624775,
    url: 'https://www.google.com/maps/place/Hotel+Norling+Retreat/@27.0352957,88.2624775,17z/data=!4m6!3m5!1s0x39e42fb68d5c21a3:0x41e4cb024e306698!8m2!3d27.0352957!4d88.2624775',
  },
}

export const embedUrl = ({ lat, lng }, z = 16) => `https://maps.google.com/maps?q=${lat},${lng}&z=${z}&hl=en&output=embed`
export const directionsUrl = ({ lat, lng }) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
