import type { LatLng } from '@/types/geo';

/** A restaurant shown on the map. In Phase 3 these come from the Supabase database. */
export type FoodSpot = {
  id: string;
  restaurantName: string;
  address: string;
  city: 'Ottawa' | 'Toronto';
  location: LatLng;
  /** Image shown on the map pin. Later this becomes the TikTok video's thumbnail. */
  thumbnailUrl: string;
};
