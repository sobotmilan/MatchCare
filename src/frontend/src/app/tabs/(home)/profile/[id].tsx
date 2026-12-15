import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function ProfileDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Detalji profila, id: {id}</Text>
    </View>
  );
}