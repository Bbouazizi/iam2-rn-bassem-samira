import { useState } from 'react';
import { ActivityIndicator, Button, FlatList, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { useGroup } from '@/features/groups/useGroup';
import { useTasks } from '@/features/tasks/useTasks';
import { formatDate } from '@/lib/dates';
import { DateField } from './DateField';

type Props = { uid: string; groupId: string; onQuit: () => void };

export function GroupDetail({ uid, groupId, onQuit }: Props) {
  const { group, exams, loading, error, isOwner, canRemove, add, remove, quit } = useGroup(uid, groupId);
  const { tasks, add: addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [dueAt, setDueAt] = useState<number | null>(null);

  if (loading) return <ActivityIndicator style={styles.container} />;
  if (!group) return <Text style={styles.container}>Groupe introuvable.</Text>;

  async function onAdd() {
    if (dueAt === null) return;
    if (await add(title.trim(), dueAt)) {
      setTitle('');
      setDueAt(null);
    }
  }

  async function leave() {
    if (await quit()) onQuit();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{group.name}</Text>
      <Text>
        {group.subject} · {group.memberIds.length} membre{group.memberIds.length > 1 ? 's' : ''}
      </Text>
      <Text selectable>Code : {group.id}</Text>
      <Button title="Partager le code" onPress={() => Share.share({ message: group.id })} />
      <TextInput style={styles.input} placeholder="Examen à partager" placeholderTextColor="#666" value={title} onChangeText={setTitle} />
      <DateField value={dueAt} onChange={setDueAt} />
      <Button title="Partager l'examen" onPress={onAdd} disabled={!title.trim() || dueAt === null} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <FlatList
        style={styles.list}
        data={exams}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Aucun examen partagé.</Text>}
        renderItem={({ item }) => {
          const added = tasks.some((t) => t.title === item.title && t.due_at === item.dueAt);
          return (
            <View style={styles.row}>
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.details}>{formatDate(item.dueAt)}</Text>
              <View style={styles.actions}>
                <Button
                  title={added ? 'Déjà dans mes échéances' : 'Ajouter à mes échéances'}
                  disabled={added}
                  onPress={() =>
                    addTask({ title: item.title, subject: group.subject, kind: 'examen', status: 'todo', due_at: item.dueAt })
                  }
                />
                {canRemove(item) && <Button title="Supprimer" color="#c0392b" onPress={() => remove(item.id)} />}
              </View>
            </View>
          );
        }}
      />
      <Button title={isOwner ? 'Supprimer le groupe' : 'Quitter le groupe'} color="#c0392b" onPress={leave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 22, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  error: { color: '#b42318' },
  list: { flex: 1 },
  row: { paddingVertical: 12, gap: 4, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ccc' },
  name: { fontSize: 16, fontWeight: '600' },
  details: { color: '#666' },
  actions: { flexDirection: 'row', gap: 8 },
  empty: { textAlign: 'center', color: '#666', marginTop: 24 },
});
