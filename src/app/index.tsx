import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DeckRow } from '../components/DeckRow';
import { DECKS } from '../data';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heading}>Flashcards</Text>
          <Text style={styles.sub}>{DECKS.length} decks included</Text>
        </View>

        <View style={styles.list}>
          {DECKS.map((deck) => (
            <DeckRow
              key={deck.id}
              title={deck.title}
              count={deck.cards.length}
              accent={deck.accent}
              progress={0}
              onPress={() => router.push(`/deck/${deck.id}` as any)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#080c14',
  },
  container: {
    padding: 20,
    gap: 24,
  },
  header: {
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e2e8f0',
  },
  sub: {
    fontSize: 13,
    color: '#64748b',
  },
  list: {
    gap: 14,
  },
});