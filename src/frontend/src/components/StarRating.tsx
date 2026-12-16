import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { colors } from '@/theme/colors';

type Props = {
  value: number;
  size?: number;
};

export function StarRating({ value, size = 14 }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Ionicons
          key={n}
          name={n <= value ? 'star' : 'star-outline'}
          size={size}
          color={colors.text}
        />
      ))}
    </View>
  );
}