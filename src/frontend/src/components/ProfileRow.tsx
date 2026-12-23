import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar } from '@/components/Avatar'
import { VerifiedBadge } from '@/components/VerifiedBadge'
import { colors } from '@/theme/colors'

type ProfileRowProps = {
  name: string
  avatar?: string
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
      <Avatar name={name} uri={avatar} size={48} />

      <View style={styles.middle}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, unread === false && styles.read]}>{name}</Text>
          {verified && (
            <View style={styles.badge}>
              <VerifiedBadge size={14} />
            </View>
          )}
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
    color: colors.text,
  },
  read: {
    color: colors.textMuted,
    fontWeight: '400',
  },
  badge: {
    marginLeft: 4,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  unreadText: {
    color: colors.text,
    fontWeight: '700',
  },
})