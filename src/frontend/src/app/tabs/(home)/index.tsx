import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { mockAds } from '@/api/mockAds';
import { AdCard } from '@/components/AdCard';
import { Logo } from '@/components/Logo';
import { Screen } from '@/components/Screen';
import { colors } from '@/theme/colors';
import { currentUser } from '@/api/mockSession';

export default function HomeScreen() {
  const ads = mockAds.filter((ad) => ad.role !== currentUser.role);
  return (
    <Screen padded={false}>
      <View style={styles.header}>
        <Logo size={36} showText={false} />
        <Pressable style={styles.addButton} onPress={() => router.push('/tabs/ad/new')}>
          <Ionicons name="add" size={28} color={colors.surface} />
        </Pressable>
      </View>

      <FlatList
        data={ads}
        keyExtractor={(ad) => ad.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => (
          <AdCard
            ad={item}
            onPress={() => router.push({ pathname: '/tabs/profile/[id]', params: { id: item.id } })}
            onReport={() => {}}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
});