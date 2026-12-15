import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function ReviewScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Ocjenjivanje, korisnik: {userId}</Text>
    </View>
  );
}