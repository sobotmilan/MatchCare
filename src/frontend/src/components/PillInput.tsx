import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { colors } from '@/theme/colors';

type Props = TextInputProps & {
  secure?: boolean;
  error?: string;
};

export function PillInput({ secure = false, error, style, ...rest }: Props) {
  const [hidden, setHidden] = useState(secure);

  return (
    <View style={styles.wrapper}>
      <View style={styles.field}>
        <TextInput
          autoCapitalize="none"
          placeholderTextColor={colors.placeholder}
          secureTextEntry={hidden}
          style={[
            styles.input,
            secure && styles.inputWithIcon,
            { borderColor: error ? colors.danger : 'transparent' },
            style,
          ]}
          {...rest}
        />
        {secure ? (
          <Pressable style={styles.eye} onPress={() => setHidden(!hidden)}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color={colors.placeholder}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  field: { justifyContent: 'center' },
  input: {
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: 24,
    fontSize: 15,
    color: colors.text,
    letterSpacing: 0,
  },
  inputWithIcon: { paddingRight: 52 },
  eye: { position: 'absolute', right: 18, height: 48, justifyContent: 'center' },
  error: { color: colors.danger, fontSize: 12, marginTop: 4, marginLeft: 20 },
});