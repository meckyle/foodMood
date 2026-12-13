// Decides which pins to show individually and which to merge into "count" bubbles,
// based on what part of the map is visible and how zoomed in it is.
// (Mapbox has clustering built in, so this file goes away when we switch.)
import type { BBox } from 'geojson';
import type { Region } from 'react-native-maps';
import Supercluster from 'supercluster';

import type { FoodSpot } from '@/types/spot';

export type SpotProperties = { spot: FoodSpot };
export type SpotIndex = Supercluster<SpotProperties>;

/** Map tiles are 256 points wide; zoom level N means the world is 256 × 2^N points across. */
const TILE_SIZE = 256;

export function buildSpotIndex(spots: FoodSpot[]): SpotIndex {
  const index: SpotIndex = new Supercluster<SpotProperties>({
    radius: 60, // pins closer than ~60 points on screen get merged
    maxZoom: 17, // past street level, always show individual pins
  });
  index.load(
    spots.map((spot) => ({
      type: 'Feature' as const,
      properties: { spot },
      // GeoJSON order is [longitude, latitude].
      geometry: { type: 'Point' as const, coordinates: [spot.location.longitude, spot.location.latitude] },
    })),
  );
  return index;
}

/** Converts the map's visible area into a "zoom level" number (0 = whole world, ~17 = street). */
export function regionToZoom(region: Region, screenWidth: number): number {
  const zoom = Math.log2((360 * screenWidth) / (TILE_SIZE * region.longitudeDelta));
  return Math.max(0, Math.min(20, zoom));
}

/** The reverse: how many degrees of longitude are visible at a given zoom level. */
export function zoomToLongitudeDelta(zoom: number, screenWidth: number): number {
  return (360 * screenWidth) / (TILE_SIZE * 2 ** zoom);
}

/** The visible rectangle as [west, south, east, north]. */
export function regionToBBox(region: Region): BBox {
  return [
    region.longitude - region.longitudeDelta / 2,
    region.latitude - region.latitudeDelta / 2,
    region.longitude + region.longitudeDelta / 2,
    region.latitude + region.latitudeDelta / 2,
  ];
}
