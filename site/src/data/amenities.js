// Amenities per property, as listed by the hotel (booking-platform listings, Dec 2026).
// Each item: [name, icon, note?]. "Some rooms" = available in some rooms only.
// `highlights` are shown first and on the home page; `unavailable` is listed honestly at the end.
const S = 'Some rooms'

export const amenities = {
  'aqua-vista': {
    highlights: [['Swimming pool', 'Waves'], ['Restaurant', 'Utensils'], ['Banquet & conference', 'PartyPopper'], ['Lift', 'ArrowUpDown'], ['Room service', 'BellRing'], ['Doctor on call', 'Stethoscope'], ['Wheelchair access', 'Accessibility'], ['Airport transfers', 'Plane', 'Paid']],
    groups: [
      ['Transfers & connectivity', [['Airport transfers', 'Plane', 'Paid · private taxi']]],
      ['Food & drinks', [['Breakfast', 'Coffee', 'Indian veg, Jain food'], ['Indian chef', 'ChefHat'], ['Restaurant', 'Utensils'], ['Food options available', 'Soup']]],
      ['Outdoor & activities', [['Swimming pool', 'Waves'], ['Beach', 'TreePalm']]],
      ['Room amenities', [
        ['Balcony', 'DoorOpen', 'Private'], ['Living area', 'Sofa', S], ['Minibar', 'Wine', S], ['Air conditioning', 'AirVent', S],
        ['Dental kit', 'Smile'], ['Bubble bath', 'Bath', S], ['Mini fridge', 'Refrigerator'], ['Geyser / water heater', 'ShowerHead'],
        ['Air purifier', 'Wind', S], ['Dining area', 'UtensilsCrossed', S], ['Work desk', 'Laptop'], ['Interconnected rooms', 'Link', S],
        ['Mineral water', 'GlassWater', 'Additional charge'], ['Sofa', 'Armchair', 'Sofa chair'], ['Toiletries', 'Sparkles', 'Moisturiser, shampoo, soap'],
        ['Full-length mirror', 'RectangleVertical'], ['TV', 'Tv']]],
      ['Business & events', [['Banquet', 'PartyPopper'], ['Business centre', 'Briefcase'], ['Conference room', 'Presentation'], ['Photocopying', 'Copy'], ['Printer', 'Printer']]],
      ['Services', [['Room service', 'BellRing'], ['Housekeeping', 'Sparkles'], ['Concierge', 'ConciergeBell'], ['Luggage assistance', 'Luggage'], ['Doctor on call', 'Stethoscope'], ['Specially abled assistance', 'Accessibility'], ['Wheelchair', 'Accessibility'], ['Newspaper', 'Newspaper'], ['Umbrellas', 'Umbrella']]],
      ['Building & safety', [['Lift', 'ArrowUpDown'], ['Power backup', 'BatteryCharging'], ['Refrigerator', 'Refrigerator'], ['Lobby lounge', 'Armchair'], ['Music system', 'Music'], ['Smoking rooms', 'Cigarette'], ['CCTV', 'Cctv'], ['Security guard', 'ShieldCheck'], ['Security alarms', 'Siren'], ['Smoke detector', 'AlarmSmoke'], ['Fire extinguishers', 'FireExtinguisher'], ['First-aid services', 'Cross']]],
    ],
    unavailable: [],
  },
  'balukona-beach-resort': {
    highlights: [['Infinity swimming pool', 'Waves'], ['Restaurant', 'Utensils', 'Halal, Kosher'], ['Wi-Fi', 'Wifi'], ["Kids' play area", 'ToyBrick'], ['Pickup & drop', 'Car'], ['Banquet & conference', 'PartyPopper'], ['Parking', 'SquareParking'], ['Doctor on call', 'Stethoscope']],
    groups: [
      ['Basic facilities', [['Infinity swimming pool', 'Waves'], ['Wi-Fi', 'Wifi'], ['LAN', 'Network'], ['Parking', 'SquareParking'], ['Air conditioning', 'AirVent', 'Room controlled'], ['Power backup', 'BatteryCharging'], ['Refrigerator', 'Refrigerator'], ['Housekeeping', 'Sparkles'], ['Room service', 'BellRing', 'Limited hours'], ['Umbrellas', 'Umbrella'], ['Newspaper', 'Newspaper', 'Local language'], ["Driver's accommodation", 'BedSingle'], ['Smoking rooms', 'Cigarette'], ['Smoke detector', 'AlarmSmoke', 'Lobby']]],
      ['Transfers & connectivity', [['Pickup / drop', 'Car'], ['Airport transfers', 'Plane', 'Paid · luxury car, private taxi'], ['Railway transfers', 'TrainFront'], ['Bus station transfers', 'Bus'], ['Shuttle service', 'BusFront', 'Paid']]],
      ['Food & drinks', [['Restaurant', 'Utensils', 'Halal, Kosher'], ['Dining area', 'UtensilsCrossed'], ['Breakfast', 'Coffee', 'Indian veg, Jain food'], ['Indian chef', 'ChefHat'], ["Kids' menu", 'IceCreamCone'], ['Food options available', 'Soup']]],
      ['Room amenities', [['Balcony', 'DoorOpen', S], ['Living area', 'Sofa', S], ['Fireplace', 'Flame', S], ['Dental kit', 'Smile', S], ['Geyser / water heater', 'ShowerHead', S], ['Toiletries', 'Sparkles', 'Conditioner, shampoo'], ['Dining area', 'UtensilsCrossed', S], ['Work desk', 'Laptop', S], ['Sofa', 'Armchair', S], ['Full-length mirror', 'RectangleVertical', S], ['TV', 'Tv', 'LED']]],
      ['Business & events', [['Conference room', 'Presentation'], ['Banquet', 'PartyPopper'], ['Printer', 'Printer'], ['Photocopying', 'Copy']]],
      ['Services', [['Luggage assistance', 'Luggage'], ['Doctor on call', 'Stethoscope'], ['Caretaker', 'UserCheck']]],
      ['Family & lounge', [["Kids' play area", 'ToyBrick'], ['Lobby lounge', 'Armchair']]],
      ['Safety & security', [['CCTV', 'Cctv'], ['Fire extinguishers', 'FireExtinguisher'], ['Security alarms', 'Siren'], ['Security guard', 'ShieldCheck']]],
    ],
    unavailable: ['Laundry service', 'Lift'],
  },
  'norling-retreat': {
    highlights: [['Restaurant', 'Utensils'], ['Free Wi-Fi', 'Wifi', 'Fast enough for work'], ['Bathtub', 'Bath', S], ['Parking', 'SquareParking'], ['Room service', 'BellRing', 'Limited hours'], ['Laundry service', 'Shirt', 'Paid'], ['Airport transfers', 'Plane', 'Paid'], ['Hairdryer', 'Wind', S]],
    groups: [
      ['Basic facilities', [['Free Wi-Fi', 'Wifi', 'Fast enough for work'], ['Parking', 'SquareParking'], ['Power backup', 'BatteryCharging'], ['Housekeeping', 'Sparkles'], ['Room service', 'BellRing', 'Limited hours'], ['Laundry service', 'Shirt', 'Paid'], ['Newspaper', 'Newspaper', 'English'], ['Smoking rooms', 'Cigarette']]],
      ['Food & drinks', [['Restaurant', 'Utensils'], ['Dining area', 'UtensilsCrossed'], ['Indian chef', 'ChefHat'], ['Food options available', 'Soup']]],
      ['Room amenities', [['Balcony', 'DoorOpen', S], ['Bathtub', 'Bath', S], ['Hairdryer', 'Wind', S], ['Work desk', 'Laptop', S], ['Premium toiletries', 'Sparkles', 'Comb, conditioner, moisturiser, shampoo, shower gel, soap']]],
      ['Transfers & services', [['Airport transfers', 'Plane', 'Paid · private taxi'], ['Luggage assistance', 'Luggage'], ['Lobby lounge', 'Armchair']]],
      ['Safety & security', [['CCTV', 'Cctv'], ['Fire extinguishers', 'FireExtinguisher'], ['Security guard', 'ShieldCheck']]],
    ],
    unavailable: ['Lift'],
  },
}

export const amenityCount = (slug) => new Set(amenities[slug]?.groups.flatMap(([, l]) => l.map((a) => a[0]))).size
