import { Pressable, StyleSheet, Text, View } from 'react-native';

interface DeckRowProps {
  title: string;
  count: number;
  accent: string;
  progress?: number; // 0..1
  onPress: () => void;
}

export function DeckRow({
  title,
  count,
  accent,
  progress = 0,
  onPress,
}: DeckRowProps) {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { borderColor: pressed ? accent : '#243450' },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.title, { color: accent }]}>{title}</Text>
      <Text style={styles.meta}>{count} cards</Text>

      {/* Wypełniający się pasek postępu pod nazwą */}
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${clamped * 100}%`,
              backgroundColor: accent,
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: '#0d1421',
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 6,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  meta: {
    fontSize: 12,
    color: '#64748b',
  },
  track: {
    marginTop: 6,
    width: '100%',
    height: 6,
    borderRadius: 999,
    backgroundColor: '#1a2840',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});