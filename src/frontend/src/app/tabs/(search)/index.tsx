import { useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

import { mockProfiles } from '@/api/mockProfiles'
import { currentUser } from '@/api/mockSession'
import { Logo } from '@/components/Logo'
import ProfileRow from '@/components/ProfileRow'
import { Screen } from '@/components/Screen'
import TextInputSearch from '@/components/TextInputSearch'
import { colors } from '@/theme/colors'

// Privremeno: mock profili nemaju sliku, pa je dodajemo po id-u
const AVATARS: Record<string, string> = {
  '1': 'https://i.pravatar.cc/150?img=12',
  '2': 'https://i.pravatar.cc/150?img=5',
  '3': 'https://i.pravatar.cc/150?img=68',
  '4': 'https://i.pravatar.cc/150?img=45',
}

export default function SearchScreen() {
  const [query, setQuery] = useState('')

  const profiles = mockProfiles.filter(
    (p) =>
      p.role !== currentUser.role &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <Screen padded={false}>
      <View style={styles.header}>
        <Logo size={36} showText={false} />
        <Pressable onPress={() => router.push('/tabs/requests')} hitSlop={10}>
          <Ionicons name="heart" size={30} color={colors.primary} />
        </Pressable>
      </View>

      <View style={styles.search}>
        <TextInputSearch value={query} onChangeText={setQuery} />
      </View>

      <View style={styles.lista}>
        <Text style={styles.naslov}>Predloženi profili</Text>
        <FlatList
          data={profiles}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => (
            <ProfileRow
              name={item.name}
              avatar={AVATARS[item.id]}
              verified={item.verified}
              onPress={() =>
                router.push({ pathname: '/tabs/profile/[id]', params: { id: item.id } })
              }
            />
          )}
        />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  search: { alignItems: 'center', paddingBottom: 12 },
  lista: { flex: 1, backgroundColor: colors.surface },
  naslov: {
    fontSize: 13,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 6,
  },
})