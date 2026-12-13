// Our own coordinate type, so screens never depend on a specific map library.
// (react-native-maps and Mapbox each have their own; we convert inside src/components/map/.)
export type LatLng = {
  latitude: number;
  longitude: number;
};
