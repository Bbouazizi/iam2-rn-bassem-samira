export type Holiday = { date: string; localName: string; name: string };

export async function fetchHolidays(year: number, signal?: AbortSignal): Promise<Holiday[]> {
  const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/TN`, { signal });
  if (!response.ok) throw new Error(`Erreur du serveur (${response.status})`);
  return (await response.json()) as Holiday[];
}
