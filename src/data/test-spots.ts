import type { FoodSpot } from '@/types/spot';

// ⚠️ TEST DATA ONLY: used to design the map before the database exists (replaced in Phase 3).
// - Restaurants are real, but coordinates are approximate.
// - Photos are generic placeholder dishes from TheMealDB (themealdb.com), NOT the restaurants' food.

/** TheMealDB's "/small" size is a ~250px image, right for a map pin. */
const placeholderPhoto = (file: string) => `https://www.themealdb.com/images/media/meals/${file}/small`;

export const TEST_SPOTS: FoodSpot[] = [
  // ── Toronto (clustered around Queen West / Kensington / Ossington) ──
  {
    id: 'tor-pai',
    restaurantName: 'Pai Northern Thai Kitchen',
    address: '18 Duncan St, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6479, longitude: -79.3886 },
    thumbnailUrl: placeholderPhoto('rg9ze01763479093.jpg'),
  },
  {
    id: 'tor-seven-lives',
    restaurantName: 'Seven Lives Tacos',
    address: '69 Kensington Ave, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6545, longitude: -79.4007 },
    thumbnailUrl: placeholderPhoto('dk70uv1784670127.jpg'),
  },
  {
    id: 'tor-banh-mi-boys',
    restaurantName: 'Banh Mi Boys',
    address: '392 Queen St W, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6486, longitude: -79.3962 },
    thumbnailUrl: placeholderPhoto('djdg8l1784578885.jpg'),
  },
  {
    id: 'tor-bang-bang',
    restaurantName: 'Bang Bang Ice Cream',
    address: '93A Ossington Ave, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6467, longitude: -79.4197 },
    thumbnailUrl: placeholderPhoto('1xscby1764790242.jpg'),
  },
  {
    id: 'tor-libretto',
    restaurantName: 'Pizzeria Libretto',
    address: '221 Ossington Ave, Toronto',
    city: 'Toronto',
    location: { latitude: 43.649, longitude: -79.4206 },
    thumbnailUrl: placeholderPhoto('lrfdwz1764438393.jpg'),
  },
  {
    id: 'tor-khao-san',
    restaurantName: 'Khao San Road',
    address: '11 Charlotte St, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6461, longitude: -79.3929 },
    thumbnailUrl: placeholderPhoto('020z181619788503.jpg'),
  },
  {
    id: 'tor-kinton',
    restaurantName: 'Kinton Ramen',
    address: '51 Baldwin St, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6559, longitude: -79.3942 },
    thumbnailUrl: placeholderPhoto('ip5xtp1769779958.jpg'),
  },
  {
    id: 'tor-mother-dumplings',
    restaurantName: "Mother's Dumplings",
    address: '79 Huron St, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6537, longitude: -79.3985 },
    thumbnailUrl: placeholderPhoto('tzsy461763769901.jpg'),
  },
  {
    id: 'tor-carousel',
    restaurantName: 'Carousel Bakery',
    address: 'St. Lawrence Market, 93 Front St E, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6487, longitude: -79.3715 },
    thumbnailUrl: placeholderPhoto('lgmnff1763789847.jpg'),
  },
  {
    id: 'tor-sneaky-dees',
    restaurantName: "Sneaky Dee's",
    address: '431 College St, Toronto',
    city: 'Toronto',
    location: { latitude: 43.6566, longitude: -79.4072 },
    thumbnailUrl: placeholderPhoto('13fg4j1764441982.jpg'),
  },

  // ── Ottawa (ByWard Market / Centretown / Chinatown) ──
  {
    id: 'ott-beavertails',
    restaurantName: 'BeaverTails',
    address: '69 George St, Ottawa',
    city: 'Ottawa',
    location: { latitude: 45.4275, longitude: -75.6922 },
    thumbnailUrl: placeholderPhoto('ryppsv1511815505.jpg'),
  },
  {
    id: 'ott-shawarma-palace',
    restaurantName: 'Shawarma Palace',
    address: '464 Rideau St, Ottawa',
    city: 'Ottawa',
    location: { latitude: 45.4304, longitude: -75.6829 },
    thumbnailUrl: placeholderPhoto('kcv6hj1598733479.jpg'),
  },
  {
    id: 'ott-zaks',
    restaurantName: "Zak's Diner",
    address: '14 ByWard Market Square, Ottawa',
    city: 'Ottawa',
    location: { latitude: 45.4285, longitude: -75.6924 },
    thumbnailUrl: placeholderPhoto('rwuyqx1511383174.jpg'),
  },
  {
    id: 'ott-elgin-diner',
    restaurantName: 'Elgin Street Diner',
    address: '374 Elgin St, Ottawa',
    city: 'Ottawa',
    location: { latitude: 45.4149, longitude: -75.6887 },
    thumbnailUrl: placeholderPhoto('uuyrrx1487327597.jpg'),
  },
  {
    id: 'ott-pho-bo-ga-king',
    restaurantName: 'Pho Bo Ga King',
    address: '763 Somerset St W, Ottawa',
    city: 'Ottawa',
    location: { latitude: 45.4085, longitude: -75.7112 },
    thumbnailUrl: placeholderPhoto('pbzcrx1763765096.jpg'),
  },
];
