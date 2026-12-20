import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';

type Props = {
  size?: number;
  showText?: boolean;
};

export function Logo({ size = 44, showText = true }: Props) {
  return (
    <View style={styles.row}>
      <Image
        source={require('@/assets/images/logo.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
      {showText ? (
        <Text style={[styles.text, { fontSize: size * 0.75, marginLeft: size * 0.2 }]}>
          MatchCare
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  text: { color: colors.primary, fontFamily: 'Fredoka_500Medium' },
});