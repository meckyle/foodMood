import { Stack } from 'expo-router';

// The root navigator. headerShown: false hides the title bar so the map fills the screen.
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
