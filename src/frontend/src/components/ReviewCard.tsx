import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Review } from '@/api/mockProfiles';
import { Avatar } from '@/components/Avatar';
import { StarRating } from '@/components/StarRating';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { colors } from '@/theme/colors';

type Props = {
  review: Review;
  onReport?: () => void;
};

export function ReviewCard({ review, onReport }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar name={review.authorName} size={40} />
        <Text style={styles.name}>{review.authorName}</Text>
        {review.verified ? <VerifiedBadge /> : null}
      </View>

      {review.text ? <Text style={styles.body}>{review.text}</Text> : null}

      <View style={styles.criteria}>
        {review.ratings.map((rating) => (
          <View key={rating.label} style={styles.criterionRow}>
            <Text style={styles.criterionLabel}>{rating.label.replace(/:$/, '')}</Text>
            <StarRating value={rating.value} size={13} />
          </View>
        ))}
      </View>

      <Pressable style={styles.report} onPress={onReport} hitSlop={8}>
        <Ionicons name="warning-outline" size={13} color={colors.placeholder} />
        <Text style={styles.reportText}>Prijavi recenziju</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 24, padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { fontSize: 17, fontWeight: '600', color: colors.text },
  body: { fontSize: 13, color: colors.text, lineHeight: 19, marginTop: 14 },
  criteria: { marginTop: 14, gap: 8 },
  criterionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  criterionLabel: { flex: 1, fontSize: 12, color: colors.textMuted },
  report: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-end',
    marginTop: 14,
  },
  reportText: { fontSize: 12, color: colors.placeholder },
});