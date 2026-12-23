import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TextInputSearch from '@/components/TextInputSearch'
import ProfileRow from '@/components/ProfileRow'
import { mockMessages } from '@/api/mockMessages'
import { colors } from '@/theme/colors'

export default function MessagesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.gornjidio}>
        <TextInputSearch />
      </View>

      <View style={styles.donjidio}>
        <Text style={styles.naslov}>Poruke</Text>
        <FlatList
          data={mockMessages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <ProfileRow
              name={item.name}
              avatar={item.avatar}
              subtitle={item.text}
              verified={item.verified}
              unread={item.unread}
              right={
                item.time ? <Text style={styles.time}>{item.time}</Text> : null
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