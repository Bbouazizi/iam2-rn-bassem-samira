import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text } from 'react-native';
import { DateField } from '@/components/DateField';
import { useHolidays } from '@/features/holidays/useHolidays';
import { useTask } from '@/features/tasks/useTask';
import { formatDate, toIsoDay } from '@/lib/dates';

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { task, loading, reminder, reminderAt, message, setDueAt, toggleReminder } = useTask(Number(id));
  const dueAt = task?.due_at ?? null;
  const { data: holidays } = useHolidays(new Date(dueAt ?? Date.now()).getFullYear());
  const holiday = dueAt === null ? undefined : holidays?.find((h) => h.date === toIsoDay(dueAt));

  if (loading) return <ActivityIndicator style={styles.loader} />;
  if (!task) return <Text style={styles.empty}>Échéance introuvable.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text>Matière : {task.subject}</Text>
      <Text>Type : {task.kind === 'examen' ? 'Examen' : 'Devoir'}</Text>
      <Text>État : {task.status === 'done' ? 'Terminé' : 'À faire'}</Text>
      <Text style={styles.label}>Date limite</Text>
      <DateField value={dueAt} onChange={setDueAt} />
      {holiday && <Text style={styles.warning}>Cette date est un jour férié : {holiday.localName}</Text>}
      {reminder && reminderAt !== null && <Text>Rappel prévu le {formatDate(reminderAt)} à 18 h.</Text>}
      <Button
        title={reminder ? 'Annuler le rappel' : 'Me rappeler la veille'}
        onPress={toggleReminder}
        disabled={dueAt === null || task.status === 'done'}
      />
      {message !== '' && <Text style={styles.warning}>{message}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  label: { fontWeight: '600' },
  warning: { color: '#b42318' },
  loader: { marginTop: 32 },
  empty: { textAlign: 'center', color: '#666', marginTop: 32 },
});
