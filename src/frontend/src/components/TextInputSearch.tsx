import { StyleSheet, TextInput } from 'react-native'
import React from 'react'
import { colors } from '@/theme/colors'

type TextInputSearchProps = {
  value?: string
  onChangeText?: (text: string) => void
}

const TextInputSearch = ({ value, onChangeText }: TextInputSearchProps) => {
  return (
    <TextInput
      style={styles.container}
      placeholder="Pretraga"
      placeholderTextColor={colors.placeholder}
      value={value}
      onChangeText={onChangeText}
    />
  )
}

export default TextInputSearch

const styles = StyleSheet.create({
  container: {
    height: 40,
    width: '90%',
    borderRadius: 24,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    fontSize: 14,
  },
})