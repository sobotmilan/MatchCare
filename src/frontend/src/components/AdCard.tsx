import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Ad } from '@/api/mockAds';
import { Avatar } from '@/components/Avatar';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { colors } from '@/theme/colors';

type Props = {
  ad: Ad;
  onPress?: () => void;
  onReport?: () => void;
  actions?: ReactNode;
};

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  return `${day}.${month}.${year}.`;
}

export function AdCard({ ad, onPress, onReport, actions }: Props) {
  const roleLabel = ad.role === 'parent' ? 'Roditelj' : 'Asistent';

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Avatar name={ad.authorName} uri={ad.avatarUrl} size={48} />
        <View style={styles.headerText}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{ad.authorName}</Text>
            {ad.verified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.subtitle}>
            {roleLabel} · {ad.city}
          </Text>
        </View>
      </View>

      <Text style={styles.body}>{ad.text}</Text>

      <View style={styles.footer}>
        <Text style={styles.date}>{formatDate(ad.createdAt)}</Text>
        {actions ?? (
          <Pressable style={styles.report} onPress={onReport} hitSlop={8}>
            <Ionicons name="warning-outline" size={14} color={colors.textMuted} />
            <Text style={styles.reportText}>Prijavi oglas</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 16,
  },
  header: { flexDirection: 'row', alignItems: 'center' },
  headerText: { marginLeft: 12, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 18, fontWeight: '600', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  body: { fontSize: 14, color: colors.text, lineHeight: 20, marginTop: 18 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },
  date: { fontSize: 13, color: colors.placeholder },
  report: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reportText: { fontSize: 13, color: colors.textMuted },
});