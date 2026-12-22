import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { PillInput } from '@/components/PillInput';
import { Screen } from '@/components/Screen';
import { colors } from '@/theme/colors';

export default function VerifyEmailScreen() {
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  function handleConfirm() {
    if (code.length !== 6) {
      setError('Unesite kod od 6 cifara');
      return;
    }
    setError('');
    // Kasnije: poziv na backend za provjeru koda
    router.replace('/login');
  }

  function handleResend() {
    // Kasnije: poziv na backend za ponovno slanje koda
    Alert.alert('Kod poslat', 'Poslali smo novi kod na vaš email.');
  }

  return (
    <Screen padded={false}>
      <View style={styles.container}>
        <Logo size={40} />

        <Text style={styles.title}>Potvrdite email adresu</Text>
        <Text style={styles.description}>
          Poslali smo verifikacioni kod na {email ?? 'vaš email'}
        </Text>

        <PillInput
          placeholder=" "
          value={code}
          onChangeText={(text) => setCode(text.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
          maxLength={6}
          style={styles.codeInput}
          error={error}
        />

        <Pressable style={styles.button} onPress={handleConfirm}>
          <Text style={styles.buttonText}>Potvrdi</Text>
        </Pressable>

        <Pressable style={styles.link} onPress={handleResend}>
          <Text style={styles.linkText}>
            Niste dobili kod? <Text style={styles.linkBold}>Pošalji ponovo</Text>
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 90, paddingHorizontal: 40 },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginTop: 50,
  },
  description: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 10,
    marginBottom: 28,
  },
  codeInput: { textAlign: 'center', fontSize: 20, letterSpacing: 8 },
  button: {
    alignSelf: 'center',
    marginTop: 12,
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: colors.surface, fontSize: 14, fontWeight: '600' },
  link: { alignSelf: 'center', marginTop: 20 },
  linkText: { color: colors.textMuted, fontSize: 13 },
  linkBold: { color: colors.text, fontWeight: '600' },
});