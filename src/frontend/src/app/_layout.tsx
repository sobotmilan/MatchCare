import { Fredoka_500Medium, useFonts } from '@expo-google-fonts/fredoka';
import { Stack } from 'expo-router';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Fredoka_500Medium });

  if (!fontsLoaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}