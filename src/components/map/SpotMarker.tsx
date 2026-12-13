import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Marker } from 'react-native-maps';

import { Colors } from '@/constants/theme';
import type { LatLng } from '@/types/geo';
import type { FoodSpot } from '@/types/spot';

const CARD_SIZE = 56;
const POINTER_HEIGHT = 8;
const PIN_HEIGHT = CARD_SIZE + POINTER_HEIGHT;

type SpotMarkerProps = {
  spot: FoodSpot;
  coordinate: LatLng;
  onPress: () => void;
};

/** A rounded food photo with a small pointer underneath, whose tip sits on the restaurant. */
export function SpotMarker({ spot, coordinate, onPress }: SpotMarkerProps) {
  // Custom pins are redrawn while this is true. Stop once the photo has loaded, for performance.
  const [imageSettled, setImageSettled] = useState(false);

  return (
    <Marker
      coordinate={coordinate}
      onPress={onPress}
      tracksViewChanges={!imageSettled}
      // Put the pointer's tip (bottom-centre) on the location instead of the pin's middle.
      anchor={{ x: 0.5, y: 1 }} // Android / Google Maps
      centerOffset={{ x: 0, y: -PIN_HEIGHT / 2 }} // iOS / Apple Maps
    >
      <View style={styles.pin}>
        <View style={styles.card}>
          <Image
            source={{ uri: spot.thumbnailUrl }}
            style={styles.photo}
            contentFit="cover"
            transition={150}
            onLoad={() => setImageSettled(true)}
            onError={() => setImageSettled(true)}
          />
        </View>
        <View style={styles.pointer} />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  pin: { alignItems: 'center' },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: Colors.white,
    backgroundColor: Colors.white,
    overflow: 'hidden',
    shadowColor: Colors.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  photo: { width: '100%', height: '100%' },
  // A triangle made from borders: a common React Native trick for small arrow shapes.
  pointer: {
    width: 0,
    height: 0,
    marginTop: -1,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: POINTER_HEIGHT,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.white,
  },
});
