// Guest videos and property moments. Files live in public/videos/<slug>/ (enhanced from PICTURES/*/feedback).
// Each entry: file name (no extension), title, tag, orientation ('p' portrait / 'l' landscape), length in seconds.
// Posters are <name>.jpg; entries with loop: true also have a silent 6-second <name>-loop.mp4 preview.
const v = (slug, name, title, tag, o, dur, loop = false) => ({
  slug, src: `/videos/${slug}/${name}.mp4`, poster: `/videos/${slug}/${name}.jpg`,
  loop: loop ? `/videos/${slug}/${name}-loop.mp4` : null, title, tag, o, dur,
})

export const guestVideos = {
  'aqua-vista': [v('aqua-vista', 'guest-01', 'Guests at Aqua Vista', 'Guest story', 'p', 21)],
  'balukona-beach-resort': [v('balukona-beach-resort', 'guest-01', 'A family stay at Balukona', 'Guest story', 'l', 82),
    v('balukona-beach-resort', 'guest-02', 'A couple on their stay', 'Guest story', 'l', 138)],
  'norling-retreat': [
    v('norling-retreat', 'guest-01', 'A family weekend in the hills', 'Guest story', 'l', 86),
    v('norling-retreat', 'guest-05', 'Lunch with a view', 'Guest story', 'l', 81),
    v('norling-retreat', 'guest-02', 'Dinner at Norling', 'Guest story', 'p', 19),
    v('norling-retreat', 'guest-03', 'In the lounge', 'Guest story', 'l', 23),
    v('norling-retreat', 'guest-04', 'In the lobby', 'Guest story', 'p', 18),
  ],
}

export const moments = {
  'balukona-beach-resort': [v('balukona-beach-resort', 'property-film', 'Balukona, day to night', 'Property film', 'l', 60, true)],
  'norling-retreat': [
    v('norling-retreat', 'live-music', 'Live music by the window', 'Live music', 'p', 189, true),
    v('norling-retreat', 'buffet', 'The evening buffet', 'Dining', 'l', 57, true),
    v('norling-retreat', 'dance-night', 'Dance night', 'Evenings', 'p', 164, true),
    v('norling-retreat', 'candlelight-dinner', 'Candlelight dinner', 'Dining', 'p', 67, true),
    v('norling-retreat', 'dinner-party', 'A group dinner', 'Celebrations', 'p', 227, true),
    v('norling-retreat', 'restaurant-view', 'Restaurant and valley view', 'Rooms & views', 'p', 71, true),
    v('norling-retreat', 'room-tour-01', 'Room and hill view', 'Rooms & views', 'p', 58, true),
    v('norling-retreat', 'room-tour-02', 'Wood-panelled room', 'Rooms & views', 'p', 53, true),
    v('norling-retreat', 'room-tour-03', 'Room and mountain view', 'Rooms & views', 'p', 51, true),
    v('norling-retreat', 'room-tour-04', 'Room and valley view', 'Rooms & views', 'p', 39, true),
  ],
}

// Guests being welcomed (photos)
export const welcomePhotos = {
  'norling-retreat': ['/videos/norling-retreat/welcome-01.webp', '/videos/norling-retreat/welcome-02.webp'],
}

export const allGuestVideos = Object.values(guestVideos).flat()

// Property films shown as the cinematic, auto-playing showcase (HLS stream in public/videos/<slug>/showcase/)
export const showcases = {
  'aqua-vista': { src: '/videos/aqua-vista/showcase/index.m3u8', poster: '/videos/aqua-vista/showcase/poster.jpg' },
}
