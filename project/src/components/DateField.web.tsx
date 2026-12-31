import { fromIsoDay, toIsoDay } from '@/lib/dates';

type Props = { value: number | null; onChange: (time: number) => void };

export function DateField({ value, onChange }: Props) {
  return (
    <input
      type="date"
      aria-label="Date limite"
      value={value === null ? '' : toIsoDay(value)}
      onChange={(e) => e.target.value && onChange(fromIsoDay(e.target.value))}
      style={{ border: '1px solid #ccc', borderRadius: 8, padding: 10 }}
    />
  );
}
