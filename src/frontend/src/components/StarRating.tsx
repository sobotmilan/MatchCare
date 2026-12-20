import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { colors } from '@/theme/colors';

type Props = {
  value: number;
  size?: number;
  onChange?: (value: number) => void;
};

export function StarRating({ value, size = 14, onChange }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: onChange ? 8 : 2 }}>
      {[1, 2, 3, 4, 5].map((n) => {
        const star = (
          <Ionicons
            name={n <= value ? 'star' : 'star-outline'}
            size={size}
            color={colors.text}
          />
        );

        return onChange ? (
          <Pressable key={n} onPress={() => onChange(n)} hitSlop={6}>
            {star}
          </Pressable>
        ) : (
          <View key={n}>{star}</View>
        );
      })}
    </View>
  );
}