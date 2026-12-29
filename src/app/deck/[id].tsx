import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CodeTokens } from '../../components/CodeTokens';
import { getDeckById } from '../../data';

const TOKEN_PALETTE = {
  cm: '#8899aa',
  sel: '#60a5fa',
  prop: '#f472b6',
  val: '#86efac',
  kw: '#c084fc',
  plain: '#e2e8f0',
};

export default function DeckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const deck = useMemo(() => (id ? getDeckById(id) : undefined), [id]);

  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const flipProgress = useSharedValue(0);

  const frontStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);
    return {
      transform: [{ perspective: 1200 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
      opacity: flipProgress.value < 0.5 ? 1 : 0,
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [180, 360]);
    return {
      transform: [{ perspective: 1200 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
      opacity: flipProgress.value >= 0.5 ? 1 : 0,
    };
  });

  if (!deck || deck.cards.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.fallback}>
          <Text style={styles.fallbackText}>Deck not found: {id}</Text>
          <Pressable onPress={() => router.back()} style={styles.btn}>
            <Text style={styles.btnText}>Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const card = deck.cards[cardIdx];
  const accent = card.accent || deck.accent;

  const handleCardPress = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      flipProgress.value = withTiming(1, { duration: 420 });
      return;
    }

    setIsFlipped(false);
    flipProgress.value = withTiming(0, { duration: 300 });
    setTimeout(() => {
      setCardIdx((prev) => (prev + 1) % deck.cards.length);
    }, 150);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.hud}>
        <Pressable onPress={() => {
          router.canGoBack() ? router.back() : router.replace('/');
        }}>
          <Text style={styles.backLink}>← Decks</Text>
        </Pressable>
        <Text style={[styles.badge, { color: accent, borderColor: `${accent}55` }]}>
          {card.topic}
        </Text>
        <Text style={styles.counter}>
          {cardIdx + 1} / {deck.cards.length}
        </Text>
      </View>

      <Pressable style={styles.scene} onPress={handleCardPress}>
        <Animated.View style={[styles.face, { borderColor: '#243450' }, frontStyle]}>
          <View style={styles.labelRow}>
            <View style={[styles.dot, { backgroundColor: accent }]} />
            <Text style={styles.label}>
              {card.topic} · {card.subtitle}
            </Text>
          </View>
          <ScrollView contentContainerStyle={styles.bodyCenter}>
            <Text style={styles.question}>{card.front}</Text>
          </ScrollView>
          <Text style={styles.hint}>Tap → flip</Text>
        </Animated.View>

        <Animated.View style={[styles.face, styles.faceBack, { borderColor: '#243450' }, backStyle]}>
          <View style={styles.labelRow}>
            <View style={[styles.dot, { backgroundColor: accent }]} />
            <Text style={styles.label}>
              {card.topic} · {card.subtitle}
            </Text>
          </View>
          <ScrollView contentContainerStyle={styles.bodyBack}>
            <Text style={styles.answer}>{card.back}</Text>
            <CodeTokens tokens={card.backCode} palette={TOKEN_PALETTE} />
          </ScrollView>
          <Text style={styles.hint}>Tap again → next card</Text>
        </Animated.View>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#080c14', paddingHorizontal: 16 },
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  backLink: { color: '#94a3b8', fontSize: 13, fontFamily: 'monospace' },
  badge: {
    fontSize: 11,
    fontFamily: 'monospace',
    textTransform: 'uppercase',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#0d1421',
  },
  counter: { color: '#64748b', fontSize: 12, fontFamily: 'monospace' },
  scene: { flex: 1, justifyContent: 'center', paddingBottom: 16 },
  face: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 12,
    bottom: 24,
    backgroundColor: '#0d1421',
    borderWidth: 1,
    borderRadius: 20,
    padding: 24,
    justifyContent: 'space-between',
  },
  faceBack: { backgroundColor: '#111d2e' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  label: { color: '#64748b', fontSize: 11, fontFamily: 'monospace', textTransform: 'uppercase' },
  bodyCenter: { flexGrow: 1, justifyContent: 'center', paddingVertical: 16 },
  bodyBack: { flexGrow: 1, justifyContent: 'center', paddingVertical: 12, gap: 14 },
  question: { color: '#ffffff', fontSize: 22, lineHeight: 32, fontWeight: '500' },
  answer: { color: '#cbd5e1', fontSize: 15, lineHeight: 24 },
  hint: { color: '#64748b', fontSize: 11, fontFamily: 'monospace', textAlign: 'center' },
  fallback: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  fallbackText: { color: '#e2e8f0' },
  btn: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#1a2840', borderRadius: 10 },
  btnText: { color: '#fff' },
});