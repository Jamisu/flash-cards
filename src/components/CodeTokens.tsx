import { StyleSheet, Text, View } from 'react-native';
import type { CodeToken } from '../types/flashcards';

interface CodeTokensProps {
  tokens: CodeToken[];
  palette: {
    cm: string;
    sel: string;
    prop: string;
    val: string;
    kw: string;
    plain: string;
  };
}

export function CodeTokens({ tokens, palette }: CodeTokensProps) {
  if (!tokens?.length) return null;

  const lines: CodeToken[][] = [[]];
  for (const token of tokens) {
    if (token.type === 'br') {
      lines.push([]);
    } else {
      lines[lines.length - 1].push(token);
    }
  }

  return (
    <View style={styles.box}>
      {lines.map((line, lineIdx) => (
        <Text key={lineIdx} style={styles.line} selectable>
          {line.length === 0 ? ' ' : null}
          {line.map((t, i) => {
            const color = palette[t.type as keyof typeof palette] ?? palette.plain;
            return (
              <Text
                key={i}
                style={[
                  styles.token,
                  { color },
                  t.type === 'cm' && styles.comment,
                ]}
              >
                {t.text ?? ''}
              </Text>
            );
          })}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#040810',
    borderWidth: 1,
    borderColor: '#1a2840',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 2,
  },
  line: {
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 21,
  },
  token: {
    fontFamily: 'monospace',
  },
  comment: {
    fontStyle: 'italic',
  },
});