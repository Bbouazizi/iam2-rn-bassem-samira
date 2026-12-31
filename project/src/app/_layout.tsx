import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from '@/db/migrations';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SQLiteProvider databaseName="dirassa.db" onInit={migrateDbIfNeeded}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Dirassa' }} />
          <Stack.Screen name="login" options={{ title: 'Connexion' }} />
          <Stack.Screen name="task/[id]" options={{ title: 'Échéance' }} />
          <Stack.Screen name="group/[id]" options={{ title: 'Groupe' }} />
        </Stack>
      </SQLiteProvider>
    </QueryClientProvider>
  );
}
