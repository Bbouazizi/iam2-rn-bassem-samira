import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { formatDate } from '@/lib/dates';

type Props = { value: number | null; onChange: (time: number) => void };

export function DateField({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable style={styles.field} onPress={() => setOpen(true)} accessibilityRole="button">
        <Text style={value === null && styles.placeholder}>
          {value === null ? 'Date limite' : formatDate(value)}
        </Text>
      </Pressable>
      {open && (
        <DateTimePicker
          mode="date"
          value={new Date(value ?? Date.now())}
          onValueChange={(_, date) => {
            setOpen(false);
            onChange(new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime());
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  field: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  placeholder: { color: '#666' },
});
