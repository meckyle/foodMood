// The ONLY place (with the rest of this folder) that imports a map library. To switch to Mapbox
// later, rewrite this folder; screens keep using <FoodMap /> with the same props.
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import MapView, { type Region } from 'react-native-maps';

import { ClusterMarker } from '@/components/map/ClusterMarker';
import {
  buildSpotIndex,
  regionToBBox,
  regionToZoom,
  zoomToLongitudeDelta,
} from '@/components/map/clustering';
import { SpotMarker } from '@/components/map/SpotMarker';
import type { LatLng } from '@/types/geo';
import type { FoodSpot } from '@/types/spot';

// How much area is visible: ~0.02° of latitude is about 2 km, a walkable neighbourhood.
const NEIGHBOURHOOD_ZOOM = { latitudeDelta: 0.02, longitudeDelta: 0.02 };

type FoodMapProps = {
  /** Where the map starts. */
  initialCenter: LatLng;
  /** Once known, the map glides here one time (the user's location). */
  userLocation: LatLng | null;
  /** Restaurants to pin on the map. */
  spots: FoodSpot[];
  /** Called when a single restaurant pin is tapped. */
  onSpotPress: (spot: FoodSpot) => void;
};

export function FoodMap({ initialCenter, userLocation, spots, onSpotPress }: FoodMapProps) {
  const mapRef = useRef<MapView>(null);
  const { width: screenWidth } = useWindowDimensions();

  // The part of the map currently on screen. Updated whenever the user stops panning or zooming.
  const [region, setRegion] = useState<Region>({ ...initialCenter, ...NEIGHBOURHOOD_ZOOM });

  // Only auto-centre once, so we don't yank the map back while the user is exploring.
  const hasCentred = useRef(false);
  useEffect(() => {
    if (userLocation && !hasCentred.current) {
      hasCentred.current = true;
      mapRef.current?.animateToRegion({ ...userLocation, ...NEIGHBOURHOOD_ZOOM }, 600);
    }
  }, [userLocation]);

  // Build the clustering index only when the list of spots changes (not on every pan).
  const index = useMemo(() => buildSpotIndex(spots), [spots]);
  // Work out which pins/bubbles are visible for the current view.
  const features = useMemo(
    () => index.getClusters(regionToBBox(region), regionToZoom(region, screenWidth)),
    [index, region, screenWidth],
  );

  const zoomIntoCluster = (clusterId: number, center: LatLng) => {
    const zoom = Math.min(index.getClusterExpansionZoom(clusterId), 18);
    const delta = zoomToLongitudeDelta(zoom, screenWidth);
    mapRef.current?.animateToRegion({ ...center, latitudeDelta: delta, longitudeDelta: delta }, 400);
  };

  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      initialRegion={region}
      onRegionChangeComplete={setRegion}
      showsUserLocation={userLocation !== null}
      showsPointsOfInterests={false} // hide Apple's own restaurant pins; ours go here instead
    >
      {features.map((feature) => {
        const [longitude, latitude] = feature.geometry.coordinates;
        const coordinate = { latitude, longitude };

        if ('cluster_id' in feature.properties) {
          const { cluster_id: clusterId, point_count: count } = feature.properties;
          return (
            <ClusterMarker
              key={`cluster-${clusterId}`}
              coordinate={coordinate}
              count={count}
              onPress={() => zoomIntoCluster(clusterId, coordinate)}
            />
          );
        }

        const { spot } = feature.properties;
        return (
          <SpotMarker
            key={spot.id}
            spot={spot}
            coordinate={coordinate}
            onPress={() => onSpotPress(spot)}
          />
        );
      })}
    </MapView>
  );
}
