import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDate } from '@/lib/dates';

type Props = {
  title: string;
  subject: string;
  kind: 'devoir' | 'examen';
  dueAt: number | null;
  done: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onRemove: () => void;
};

export function TaskRow({ title, subject, kind, dueAt, done, onToggle, onOpen, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityLabel={title}
        accessibilityState={{ checked: done }}
      >
        <Text style={styles.check}>{done ? '☑' : '☐'}</Text>
      </Pressable>
      <Pressable style={styles.main} onPress={onOpen} accessibilityRole="button">
        <View style={styles.texts}>
          <Text style={[styles.title, done && styles.done]}>{title}</Text>
          <Text style={styles.subject}>{subject}</Text>
          {dueAt !== null && <Text style={styles.subject}>{formatDate(dueAt)}</Text>}
        </View>
        <Text style={[styles.badge, kind === 'examen' ? styles.exam : styles.homework]}>
          {kind === 'examen' ? 'Examen' : 'Devoir'}
        </Text>
      </Pressable>
      <Pressable onPress={onRemove} hitSlop={8} accessibilityRole="button">
        <Text style={styles.remove}>Supprimer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  check: { fontSize: 22 },
  texts: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  done: { textDecorationLine: 'line-through', color: '#888' },
  subject: { fontSize: 13, color: '#666' },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, overflow: 'hidden' },
  exam: { backgroundColor: '#fde2e1', color: '#b42318' },
  homework: { backgroundColor: '#e0ecff', color: '#1d4ed8' },
  remove: { color: '#c0392b', fontWeight: '600' },
});
