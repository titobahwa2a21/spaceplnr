import { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export function Screen({ children }: PropsWithChildren) {
  return <View style={styles.screen}>{children}</View>;
}

export function Title({ children }: PropsWithChildren) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Label({ children }: PropsWithChildren) {
  return <Text style={styles.label}>{children}</Text>;
}

export function Field(props: React.ComponentProps<typeof TextInput>) {
  return <TextInput placeholderTextColor="#7d8ca4" style={styles.input} {...props} />;
}

export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

export function SectionCard({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f7fb', padding: 20, gap: 12 },
  title: { fontSize: 32, fontWeight: '800', color: '#0c1527' },
  label: { fontSize: 16, fontWeight: '700', color: '#2f3d57' },
  input: {
    borderWidth: 1,
    borderColor: '#cad3e4',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#0c1527'
  },
  button: {
    backgroundColor: '#0f6dff',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4
  },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 14, gap: 8 }
});
