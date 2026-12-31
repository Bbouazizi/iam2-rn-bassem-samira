import { useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useHolidays } from '@/features/holidays/useHolidays';
import { formatDate, fromIsoDay } from '@/lib/dates';

export default function CalendarScreen() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const { data, isPending, isError, refetch } = useHolidays(year);

  return (
    <View style={styles.container}>
      <View style={styles.years}>
        <Button title="◀" onPress={() => setYear(year - 1)} accessibilityLabel="Année précédente" />
        <Text style={styles.year}>{year}</Text>
        <Button title="▶" onPress={() => setYear(year + 1)} accessibilityLabel="Année suivante" />
      </View>
      {isPending && <ActivityIndicator />}
      {isError && (
        <View style={styles.error}>
          <Text>Impossible de charger les jours fériés.</Text>
          <Button title="Réessayer" onPress={() => refetch()} />
        </View>
      )}
      {data && (
        <FlatList
          data={data}
          keyExtractor={(item) => `${item.date}-${item.name}`}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.name}>{item.localName}</Text>
              <Text style={styles.date}>{formatDate(fromIsoDay(item.date))}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  years: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  year: { fontSize: 20, fontWeight: '700' },
  error: { gap: 8 },
  row: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ccc' },
  name: { fontSize: 16, fontWeight: '600' },
  date: { color: '#666' },
});
