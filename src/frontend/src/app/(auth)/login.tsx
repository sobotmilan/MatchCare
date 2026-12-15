import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { PillInput } from '@/components/PillInput';
import { Screen } from '@/components/Screen';
import { colors } from '@/theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    // Kasnije ovde ide poziv na backend, za sada samo ulazimo u aplikaciju
    router.replace('/tabs/(home)');
  }

  return (
    <Screen padded={false}>
      <View style={styles.container}>
        <Logo size={40} />

        <View style={styles.form}>
          <PillInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoComplete="email"
          />
          <PillInput
            placeholder="Lozinka"
            value={password}
            onChangeText={setPassword}
            secure
          />

          <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Prijavite se</Text>
          </Pressable>

          <Pressable style={styles.link} onPress={() => router.push('/register')}>
            <Text style={styles.linkText}>
              Nemate nalog? <Text style={styles.linkBold}>Registrujte se</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 90, paddingHorizontal: 40 },
  form: { marginTop: 70 },
  button: {
    alignSelf: 'center',
    marginTop: 22,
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