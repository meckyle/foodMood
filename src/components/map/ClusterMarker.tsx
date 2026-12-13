import { StyleSheet, Text, View } from 'react-native';
import { Marker } from 'react-native-maps';

import { Colors } from '@/constants/theme';
import type { LatLng } from '@/types/geo';

type ClusterMarkerProps = {
  coordinate: LatLng;
  count: number;
  onPress: () => void;
};

/** An orange bubble standing in for several nearby spots. Tapping it zooms in to split them up. */
export function ClusterMarker({ coordinate, count, onPress }: ClusterMarkerProps) {
  // Bigger groups get slightly bigger bubbles (40–56 points).
  const size = 40 + Math.min(count, 50) * (16 / 50);

  return (
    <Marker coordinate={coordinate} onPress={onPress} tracksViewChanges={false}>
      <View style={[styles.bubble, { width: size, height: size, borderRadius: size / 2 }]}>
        <Text style={styles.count}>{count}</Text>
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  bubble: {
    backgroundColor: Colors.brand,
    borderWidth: 3,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  count: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});
