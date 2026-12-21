import { FlatList, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AdCard } from '@/components/AdCard'
import TextInputSearch from '@/components/TextInputSearch'
import { mockAds } from '@/api/mockAds'
import { colors } from '@/theme/colors'

// PRIVREMENO: kasnije dolazi iz prijave
const CURRENT_ROLE: 'parent' | 'assistant' = 'parent'

export default function SearchScreen() {
  const visibleAds = mockAds.filter((ad) => ad.role !== CURRENT_ROLE)

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.gornjidio}>
        <TextInputSearch />
      </View>

      <FlatList
        data={visibleAds}
        keyExtractor={(ad) => ad.id}
        contentContainerStyle={styles.lista}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => <AdCard ad={item} />}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  gornjidio: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 80,
    paddingBottom: 12,
  },
  lista: { padding: 16 },
})