import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type ProfileRowProps = {
  name: string
  avatar: string
  subtitle?: string
  verified?: boolean
  unread?: boolean
  right?: React.ReactNode
  onPress?: () => void
}

export default function ProfileRow({
  name,
  avatar,
  subtitle,
  verified,
  unread,
  right,
  onPress,
}: ProfileRowProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={{ uri: avatar }} style={styles.avatar} />

      <View style={styles.middle}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, unread === false && styles.read]}>{name}</Text>
          {verified && <Text style={styles.badge}>✔</Text>}
        </View>
        {subtitle && (
          <Text
            style={[styles.subtitle, unread && styles.unreadText]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {right}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  middle: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontWeight: '600',
    color: '#000',
  },
  read: {
    color: '#777',
    fontWeight: '400',
  },
  badge: {
    marginLeft: 4,
    color: '#3B9EFF',
    fontSize: 12,
  },
  subtitle: {
    color: '#777',
    fontSize: 12,
    marginTop: 2,
  },
  unreadText: {
    color: '#000',
    fontWeight: '700',
  },
})
