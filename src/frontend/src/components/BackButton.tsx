import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { colors } from '@/theme/colors';

export function BackButton() {
  return (
    <Pressable onPress={() => router.back()} hitSlop={12} style={{ alignSelf: 'flex-start' }}>
      <Ionicons name="arrow-undo-outline" size={26} color={colors.textMuted} />
    </Pressable>
  );
}