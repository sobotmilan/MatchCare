import { useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { mockMessages } from '@/api/mockMessages'
import { mockProfiles } from '@/api/mockProfiles'
import ProfileRow from '@/components/ProfileRow'
import TextInputSearch from '@/components/TextInputSearch'
import { colors } from '@/theme/colors'

export default function MessagesScreen() {
  const [query, setQuery] = useState('')

  
  const conversations = mockProfiles
    .filter((p) => p.relation === 'collaboration')
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .map((p) => ({
      profile: p,
      message: mockMessages.find((m) => m.id === p.id),
    }))

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.gornjidio}>
        <TextInputSearch value={query} onChangeText={setQuery} />
      </View>

      <View style={styles.donjidio}>
        <Text style={styles.naslov}>Poruke</Text>
        <FlatList
          data={conversations}
          keyExtractor={(c) => c.profile.id}
          renderItem={({ item }) => (
            <ProfileRow
              name={item.profile.name}
              verified={item.profile.verified}
              subtitle={item.message?.text}
              unread={item.message?.unread}
              right={
                item.message?.time ? (
                  <Text style={styles.time}>{item.message.time}</Text>
                ) : null
              }
            />
          )}
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  gornjidio: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 80,
    paddingBottom: 12,
  },
  donjidio: { flex: 1, backgroundColor: colors.surface },
  naslov: {
    fontSize: 13,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 6,
  },
  time: { color: colors.textMuted, fontSize: 12 },
})