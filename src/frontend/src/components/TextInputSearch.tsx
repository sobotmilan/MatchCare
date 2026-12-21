import { StyleSheet, TextInput } from 'react-native'
import React from 'react'

const TextInputSearch = () => {
  return (
    <TextInput
      style={styles.container}
      placeholder="Pretraga"
      placeholderTextColor="#999"
    />
  )
}

export default TextInputSearch

const styles = StyleSheet.create({
  container: {
    height: 40,
    width: '90%',
    borderRadius: 24,
    backgroundColor:"#fff",
    paddingHorizontal: 16,
    fontSize: 14,
  },
})