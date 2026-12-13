import { Alert, StyleSheet, View } from 'react-native';

import { FoodMap } from '@/components/map/FoodMap';
import { DOWNTOWN_OTTAWA } from '@/constants/places';
import { TEST_SPOTS } from '@/data/test-spots';
import { useUserLocation } from '@/lib/use-user-location';
import type { FoodSpot } from '@/types/spot';

export default function MapScreen() {
  const location = useUserLocation();

  // Temporary: Phase 2 replaces this alert with the TikTok video popup.
  const handleSpotPress = (spot: FoodSpot) => {
    Alert.alert(spot.restaurantName, `${spot.address}\n\n(Video popup coming in Phase 2)`);
  };

  return (
    <View style={styles.container}>
      <FoodMap
        initialCenter={DOWNTOWN_OTTAWA}
        userLocation={location.status === 'granted' ? location.coords : null}
        spots={TEST_SPOTS}
        onSpotPress={handleSpotPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
