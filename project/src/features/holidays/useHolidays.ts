import { useQuery } from '@tanstack/react-query';
import { fetchHolidays } from '@/lib/holidays';

export function useHolidays(year: number) {
  return useQuery({
    queryKey: ['holidays', 'TN', year],
    queryFn: ({ signal }) => fetchHolidays(year, signal),
    staleTime: 24 * 60 * 60 * 1000,
  });
}
