import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

import type { LatLng } from '@/types/geo';

export type UserLocationState =
  | { status: 'loading' }
  | { status: 'granted'; coords: LatLng }
  | { status: 'denied' }
  | { status: 'error' };

/**
 * Asks for "while using the app" location permission once, then returns the user's position.
 * Uses the phone's last known position first (instant), then a fresh GPS reading (slower, more accurate).
 */
export function useUserLocation(): UserLocationState {
  const [state, setState] = useState<UserLocationState>({ status: 'loading' });

  useEffect(() => {
    // If the screen closes before GPS answers, don't try to update it afterwards.
    let cancelled = false;
    const update = (next: UserLocationState) => {
      if (!cancelled) setState(next);
    };

    (async () => {
      try {
        const { granted } = await Location.requestForegroundPermissionsAsync();
        if (!granted) {
          update({ status: 'denied' });
          return;
        }

        const lastKnown = await Location.getLastKnownPositionAsync();
        if (lastKnown) update({ status: 'granted', coords: toLatLng(lastKnown) });

        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        update({ status: 'granted', coords: toLatLng(current) });
      } catch {
        // Keep a location we already have; only report an error if we have nothing.
        if (!cancelled) setState((prev) => (prev.status === 'granted' ? prev : { status: 'error' }));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

function toLatLng(position: Location.LocationObject): LatLng {
  return { latitude: position.coords.latitude, longitude: position.coords.longitude };
}
