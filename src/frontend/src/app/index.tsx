import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { colors } from '@/theme/colors';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Kasnije: ako je korisnik već prijavljen, ide na '/(tabs)/(home)'
      router.replace('/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Logo size={48} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});