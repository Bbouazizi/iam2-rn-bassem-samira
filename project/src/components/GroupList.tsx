import { useState } from 'react';
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useGroups } from '@/features/groups/useGroups';

type Props = { uid: string; onOpen: (groupId: string) => void };

export function GroupList({ uid, onOpen }: Props) {
  const { groups, loading, error, create, join } = useGroups(uid);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [code, setCode] = useState('');

  async function onCreate() {
    if (await create(name.trim(), subject.trim())) {
      setName('');
      setSubject('');
    }
  }

  async function onJoin() {
    if (await join(code.trim())) setCode('');
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nom du groupe" placeholderTextColor="#666" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Matière" placeholderTextColor="#666" value={subject} onChangeText={setSubject} />
      <Button title="Créer le groupe" onPress={onCreate} disabled={!name.trim() || !subject.trim()} />
      <TextInput
        style={styles.input}
        placeholder="Code d'un groupe"
        placeholderTextColor="#666"
        value={code}
        onChangeText={setCode}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Button title="Rejoindre" onPress={onJoin} disabled={!code.trim()} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      {loading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={groups}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.empty}>Aucun groupe pour le moment.</Text>}
          renderItem={({ item }) => (
            <Pressable style={styles.row} onPress={() => onOpen(item.id)} accessibilityRole="button">
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.details}>
                {item.subject} · {item.memberIds.length} membre{item.memberIds.length > 1 ? 's' : ''}
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  error: { color: '#b42318' },
  row: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ccc' },
  name: { fontSize: 16, fontWeight: '600' },
  details: { color: '#666' },
  empty: { textAlign: 'center', color: '#666', marginTop: 24 },
});
